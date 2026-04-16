import { useGlobalStore } from '@/stores/global-store'
import { HttpService } from '@/services/http/HttpService'
import { StorageService } from '@/services/storage/StorageService'
// import { ParsingService } from '@/services/offline/ParsingService'
import { DictionaryDBRecordType, OfflineDataTableName, OfflineDataStatus, DataQueueItem, VocabularySyncState, OfflineServiceName, Nullable, ExportVocabularyJobMeta } from '@/types'
import { DICTIONARY_DOWNLOAD_PACKET_SIZE, DICTIONARY_DOWNLOAD_CHUNK_SIZE } from '@/applicationSettings'
import { ROUTES } from '@/router/routes'
import { from, of, switchMap, defer, EMPTY, Subject, repeat, concatMap, retry } from 'rxjs'
import { storeToRefs } from 'pinia'
import Ajv, { JSONSchemaType } from 'ajv'
import addFormats from 'ajv-formats'
// import { ValidationFailed } from '@/exceptions'
import { schemaIndexedVocabulary, schemaLiebiaoIndexed, schemaTagIndexed } from '@/schemas'
import dictionaryDB from '@/services/database/DictionaryDB'
import remove from 'lodash/remove'
import { minDelayPiped } from '@/helpers/helpers'

interface AudioMetaData {
  id: number
  filename: string
  vocab_id: number
  audio?: string
}

interface ExportRequest {
  last_vocab_sync_date?: string
  client_id: string
}

interface DownstreamSyncRequest {
  vocabulary_chunk?: number
  liebiao_chunk?: number
  tag_chunk?: number
  postags?: boolean
  client_id: string
}

interface DictionaryDataRequest {
  client_id: number
  table: OfflineDataTableName
  packet_size: number
  chunk_size: number
  max_id: number
  dictionary_version: number
}

type DictionaryDataResponse = {records: Array<Array<DictionaryDBRecordType>>}

const exportVocabStatsDataSchema: JSONSchemaType<ExportVocabularyJobMeta> = {
  type: 'object',
  properties: {
    status: { type: 'string' },
    date_from: { type: 'string', format: 'date-time' },
    date_to: { type: 'string', format: 'date-time' },
    size: { type: 'integer', minimum: 0 },
    vocabulary: {
      type: 'object',
      properties: {
        chunks: { type: 'integer' }
      },
      required: ['chunks']
    },
    liebiaos: {
      type: 'object',
      properties: {
        chunks: { type: 'integer' }
      },
      required: ['chunks']
    },
    tags: {
      type: 'object',
      properties: {
        chunks: { type: 'integer' }
      },
      required: ['chunks']
    },
    postags: {
      type: 'object',
      properties: {
        chunks: { type: 'integer' }
      },
      required: ['chunks']
    }
  },
  required: ['status']
}

const ajv = new Ajv()
addFormats(ajv)
const exportVocabJobDataAalidator = ajv.compile<ExportVocabularyJobMeta>(exportVocabStatsDataSchema)

const schemaDownstreamVocabs = {
  $id: 'manakyun/schemas/downstreamVocabs',
  type: 'array',
  items: { $ref: 'indexedVocabulary#/definitions/indexedVocabulary' }
}

const schemaDownstreamLiebiaos = {
  $id: 'manakyun/schemas/downstreamLiebiaos',
  type: 'array',
  items: { $ref: 'indexedLiebiao#/definitions/indexedLiebiao' }
}

const schemaDownstreamTags = {
  $id: 'manakyun/schemas/downstreamTags',
  type: 'array',
  items: { $ref: 'indexedTag#/definitions/indexedTag' }
}

const theAJV = new Ajv({ schemas: [schemaIndexedVocabulary, schemaDownstreamVocabs, schemaLiebiaoIndexed, schemaDownstreamLiebiaos, schemaTagIndexed, schemaDownstreamTags] })
addFormats(theAJV)
const downstreamVocabsValidator = theAJV.getSchema('manakyun/schemas/downstreamVocabs')
const downstreamLiebiaosValidator = theAJV.getSchema('manakyun/schemas/downstreamLiebiaos')
const downstreamTagsValidator = theAJV.getSchema('manakyun/schemas/downstreamTags')

type QueueState = 'paused' | 'finished'

/*
  Testing cases:
  1) Download fully and refresh browser
  3) Disable service during download
  2) Close browser during download (downlaod should resume when browser opened)
  3) Disable network during download (download should resume when browser opened)
  4) Return server error during download (download should error, let user retry download)
*/
export class OfflineService {
  private httpService: HttpService
  private globalStore: ReturnType<typeof useGlobalStore>
  private storageService: StorageService
  private exportVocabJobMeta: Nullable<ExportVocabularyJobMeta> = null
  private abortexportJobPolling = false
  private audioFilesPending: Array<AudioMetaData> = [] // array of audio file data
  private fileStatusPollingSub: Subject<ExportVocabularyJobMeta> = new Subject<ExportVocabularyJobMeta>()
  private isPollingFileStatus = false
  private syncFinishTime = ''
  private processingDownloadQueue = false
  private isProcessingQueue = false
  // private kuromojiDatFilesPath = `${process.env.API}/${JDICT_KUROMOJI_DATA}`
  public vocabularyServiceCaster: Subject<VocabularySyncState> = new Subject<VocabularySyncState>()
  public dictionaryDB = dictionaryDB

  private serviceTables: { [K in OfflineServiceName]: Array<OfflineDataTableName> } = {
    vocabulary_suggestions: ['kanjiSearchTerms', 'kanjisToSuggestions', 'readingSearchTerms', 'readingsToSuggestions', 'vocabularySuggestions'],
    dictionary: ['kanjiSearchTerms', 'readingSearchTerms', 'compactEntries']
  }

  private promptedUserForDictionaryUpdate = false
  private latestDictionaryVersion = 0
  private downloadsPaused = false

  constructor (httpService: HttpService, storageService: StorageService) {
    this.storageService = storageService
    this.httpService = httpService
    this.globalStore = useGlobalStore()
  }

  public isOfflineServiceAvailable (serviceName: OfflineServiceName): boolean {
    const { offlineState } = storeToRefs(this.globalStore)
    switch (serviceName) {
      case 'dictionary':
        return offlineState.value.offlineServices.dictionary.enabled && offlineState.value.offlineServices.dictionary.status === 'downloaded'
      case 'vocabulary_suggestions':
        return offlineState.value.offlineServices.vocabulary_suggestions.enabled && offlineState.value.offlineServices.vocabulary_suggestions.status === 'downloaded'
    }
  }

  // true if user decides to update, false if user chooses not to update
  public checkDBVersion (): Promise<boolean> {
    const { offlineState, offlineServiceStatus } = storeToRefs(this.globalStore)
    console.log('checkDBVersion')
    return new Promise<boolean>((resolve, reject) => {
      this.dictionaryDB.getLatestDictionaryVersion().then((latestVersion) => {
        // need to prompt users for dictionary update because it takes a while
        if (latestVersion > offlineState.value.dictionary_version) {
          if (!this.promptedUserForDictionaryUpdate) {
            this.promptUserForDictionaryUpdate().then((willUpdate) => {
              resolve(willUpdate)
            }).catch(err => {
              offlineServiceStatus.value = 'error'
              reject(err)
            })
          }
          resolve(false)
        }
        resolve(false)
      }).catch(err => {
        offlineServiceStatus.value = 'error'
        reject(err)
      })
    })
  }

  // true if user decides to update, false if user chooses not to update
  private promptUserForDictionaryUpdate (): Promise<boolean> {
    return new Promise<boolean>((resolve) => {
      resolve(false)
    })
  }

  public versionUpDictionary () {
    const { offlineState } = storeToRefs(this.globalStore)
  }

  public loadTabledMeta (): Promise<boolean> {
    console.log('loadTabledMeta')
    return new Promise<boolean>((resolve, reject) => {
      this.dictionaryDB.loadTableMetaData().then(() => {
        resolve(true)
      }).catch(err => reject(err))
    })
  }

  public resumeQueueProcessing () {
    const { offlineServiceStatus } = storeToRefs(this.globalStore)
    console.log('resumeQueueProcessing')
    this.checkDBVersion().then(() => {
      this.loadTabledMeta().then(() => {
        this.downloadsPaused = false
        this.processQueue()
      }).catch(err => {
        offlineServiceStatus.value = 'error'
        console.error(err)
      })
    }).catch(err => {
      offlineServiceStatus.value = 'error'
      console.error(err)
    })
  }

  public restartQueueProcessing () {
    const { offlineState, offlineServiceStatus } = storeToRefs(this.globalStore)
    this.checkDBVersion().then(() => {
      this.loadTabledMeta().then(() => {
        offlineServiceStatus.value = 'okay'
        if (offlineState.value.offlineServices.vocabulary_suggestions.enabled) {
          this.activateService('vocabulary_suggestions')
        } else {
          this.deactivateService('vocabulary_suggestions')
        }
        if (offlineState.value.offlineServices.dictionary.enabled) {
          this.activateService('dictionary')
        } else {
          this.deactivateService('dictionary')
        }
        this.processQueue()
      }).catch(err => {
        offlineServiceStatus.value = 'error'
        console.error(err)
      })
    }).catch(err => {
      offlineServiceStatus.value = 'error'
      console.error(err)
    })
  }

  public reactivateService (serviceName: OfflineServiceName) {
    const { offlineServiceStatus } = storeToRefs(this.globalStore)
    console.log(`isProcessingQueue: ${this.isProcessingQueue}`)
    console.log(`offlineServiceStatus: ${offlineServiceStatus.value}`)
    offlineServiceStatus.value = 'okay'
    this.activateService(serviceName)
  }

  public activateService (serviceName: OfflineServiceName) {
    const { offlineState, offlineServiceStatus } = storeToRefs(this.globalStore)
    console.log('activateService')
    this.checkDBVersion().then(() => {
      console.log('activateService 2')
      this.loadTabledMeta().then(() => {
        if (offlineState.value.download_queue.length > 0 || offlineState.value.delete_queue.length > 0) offlineState.value.offlineServices[serviceName].status = 'pending'
        offlineState.value.download_queue.push({ service_name: serviceName })
        this.refreshTableStatuses()
        this.processQueue()
      }).catch(err => {
        offlineServiceStatus.value = 'error'
        console.error(err)
      })
    }).catch(err => {
      offlineServiceStatus.value = 'error'
      console.error(err)
    })
  }

  public deactivateService (serviceName: OfflineServiceName) {
    const { offlineState, offlineServiceStatus } = storeToRefs(this.globalStore)
    console.log('deactivateService')
    this.checkDBVersion().then(() => {
      this.loadTabledMeta().then(() => {
        console.log('deactivateService 2')
        if (offlineState.value.delete_queue.length > 0) offlineState.value.offlineServices[serviceName].status = 'pending'
        remove(offlineState.value.download_queue, (queuedService) => queuedService.service_name === serviceName)
        offlineState.value.delete_queue.push({ service_name: serviceName })
        if (this.isProcessingQueue) this.downloadsPaused = true
        this.refreshTableStatuses()
        this.processQueue()
      }).catch(err => {
        offlineServiceStatus.value = 'error'
        console.error(err)
      })
    }).catch(err => {
      offlineServiceStatus.value = 'error'
      console.error(err)
    })
  }

  private refreshTableStatuses () {
    const { offlineState } = storeToRefs(this.globalStore)

    offlineState.value.data_tables.kanjiSearchTerms.enabled = false
    offlineState.value.data_tables.readingSearchTerms.enabled = false
    offlineState.value.data_tables.kanjisToSuggestions.enabled = false
    offlineState.value.data_tables.readingsToSuggestions.enabled = false
    offlineState.value.data_tables.vocabularySuggestions.enabled = false
    offlineState.value.data_tables.compactEntries.enabled = false

    if (offlineState.value.offlineServices.vocabulary_suggestions.enabled) {
      offlineState.value.data_tables.kanjiSearchTerms.enabled = true
      offlineState.value.data_tables.readingSearchTerms.enabled = true
      offlineState.value.data_tables.kanjisToSuggestions.enabled = true
      offlineState.value.data_tables.readingsToSuggestions.enabled = true
      offlineState.value.data_tables.vocabularySuggestions.enabled = true
    }
    if (offlineState.value.offlineServices.dictionary.enabled) {
      offlineState.value.data_tables.kanjiSearchTerms.enabled = true
      offlineState.value.data_tables.readingSearchTerms.enabled = true
      offlineState.value.data_tables.compactEntries.enabled = true
    }
  }

  private processQueue () {
    const { offlineState, offlineServiceStatus } = storeToRefs(this.globalStore)
    console.log('processQueue')
    if (offlineServiceStatus.value === 'error') {
      console.log('processQueue exit 1')
      return
    }
    if (this.isProcessingQueue) {
      console.log('processQueue exit 2')
      return
    }
    if (offlineState.value.download_queue.length <= 0 && offlineState.value.delete_queue.length <= 0) {
      console.log('processQueue exit 3')
      return
    }

    this.isProcessingQueue = true
    from(defer(() => {
      return new Promise<boolean>((resolve, reject) => {
        this.processDeleteQueue().then(() => {
          this.downloadsPaused = false
          this.processDownloadQueue().then(() => {
            resolve(true)
            console.log('processDownloadQueue promise resolved')
          }).catch(err => reject(err))
        }).catch(err => reject(err))
      })
    })
    ).pipe(
      retry({
        delay: () => {
          if (offlineState.value.download_queue.length > 0 || offlineState.value.delete_queue.length > 0) return of(true)
          return EMPTY
        }
      }),
      repeat({
        delay: () => {
          if (!this.globalStore.hasLocalOrInternetConnection) return EMPTY // pause and abort if connection lost
          if (offlineState.value.download_queue.length > 0 || offlineState.value.delete_queue.length > 0) return of(true)
          return EMPTY
        }
      })
    ).subscribe({
      complete: () => {
        console.log('processQueue completed')
        console.log('download_queque:')
        console.log(offlineState.value.download_queue)
        this.isProcessingQueue = false
      },
      error: (err) => {
        console.log('processQueue error')
        this.isProcessingQueue = false
        offlineServiceStatus.value = 'error'
        console.error(err)
      }
    })
  }

  private processDownloadQueue (): Promise<QueueState> {
    const { offlineState } = storeToRefs(this.globalStore)
    console.log('processDownloadQueue')
    return new Promise<QueueState>((resolve, reject) => {
      from(defer(() => {
        const currentDownloadItem: Nullable<DataQueueItem> = offlineState.value.download_queue[0]
        if (currentDownloadItem == null) {
          console.log('download queue empty')
          return of('finished')
        }
        if (currentDownloadItem.service_name) {
          return this.processServiceDownloads(currentDownloadItem.service_name).then(() => console.log('processServiceDownloads promise resolved'))
        } else if (currentDownloadItem.lession_id) {
          return this.processLessonDownloads(currentDownloadItem.lession_id).then(() => console.log('processLessonDownloads promise resolved'))
        }
        throw new Error('processDownloadQueue(): download queue item data missing fields')
      })).pipe(
        repeat({
          delay: () => {
            if (this.downloadsPaused) throw new Error('paused')
            console.log('shifting download_queue')
            offlineState.value.download_queue.shift()
            if (offlineState.value.download_queue.length > 0) {
              return of(true)
            }
            return EMPTY
          }
        })
        // finish if queue resolved with 'paused' or there is something in the delete queue
      ).subscribe({
        complete: () => {
          console.log('processDownloadQueue completed')
          resolve('finished')
        },
        error: (err) => {
          if (this.downloadsPaused) {
            resolve('paused')
          } else {
            offlineState.value.download_queue.shift()
            reject(err)
          }
        }
      })
    })
  }

  private processServiceDownloads (serviceName: OfflineServiceName): Promise<OfflineDataStatus> {
    const { offlineState } = storeToRefs(this.globalStore)
    console.log('processServiceDownloads')
    if (!this.globalStore.hasLocalOrInternetConnection) {
      offlineState.value.offlineServices[serviceName].status = 'paused'
      this.downloadsPaused = true
      return Promise.resolve('paused')
    }
    return new Promise<OfflineDataStatus>((resolve, reject) => {
      offlineState.value.offlineServices[serviceName].status = 'downloading'
      from(this.serviceTables[serviceName]).pipe(
        concatMap((tableName: OfflineDataTableName) => {
          return from(this.downloadTable(serviceName, tableName).then((serviceStatus) => {
            console.log('downloadTable promise resolved')
            if (serviceStatus === 'paused') throw new Error('paused')
          }))
        })
      ).pipe(
      ).subscribe({
        complete: () => {
          console.log('processServiceDownloads completed')
          offlineState.value.offlineServices[serviceName].status = 'downloaded'
          resolve('downloaded')
        },
        error: (err) => {
          if (this.downloadsPaused) {
            offlineState.value.offlineServices[serviceName].status = 'paused'
            resolve('paused')
          } else {
            offlineState.value.offlineServices[serviceName].status = 'error'
            reject(err)
          }
        }
      })
    })
  }

  private downloadTable (serviceName: OfflineServiceName, tableName: OfflineDataTableName): Promise<OfflineDataStatus> {
    const { clientID, offlineState } = storeToRefs(this.globalStore)
    if (offlineState.value.data_tables[tableName].status === 'downloaded') return Promise.resolve('downloaded')

    const requestData: DictionaryDataRequest = {
      client_id: clientID.value,
      table: tableName,
      packet_size: DICTIONARY_DOWNLOAD_PACKET_SIZE,
      chunk_size: DICTIONARY_DOWNLOAD_CHUNK_SIZE,
      max_id: 0,
      dictionary_version: 0
    }

    const downloadRequest = () => new Promise<DictionaryDataResponse>((resolve, reject) => {
      requestData.max_id = this.dictionaryDB.downloadableTableMeta[tableName].current_id
      this.httpService.postWithRetry<DictionaryDataRequest, DictionaryDataResponse>(ROUTES.API_OFFLINE_DICTIONARY_DATA, requestData).then((response) => {
        resolve(response)
      }).catch(err => reject(err))
    })

    const prepareTable = () => new Promise<boolean>((resolve, reject) => {
      if (offlineState.value.data_tables[tableName].status === 'error' || offlineState.value.data_tables[tableName].status === 'deleting') {
        this.dictionaryDB.clearTable(tableName).then(() => {
          offlineState.value.data_tables[tableName].download_progress = 0
          this.updateDownloadProgress()
          resolve(true)
        }).catch(err => reject(err))
      } else {
        return resolve(true)
      }
    })

    let dictionaryDataResponse: Nullable<DictionaryDataResponse> = null
    return new Promise<OfflineDataStatus>((resolve, reject) => {
      this.dictionaryDB.getLatestDictionaryVersion().then((latestDictionaryVer) => {
        requestData.dictionary_version = latestDictionaryVer
        prepareTable().then(() => {
          offlineState.value.data_tables[tableName].status = 'downloading'
          from(defer(() => downloadRequest())).pipe(
            switchMap((response) => {
              dictionaryDataResponse = response
              if (dictionaryDataResponse.records && dictionaryDataResponse.records.length > 0) {
                return from(this.dictionaryDB.putBulkData(tableName, dictionaryDataResponse.records).then(() => {
                  offlineState.value.data_tables[tableName].download_progress = this.dictionaryDB.downloadableTableMeta[tableName].current_count / this.dictionaryDB.downloadableTableMeta[tableName].max_count
                  this.updateDownloadProgress()
                }).catch(err => {
                  offlineState.value.data_tables[tableName].status = 'error'
                  console.error(err)
                  throw new Error(err)
                }))
              } return of(false)
            }),
            repeat({
              delay: () => {
                if (this.downloadsPaused) return EMPTY
                if (!offlineState.value.offlineServices[serviceName].enabled) return EMPTY
                if (offlineState.value.data_tables[tableName].status === 'error') throw new Error('some error')
                if (dictionaryDataResponse && dictionaryDataResponse.records && dictionaryDataResponse.records.length > 0) {
                  return of(true)
                } else {
                  offlineState.value.data_tables[tableName].status = 'downloaded'
                  return EMPTY
                }
              }
            })
          ).subscribe({
            complete: () => {
              console.log('downloadTable completed')
              if (this.downloadsPaused) return resolve('paused')
              resolve('downloaded')
            },
            error: (err) => {
              if (!this.globalStore.hasLocalOrInternetConnection) {
                this.downloadsPaused = true
                resolve('paused')
              } else {
                offlineState.value.data_tables[tableName].status = 'error'
                console.error(err)
                reject(err)
              }
            }
          })
        })
      })
    })
  }

  private processLessonDownloads (lessionId: number): Promise<OfflineDataStatus> {
    // const { offlineState } = storeToRefs(this.globalStore)
    return new Promise<OfflineDataStatus>((resolve, reject) => {
      resolve('downloaded')
    })
  }

  private processDeleteQueue (): Promise<QueueState> {
    const { offlineState } = storeToRefs(this.globalStore)
    console.log('processDeleteQueue')
    return new Promise<QueueState>((resolve, reject) => {
      from(defer(() => {
        const currentDownloadItem: Nullable<DataQueueItem> = offlineState.value.delete_queue[0]
        if (!currentDownloadItem) {
          console.log('delete queue empty')
          return of('finished')
        }
        if (currentDownloadItem.service_name) {
          return this.deleteServiceDownloads(currentDownloadItem.service_name).then(() => console.log('deleteServiceDownlaods promise resolved'))
        } else if (currentDownloadItem.lession_id) {
          return this.deleteLessonDownloads(currentDownloadItem.lession_id).then(() => console.log('deleteLessonDownloads promise resolved'))
        }
        throw new Error('processDeleteQueue(): delete queue item data missing fields')
      })).pipe(
        repeat({
          delay: () => {
            offlineState.value.delete_queue.shift()
            console.log(offlineState.value.delete_queue)
            if (offlineState.value.delete_queue.length > 0) {
              return of(true)
            }
            return EMPTY
          }
        })
        // finish if queue resolved with 'paused' or there is something in the delete queue
      ).subscribe({
        complete: () => {
          console.log('processDeleteQueue completed')
          resolve('finished')
        },
        error: (err) => {
          reject(err)
        }
      })
    })
  }

  public deleteServiceDownloads (serviceName: OfflineServiceName): Promise<OfflineDataStatus> {
    const { offlineState } = storeToRefs(this.globalStore)
    console.log('deleteServiceDownloads')
    return new Promise<OfflineDataStatus>((resolve, reject) => {
      offlineState.value.offlineServices[serviceName].status = 'deleting'
      from(this.serviceTables[serviceName]).pipe(
        concatMap((tableName: OfflineDataTableName) => {
          if (!offlineState.value.data_tables[tableName].enabled) {
            return from(new Promise<boolean>((resolve, reject) => {
              offlineState.value.data_tables[tableName].status = 'deleting'
              this.clearTable(tableName).then(() => {
                offlineState.value.data_tables[tableName].status = 'none'
                offlineState.value.data_tables[tableName].download_progress = 0
                this.updateDownloadProgress()
                resolve(true)
              }).catch(err => reject(err))
            }))
          } else return of(true)
        })
      ).pipe(
        minDelayPiped(1200)
      ).subscribe({
        complete: () => {
          console.log('deleteServiceDownloads completed')
          offlineState.value.offlineServices[serviceName].status = 'none'
          this.updateDownloadProgress()
          resolve('none')
        },
        error: (err) => {
          offlineState.value.offlineServices[serviceName].status = 'error'
          reject(err)
        }
      })
    })
  }

  private clearTable (tableName: OfflineDataTableName): Promise<OfflineDataStatus> {
    console.log('clearTable')
    return new Promise<OfflineDataStatus>((resolve, reject) => {
      this.dictionaryDB.clearTable(tableName).then(() => {
        resolve('none')
      }).catch(err => reject(err))
    })
  }

  public deleteLessonDownloads (lessonId: number): Promise<OfflineDataStatus> {
    // const { offlineState } = storeToRefs(this.globalStore)
    console.log('deleteLessonDownloads')
    return new Promise<OfflineDataStatus>((resolve) => {
      resolve('none')
    })
  }

  public updateDownloadProgress () {
    const { offlineState } = storeToRefs(this.globalStore)
    offlineState.value.offlineServices.vocabulary_suggestions.download_progress = 0
    offlineState.value.offlineServices.vocabulary_suggestions.download_progress += offlineState.value.data_tables.kanjiSearchTerms.download_progress
    offlineState.value.offlineServices.vocabulary_suggestions.download_progress += offlineState.value.data_tables.kanjisToSuggestions.download_progress
    offlineState.value.offlineServices.vocabulary_suggestions.download_progress += offlineState.value.data_tables.readingSearchTerms.download_progress
    offlineState.value.offlineServices.vocabulary_suggestions.download_progress += offlineState.value.data_tables.readingsToSuggestions.download_progress
    offlineState.value.offlineServices.vocabulary_suggestions.download_progress += offlineState.value.data_tables.vocabularySuggestions.download_progress
    offlineState.value.offlineServices.vocabulary_suggestions.download_progress /= 5

    offlineState.value.offlineServices.dictionary.download_progress = 0
    offlineState.value.offlineServices.dictionary.download_progress += offlineState.value.data_tables.kanjiSearchTerms.download_progress
    offlineState.value.offlineServices.dictionary.download_progress += offlineState.value.data_tables.readingSearchTerms.download_progress
    offlineState.value.offlineServices.dictionary.download_progress += offlineState.value.data_tables.compactEntries.download_progress
    offlineState.value.offlineServices.dictionary.download_progress /= 3
  }

  /*   public nextDownload (): Promise<boolean> {
    const { offlineState } = storeToRefs(this.globalStore)
    console.log('nextDownload')

    offlineState.value.data_tables.kanjiSearchTermTable.enabled = false
    offlineState.value.data_tables.readingSearchTermTable.enabled = false
    offlineState.value.data_tables.kanjiToSuggestionTable.enabled = false
    offlineState.value.data_tables.readingToSuggestionTable.enabled = false
    offlineState.value.data_tables.vocabSuggestionTable.enabled = false
    offlineState.value.data_tables.compactEntriesTable.enabled = false

    if (offlineState.value.offlineServices.vocabulary_suggestions.enabled) {
      offlineState.value.data_tables.kanjiSearchTermTable.enabled = true
      offlineState.value.data_tables.readingSearchTermTable.enabled = true
      offlineState.value.data_tables.kanjiToSuggestionTable.enabled = true
      offlineState.value.data_tables.readingToSuggestionTable.enabled = true
      offlineState.value.data_tables.vocabSuggestionTable.enabled = true
    }
    if (offlineState.value.offlineServices.dictionary.enabled) {
      offlineState.value.data_tables.kanjiSearchTermTable.enabled = true
      offlineState.value.data_tables.readingSearchTermTable.enabled = true
      offlineState.value.data_tables.compactEntriesTable.enabled = true
    }

    return new Promise<boolean>((resolve, reject) => {
      // download kanjiSearchTermsTable
      if (offlineState.value.data_tables.kanjiSearchTermTable.enabled &&
            offlineState.value.data_tables.kanjiSearchTermTable.status !== 'downloaded') {
        console.log('here 1')
        offlineState.value.data_tables.kanjiSearchTermTable.status = 'downloading'
        this.updateDownloadStates()
        this.downloadKanjiSearchTermsTable().then(() => {
          this.updateDownloadStates()
          resolve(true)
        }).catch(err => { reject(err) })
        return
      }
      // delete kanjiSearchTermsTable
      if (!offlineState.value.data_tables.kanjiSearchTermTable.enabled &&
        offlineState.value.data_tables.kanjiSearchTermTable.status !== 'none'
      ) {
        console.log('here 2')
        offlineState.value.data_tables.kanjiSearchTermTable.status = 'deleting'
        this.updateDownloadStates()
        dictionaryDB.clearKanjiSearchTermTable().then(() => {
          offlineState.value.data_tables.kanjiSearchTermTable.status = 'none'
          offlineState.value.data_tables.kanjiSearchTermTable.download_progress = 0
          this.updateDownloadProgress()
          this.updateDownloadStates()
          resolve(true)
        }).catch(err => { reject(err) })
        return
      }

      // download readingSearchTermsTable
      if (offlineState.value.data_tables.readingSearchTermTable.enabled &&
            offlineState.value.data_tables.readingSearchTermTable.status !== 'downloaded') {
        console.log('here 3')
        offlineState.value.data_tables.readingSearchTermTable.status = 'downloading'
        this.updateDownloadStates()
        this.downloadReadingSearchTermsTable().then(() => {
          this.updateDownloadStates()
          resolve(true)
        }).catch(err => { reject(err) })
        return
      }
      // delete readingSearchTermsTable
      if (!offlineState.value.data_tables.readingSearchTermTable.enabled &&
        offlineState.value.data_tables.readingSearchTermTable.status !== 'none'
      ) {
        console.log('here 4')
        offlineState.value.data_tables.readingSearchTermTable.status = 'deleting'
        this.updateDownloadStates()
        dictionaryDB.clearReadingSearchTermTable().then(() => {
          offlineState.value.data_tables.readingSearchTermTable.status = 'none'
          offlineState.value.data_tables.readingSearchTermTable.download_progress = 0
          this.updateDownloadProgress()
          this.updateDownloadStates()
          resolve(true)
        }).catch(err => { reject(err) })
        return
      }

      // download readingToSuggestionsTable
      if (offlineState.value.data_tables.readingToSuggestionTable.enabled &&
            offlineState.value.data_tables.readingToSuggestionTable.status !== 'downloaded') {
        console.log('here 5')
        offlineState.value.data_tables.readingToSuggestionTable.status = 'downloading'
        this.updateDownloadStates()
        this.downloadReadingToSuggestionsTable().then(() => {
          this.updateDownloadStates()
          resolve(true)
        }).catch(err => { reject(err) })
        return
      }
      // delete readingToSuggestionsTable
      if (!offlineState.value.data_tables.readingToSuggestionTable.enabled &&
        offlineState.value.data_tables.readingToSuggestionTable.status !== 'none'
      ) {
        console.log('here 6')
        offlineState.value.data_tables.readingToSuggestionTable.status = 'deleting'
        this.updateDownloadStates()
        dictionaryDB.clearReadingToSuggestionTable().then(() => {
          offlineState.value.data_tables.readingToSuggestionTable.status = 'none'
          offlineState.value.data_tables.readingToSuggestionTable.download_progress = 0
          this.updateDownloadProgress()
          this.updateDownloadStates()
          resolve(true)
        }).catch(err => { reject(err) })
        return
      }

      // download kanjiToSuggestionsTable
      if (offlineState.value.data_tables.kanjiToSuggestionTable.enabled &&
            offlineState.value.data_tables.kanjiToSuggestionTable.status !== 'downloaded') {
        console.log('here 7')
        offlineState.value.data_tables.kanjiToSuggestionTable.status = 'downloading'
        this.updateDownloadStates()
        this.downloadKanjiToSuggestionsTable().then(() => {
          this.updateDownloadStates()
          resolve(true)
        }).catch(err => { reject(err) })
        return
      }
      // delete kanjiToSuggestionsTable
      if (!offlineState.value.data_tables.kanjiToSuggestionTable.enabled &&
        offlineState.value.data_tables.kanjiToSuggestionTable.status !== 'none'
      ) {
        console.log('here 8')
        offlineState.value.data_tables.kanjiToSuggestionTable.status = 'deleting'
        this.updateDownloadStates()
        dictionaryDB.clearKanjiToSuggestionTable().then(() => {
          offlineState.value.data_tables.kanjiToSuggestionTable.status = 'none'
          offlineState.value.data_tables.kanjiToSuggestionTable.download_progress = 0
          this.updateDownloadProgress()
          this.updateDownloadStates()
          resolve(true)
        }).catch(err => { reject(err) })
        return
      }

      // download vocabSuggestionTable
      if (offlineState.value.data_tables.vocabSuggestionTable.enabled &&
            offlineState.value.data_tables.vocabSuggestionTable.status !== 'downloaded') {
        console.log('here 9')
        offlineState.value.data_tables.vocabSuggestionTable.status = 'downloading'
        this.updateDownloadStates()
        this.downloadVocabSuggestionsTable().then(() => {
          this.updateDownloadStates()
          resolve(true)
        }).catch(err => { reject(err) })
        return
      }
      // delete  vocabSuggestionTable
      if (!offlineState.value.data_tables.vocabSuggestionTable.enabled &&
            offlineState.value.data_tables.vocabSuggestionTable.status !== 'none') {
        console.log('here 10')
        offlineState.value.data_tables.vocabSuggestionTable.status = 'deleting'
        this.updateDownloadStates()
        dictionaryDB.clearVocabSuggestionTable().then(() => {
          offlineState.value.data_tables.vocabSuggestionTable.status = 'none'
          offlineState.value.data_tables.vocabSuggestionTable.download_progress = 0
          this.updateDownloadProgress()
          this.updateDownloadStates()
          resolve(true)
        }).catch(err => { reject(err) })
        return
      }

      // download compactEntriesTable
      if (offlineState.value.data_tables.compactEntriesTable.enabled &&
            offlineState.value.data_tables.compactEntriesTable.status !== 'downloaded') {
        console.log('here 11')
        offlineState.value.data_tables.compactEntriesTable.status = 'downloading'
        this.updateDownloadStates()
        this.downloadCompactEntriesTable().then(() => {
          this.updateDownloadStates()
          resolve(true)
        }).catch(err => { reject(err) })
        return
      }
      // delete  compactEntriesTable
      if (!offlineState.value.data_tables.compactEntriesTable.enabled &&
        offlineState.value.data_tables.compactEntriesTable.status !== 'none') {
        console.log('here 12')
        offlineState.value.data_tables.compactEntriesTable.status = 'deleting'
        this.updateDownloadStates()
        dictionaryDB.clearCompactEntryTable().then(() => {
          offlineState.value.data_tables.compactEntriesTable.status = 'none'
          offlineState.value.data_tables.compactEntriesTable.download_progress = 0
          this.updateDownloadProgress()
          this.updateDownloadStates()
          resolve(true)
        }).catch(err => { reject(err) })
        return
      }

      reject(new Error('nextDownload() did not find any pending downlaods'))
    })
  }

  private downloadKanjiSearchTermsTable (): Promise<boolean> {
    const { clientID, offlineState } = storeToRefs(this.globalStore)
    if (offlineState.value.data_tables.kanjiSearchTermTable.status === 'downloaded') return Promise.resolve(true)

    const requestData: DictionaryDataRequest = {
      client_id: clientID.value,
      table: 'kanjiSearchTermTable',
      packet_size: DICTIONARY_DOWNLOAD_PACKET_SIZE,
      chunk_size: DICTIONARY_DOWNLOAD_CHUNK_SIZE,
      max_uid: 0,
      dictionary_version: 0
    }

    const downloadRequest = () => new Promise<DictionaryDataResponse>((resolve, reject) => {
      dictionaryDB.getMaxUID('kanjiSearchTermTable').then((maxUID) => {
        requestData.max_uid = maxUID
        this.httpService.postWithRetry<DictionaryDataRequest, DictionaryDataResponse>(ROUTES.API_OFFLINE_DICTIONARY_DATA, requestData).then((response) => {
          resolve(response)
        }).catch(err => reject(err))
      })
    })

    const prepareTable = () => new Promise<boolean>((resolve, reject) => {
      if (offlineState.value.data_tables.kanjiSearchTermTable.status === 'error' || offlineState.value.data_tables.kanjiSearchTermTable.status === 'deleting') {
        dictionaryDB.clearKanjiSearchTermTable().then(() => {
          offlineState.value.data_tables.kanjiSearchTermTable.download_progress = 0
          this.updateDownloadProgress()
          resolve(true)
        }).catch(err => reject(err))
      } else {
        return resolve(true)
      }
    })

    let dictionaryDataResponse: Nullable<DictionaryDataResponse> = null
    return new Promise<boolean>((resolve, reject) => {
      this.getLatestDictionaryVersion().then((dictVersion) => {
        requestData.dictionary_version = dictVersion
        prepareTable().then(() => {
          offlineState.value.data_tables.kanjiSearchTermTable.status = 'downloading'
          from(defer(() => downloadRequest())).pipe(
            switchMap((response) => {
              dictionaryDataResponse = response
              if (dictionaryDataResponse.kanjiSearchTerms && dictionaryDataResponse.kanjiSearchTerms.length > 0) {
                return from(dictionaryDB.putKanjiSearchTerms(dictionaryDataResponse.kanjiSearchTerms).then(() => {
                  dictionaryDB.kanjiSearchTermTable.count().then((countVal) => {
                    offlineState.value.data_tables.kanjiSearchTermTable.download_progress = countVal / this.tableRecordCounts.kanjiSearchTermTableCount
                    this.updateDownloadProgress()
                  }).catch(err => {
                    offlineState.value.data_tables.kanjiSearchTermTable.status = 'error'
                    console.error(err)
                    throw new Error(err)
                  })
                }).catch(err => {
                  offlineState.value.data_tables.kanjiSearchTermTable.status = 'error'
                  console.error(err)
                  throw new Error(err)
                }))
              } return of(false)
            }),
            repeat({
              delay: () => {
                if (!offlineState.value.offlineServices.vocabulary_suggestions.enabled) return EMPTY
                if (offlineState.value.data_tables.kanjiSearchTermTable.status === 'error') throw new Error('some error')
                if (dictionaryDataResponse && dictionaryDataResponse.kanjiSearchTerms && dictionaryDataResponse.kanjiSearchTerms.length > 0) {
                  return of(true)
                } else {
                  offlineState.value.data_tables.kanjiSearchTermTable.status = 'downloaded'
                  return EMPTY
                }
              }
            })
          ).subscribe({
            complete: () => {
              resolve(true)
            },
            error: (err) => {
              offlineState.value.data_tables.kanjiSearchTermTable.status = 'error'
              console.error(err)
              reject(err)
            }
          })
        })
      })
    })
  }

  private downloadKanjiToSuggestionsTable (): Promise<boolean> {
    const { clientID, offlineState } = storeToRefs(this.globalStore)
    if (offlineState.value.data_tables.kanjiToSuggestionTable.status === 'downloaded') return Promise.resolve(true)

    const requestData: DictionaryDataRequest = {
      client_id: clientID.value,
      table: 'kanjiToSuggestionTable',
      packet_size: DICTIONARY_DOWNLOAD_PACKET_SIZE,
      chunk_size: DICTIONARY_DOWNLOAD_CHUNK_SIZE,
      max_uid: 0,
      dictionary_version: 0
    }

    const downloadRequest = () => new Promise<DictionaryDataResponse>((resolve, reject) => {
      dictionaryDB.getMaxUID('kanjiToSuggestionTable').then((maxUID) => {
        requestData.max_uid = maxUID
        this.httpService.postWithRetry<DictionaryDataRequest, DictionaryDataResponse>(ROUTES.API_OFFLINE_DICTIONARY_DATA, requestData).then((response) => {
          resolve(response)
        }).catch(err => reject(err))
      })
    })

    const prepareTable = () => new Promise<boolean>((resolve, reject) => {
      if (offlineState.value.data_tables.kanjiToSuggestionTable.status === 'error' || offlineState.value.data_tables.kanjiToSuggestionTable.status === 'deleting') {
        dictionaryDB.clearKanjiToSuggestionTable().then(() => {
          offlineState.value.data_tables.kanjiToSuggestionTable.download_progress = 0
          this.updateDownloadProgress()
          resolve(true)
        }).catch(err => reject(err))
      } else {
        return resolve(true)
      }
    })

    let dictionaryDataResponse: Nullable<DictionaryDataResponse> = null
    return new Promise<boolean>((resolve, reject) => {
      this.getLatestDictionaryVersion().then((dictVersion) => {
        requestData.dictionary_version = dictVersion
        prepareTable().then(() => {
          offlineState.value.data_tables.kanjiToSuggestionTable.status = 'downloading'
          from(defer(() => downloadRequest())).pipe(
            switchMap((response) => {
              dictionaryDataResponse = response
              if (dictionaryDataResponse.kanjiToSuggestions && dictionaryDataResponse.kanjiToSuggestions.length > 0) {
                return from(dictionaryDB.putKanjiToSuggestions(dictionaryDataResponse.kanjiToSuggestions).then(() => {
                  dictionaryDB.kanjiToSuggestionTable.count().then((countVal) => {
                    offlineState.value.data_tables.kanjiToSuggestionTable.download_progress = countVal / this.tableRecordCounts.kanjiToSuggestionTableCount
                    this.updateDownloadProgress()
                  }).catch(err => {
                    offlineState.value.data_tables.kanjiToSuggestionTable.status = 'error'
                    console.error(err)
                    throw new Error(err)
                  })
                }).catch(err => {
                  offlineState.value.data_tables.kanjiToSuggestionTable.status = 'error'
                  console.error(err)
                  throw new Error(err)
                }))
              } return of(false)
            }),
            repeat({
              delay: () => {
                if (!offlineState.value.offlineServices.vocabulary_suggestions.enabled) return EMPTY
                if (offlineState.value.data_tables.kanjiToSuggestionTable.status === 'error') throw new Error('some error')
                if (dictionaryDataResponse && dictionaryDataResponse.kanjiToSuggestions && dictionaryDataResponse.kanjiToSuggestions.length > 0) {
                  return of(true)
                } else {
                  offlineState.value.data_tables.kanjiToSuggestionTable.status = 'downloaded'
                  return EMPTY
                }
              }
            })
          ).subscribe({
            complete: () => {
              resolve(true)
            },
            error: (err) => {
              offlineState.value.data_tables.kanjiToSuggestionTable.status = 'error'
              console.error(err)
              reject(err)
            }
          })
        })
      })
    })
  }

  private downloadReadingToSuggestionsTable (): Promise<boolean> {
    const { clientID, offlineState } = storeToRefs(this.globalStore)
    if (offlineState.value.data_tables.readingToSuggestionTable.status === 'downloaded') return Promise.resolve(true)

    const requestData: DictionaryDataRequest = {
      client_id: clientID.value,
      table: 'readingToSuggestionTable',
      packet_size: DICTIONARY_DOWNLOAD_PACKET_SIZE,
      chunk_size: DICTIONARY_DOWNLOAD_CHUNK_SIZE,
      max_uid: 0,
      dictionary_version: 0
    }

    const downloadRequest = () => new Promise<DictionaryDataResponse>((resolve, reject) => {
      dictionaryDB.getMaxUID('readingToSuggestionTable').then((maxUID) => {
        requestData.max_uid = maxUID
        this.httpService.postWithRetry<DictionaryDataRequest, DictionaryDataResponse>(ROUTES.API_OFFLINE_DICTIONARY_DATA, requestData).then((response) => {
          resolve(response)
        }).catch(err => reject(err))
      })
    })

    const prepareTable = () => new Promise<boolean>((resolve, reject) => {
      if (offlineState.value.data_tables.readingToSuggestionTable.status === 'error' || offlineState.value.data_tables.readingToSuggestionTable.status === 'deleting') {
        dictionaryDB.clearReadingToSuggestionTable().then(() => {
          offlineState.value.data_tables.readingToSuggestionTable.download_progress = 0
          this.updateDownloadProgress()
          resolve(true)
        }).catch(err => reject(err))
      } else {
        return resolve(true)
      }
    })

    let dictionaryDataResponse: Nullable<DictionaryDataResponse> = null
    return new Promise<boolean>((resolve, reject) => {
      this.getLatestDictionaryVersion().then((dictVersion) => {
        requestData.dictionary_version = dictVersion
        prepareTable().then(() => {
          offlineState.value.data_tables.readingToSuggestionTable.status = 'downloading'
          from(defer(() => downloadRequest())).pipe(
            switchMap((response) => {
              dictionaryDataResponse = response
              if (dictionaryDataResponse.readingToSuggestions && dictionaryDataResponse.readingToSuggestions.length > 0) {
                return from(dictionaryDB.putReadingToSuggestions(dictionaryDataResponse.readingToSuggestions).then(() => {
                  dictionaryDB.readingToSuggestionTable.count().then((countVal) => {
                    offlineState.value.data_tables.readingToSuggestionTable.download_progress = countVal / this.tableRecordCounts.readingToSuggestionTableCount
                    this.updateDownloadProgress()
                  }).catch(err => {
                    offlineState.value.data_tables.readingToSuggestionTable.status = 'error'
                    console.error(err)
                    throw new Error(err)
                  })
                }).catch(err => {
                  offlineState.value.data_tables.readingToSuggestionTable.status = 'error'
                  console.error(err)
                  throw new Error(err)
                }))
              } return of(false)
            }),
            repeat({
              delay: () => {
                if (!offlineState.value.offlineServices.vocabulary_suggestions.enabled) return EMPTY
                if (offlineState.value.data_tables.readingToSuggestionTable.status === 'error') throw new Error('some error')
                if (dictionaryDataResponse && dictionaryDataResponse.readingToSuggestions && dictionaryDataResponse.readingToSuggestions.length > 0) {
                  return of(true)
                } else {
                  offlineState.value.data_tables.readingToSuggestionTable.status = 'downloaded'
                  return EMPTY
                }
              }
            })
          ).subscribe({
            complete: () => {
              resolve(true)
            },
            error: (err) => {
              offlineState.value.data_tables.readingToSuggestionTable.status = 'error'
              console.error(err)
              reject(err)
            }
          })
        })
      })
    })
  }

  private downloadVocabSuggestionsTable (): Promise<boolean> {
    const { clientID, offlineState } = storeToRefs(this.globalStore)
    if (offlineState.value.data_tables.vocabSuggestionTable.status === 'downloaded') return Promise.resolve(true)

    const requestData: DictionaryDataRequest = {
      client_id: clientID.value,
      table: 'vocabSuggestionTable',
      packet_size: DICTIONARY_DOWNLOAD_PACKET_SIZE,
      chunk_size: DICTIONARY_DOWNLOAD_CHUNK_SIZE,
      max_uid: 0,
      dictionary_version: 0
    }

    const downloadRequest = () => new Promise<DictionaryDataResponse>((resolve, reject) => {
      dictionaryDB.getMaxUID('vocabSuggestionTable').then((maxUID) => {
        requestData.max_uid = maxUID
        this.httpService.postWithRetry<DictionaryDataRequest, DictionaryDataResponse>(ROUTES.API_OFFLINE_DICTIONARY_DATA, requestData).then((response) => {
          resolve(response)
        }).catch(err => reject(err))
      })
    })

    const prepareTable = () => new Promise<boolean>((resolve, reject) => {
      if (offlineState.value.data_tables.vocabSuggestionTable.status === 'error' || offlineState.value.data_tables.vocabSuggestionTable.status === 'deleting') {
        dictionaryDB.clearVocabSuggestionTable().then(() => {
          offlineState.value.data_tables.vocabSuggestionTable.download_progress = 0
          this.updateDownloadProgress()
          resolve(true)
        }).catch(err => reject(err))
      } else {
        return resolve(true)
      }
    })

    let dictionaryDataResponse: Nullable<DictionaryDataResponse> = null
    return new Promise<boolean>((resolve, reject) => {
      this.getLatestDictionaryVersion().then((dictVersion) => {
        requestData.dictionary_version = dictVersion
        prepareTable().then(() => {
          offlineState.value.data_tables.vocabSuggestionTable.status = 'downloading'
          from(defer(() => downloadRequest())).pipe(
            switchMap((response) => {
              dictionaryDataResponse = response
              if (dictionaryDataResponse.vocabSuggestions && dictionaryDataResponse.vocabSuggestions.length > 0) {
                return from(dictionaryDB.putVocabSuggestions(dictionaryDataResponse.vocabSuggestions).then(() => {
                  dictionaryDB.vocabSuggestionTable.count().then((countVal) => {
                    offlineState.value.data_tables.vocabSuggestionTable.download_progress = countVal / this.tableRecordCounts.vocabSuggestionTableCount
                    this.updateDownloadProgress()
                  }).catch(err => {
                    offlineState.value.data_tables.vocabSuggestionTable.status = 'error'
                    console.error(err)
                    throw new Error(err)
                  })
                }).catch(err => {
                  offlineState.value.data_tables.vocabSuggestionTable.status = 'error'
                  console.error(err)
                  throw new Error(err)
                }))
              } return of(false)
            }),
            repeat({
              delay: () => {
                if (!offlineState.value.offlineServices.vocabulary_suggestions.enabled) return EMPTY
                if (offlineState.value.data_tables.vocabSuggestionTable.status === 'error') throw new Error('some error')
                if (dictionaryDataResponse && dictionaryDataResponse.vocabSuggestions && dictionaryDataResponse.vocabSuggestions.length > 0) {
                  return of(true)
                } else {
                  offlineState.value.data_tables.vocabSuggestionTable.status = 'downloaded'
                  return EMPTY
                }
              }
            })
          ).subscribe({
            complete: () => {
              resolve(true)
            },
            error: (err) => {
              offlineState.value.data_tables.vocabSuggestionTable.status = 'error'
              console.error(err)
              reject(err)
            }
          })
        })
      })
    })
  }

  private downloadReadingSearchTermsTable (): Promise<boolean> {
    const { clientID, offlineState } = storeToRefs(this.globalStore)
    if (offlineState.value.data_tables.readingSearchTermTable.status === 'downloaded') return Promise.resolve(true)

    const requestData: DictionaryDataRequest = {
      client_id: clientID.value,
      table: 'readingSearchTermTable',
      packet_size: DICTIONARY_DOWNLOAD_PACKET_SIZE,
      chunk_size: DICTIONARY_DOWNLOAD_CHUNK_SIZE,
      max_uid: 0,
      dictionary_version: 0
    }

    const downloadRequest = () => new Promise<DictionaryDataResponse>((resolve, reject) => {
      dictionaryDB.getMaxUID('readingSearchTermTable').then((maxUID) => {
        requestData.max_uid = maxUID
        this.httpService.postWithRetry<DictionaryDataRequest, DictionaryDataResponse>(ROUTES.API_OFFLINE_DICTIONARY_DATA, requestData).then((response) => {
          resolve(response)
        }).catch(err => reject(err))
      })
    })

    const prepareTable = () => new Promise<boolean>((resolve, reject) => {
      if (offlineState.value.data_tables.readingSearchTermTable.status === 'error' || offlineState.value.data_tables.readingSearchTermTable.status === 'deleting') {
        dictionaryDB.clearReadingSearchTermTable().then(() => {
          offlineState.value.data_tables.readingSearchTermTable.download_progress = 0
          this.updateDownloadProgress()
          resolve(true)
        }).catch(err => reject(err))
      } else {
        return resolve(true)
      }
    })

    let dictionaryDataResponse: Nullable<DictionaryDataResponse> = null
    return new Promise<boolean>((resolve, reject) => {
      this.getLatestDictionaryVersion().then((dictVersion) => {
        requestData.dictionary_version = dictVersion
        prepareTable().then(() => {
          offlineState.value.data_tables.readingSearchTermTable.status = 'downloading'
          from(defer(() => downloadRequest())).pipe(
            switchMap((response) => {
              dictionaryDataResponse = response
              if (dictionaryDataResponse.readingSearchTerms && dictionaryDataResponse.readingSearchTerms.length > 0) {
                return from(dictionaryDB.putReadingSearchTerms(dictionaryDataResponse.readingSearchTerms).then(() => {
                  dictionaryDB.readingSearchTermTable.count().then((countVal) => {
                    offlineState.value.data_tables.readingSearchTermTable.download_progress = countVal / this.tableRecordCounts.readingSearchTermTableCount
                    this.updateDownloadProgress()
                  }).catch(err => {
                    offlineState.value.data_tables.readingSearchTermTable.status = 'error'
                    console.error(err)
                    throw new Error(err)
                  })
                }).catch(err => {
                  offlineState.value.data_tables.readingSearchTermTable.status = 'error'
                  console.error(err)
                  throw new Error(err)
                }))
              } return of(false)
            }),
            repeat({
              delay: () => {
                if (!offlineState.value.offlineServices.vocabulary_suggestions.enabled) return EMPTY
                if (offlineState.value.data_tables.readingSearchTermTable.status === 'error') throw new Error('some error')
                if (dictionaryDataResponse && dictionaryDataResponse.readingSearchTerms && dictionaryDataResponse.readingSearchTerms.length > 0) {
                  return of(true)
                } else {
                  offlineState.value.data_tables.readingSearchTermTable.status = 'downloaded'
                  return EMPTY
                }
              }
            })
          ).subscribe({
            complete: () => {
              resolve(true)
            },
            error: (err) => {
              offlineState.value.data_tables.readingSearchTermTable.status = 'error'
              console.error(err)
              reject(err)
            }
          })
        })
      })
    })
  }

  private downloadCompactEntriesTable (): Promise<boolean> {
    const { clientID, offlineState } = storeToRefs(this.globalStore)
    if (offlineState.value.data_tables.compactEntriesTable.status === 'downloaded') return Promise.resolve(true)

    const requestData: DictionaryDataRequest = {
      client_id: clientID.value,
      table: 'compactEntryTable',
      packet_size: DICTIONARY_DOWNLOAD_PACKET_SIZE,
      chunk_size: DICTIONARY_DOWNLOAD_CHUNK_SIZE,
      max_uid: 0,
      dictionary_version: 0
    }

    const downloadRequest = () => new Promise<DictionaryDataResponse>((resolve, reject) => {
      dictionaryDB.getMaxUID('compactEntryTable').then((maxUID) => {
        requestData.max_uid = maxUID
        this.httpService.postWithRetry<DictionaryDataRequest, DictionaryDataResponse>(ROUTES.API_OFFLINE_DICTIONARY_DATA, requestData).then((response) => {
          resolve(response)
        }).catch(err => reject(err))
      })
    })

    const prepareTable = () => new Promise<boolean>((resolve, reject) => {
      if (offlineState.value.data_tables.compactEntriesTable.status === 'error' || offlineState.value.data_tables.compactEntriesTable.status === 'deleting') {
        dictionaryDB.clearCompactEntryTable().then(() => {
          offlineState.value.data_tables.compactEntriesTable.download_progress = 0
          this.updateDownloadProgress()
          resolve(true)
        }).catch(err => reject(err))
      } else {
        return resolve(true)
      }
    })

    let dictionaryDataResponse: Nullable<DictionaryDataResponse> = null
    return new Promise<boolean>((resolve, reject) => {
      this.getLatestDictionaryVersion().then((dictVersion) => {
        requestData.dictionary_version = dictVersion
        prepareTable().then(() => {
          offlineState.value.data_tables.compactEntriesTable.status = 'downloading'
          from(defer(() => downloadRequest())).pipe(
            switchMap((response) => {
              dictionaryDataResponse = response
              if (dictionaryDataResponse.compactEntries && dictionaryDataResponse.compactEntries.length > 0) {
                return from(dictionaryDB.putCompactEntries(dictionaryDataResponse.compactEntries).then(() => {
                  dictionaryDB.compactEntryTable.count().then((countVal) => {
                    offlineState.value.data_tables.compactEntriesTable.download_progress = countVal / this.tableRecordCounts.readingSearchTermTableCount
                    this.updateDownloadProgress()
                  }).catch(err => {
                    offlineState.value.data_tables.compactEntriesTable.status = 'error'
                    console.error(err)
                    throw new Error(err)
                  })
                }).catch(err => {
                  offlineState.value.data_tables.compactEntriesTable.status = 'error'
                  console.error(err)
                  throw new Error(err)
                }))
              } return of(false)
            }),
            repeat({
              delay: () => {
                if (!offlineState.value.offlineServices.dictionary.enabled) return EMPTY
                if (offlineState.value.data_tables.compactEntriesTable.status === 'error') throw new Error('some error')
                if (dictionaryDataResponse && dictionaryDataResponse.compactEntries && dictionaryDataResponse.compactEntries.length > 0) {
                  return of(true)
                } else {
                  offlineState.value.data_tables.compactEntriesTable.status = 'downloaded'
                  return EMPTY
                }
              }
            })
          ).subscribe({
            complete: () => {
              resolve(true)
            },
            error: (err) => {
              offlineState.value.data_tables.compactEntriesTable.status = 'error'
              console.error(err)
              reject(err)
            }
          })
        })
      })
    })
  }

  public updateDownloadProgress () {
    const { offlineState } = storeToRefs(this.globalStore)
    offlineState.value.offlineServices.vocabulary_suggestions.download_progress = 0
    offlineState.value.offlineServices.vocabulary_suggestions.download_progress += offlineState.value.data_tables.kanjiSearchTermTable.download_progress
    offlineState.value.offlineServices.vocabulary_suggestions.download_progress += offlineState.value.data_tables.kanjiToSuggestionTable.download_progress
    offlineState.value.offlineServices.vocabulary_suggestions.download_progress += offlineState.value.data_tables.readingSearchTermTable.download_progress
    offlineState.value.offlineServices.vocabulary_suggestions.download_progress += offlineState.value.data_tables.readingToSuggestionTable.download_progress
    offlineState.value.offlineServices.vocabulary_suggestions.download_progress += offlineState.value.data_tables.vocabSuggestionTable.download_progress
    offlineState.value.offlineServices.vocabulary_suggestions.download_progress /= 5

    offlineState.value.offlineServices.dictionary.download_progress = 0
    offlineState.value.offlineServices.dictionary.download_progress += offlineState.value.data_tables.kanjiSearchTermTable.download_progress
    offlineState.value.offlineServices.dictionary.download_progress += offlineState.value.data_tables.readingSearchTermTable.download_progress
    offlineState.value.offlineServices.dictionary.download_progress += offlineState.value.data_tables.compactEntriesTable.download_progress
    offlineState.value.offlineServices.dictionary.download_progress /= 3
  }

  public isDownloadPending (): boolean {
    const { offlineState } = storeToRefs(this.globalStore)
    if (offlineState.value.offlineServices.vocabulary_suggestions.enabled && offlineState.value.offlineServices.vocabulary_suggestions.status !== 'error' && offlineState.value.offlineServices.vocabulary_suggestions.status !== 'downloaded') {
      console.log('download pending 1...')
      return true
    }
    if (!offlineState.value.offlineServices.vocabulary_suggestions.enabled && offlineState.value.offlineServices.vocabulary_suggestions.status !== 'none') {
      console.log('download pending 2...')
      return true
    }
    if (offlineState.value.offlineServices.dictionary.enabled && offlineState.value.offlineServices.dictionary.status !== 'error' && offlineState.value.offlineServices.dictionary.status !== 'downloaded') {
      console.log('download pending 3...')
      return true
    }
    if (!offlineState.value.offlineServices.dictionary.enabled && offlineState.value.offlineServices.dictionary.status !== 'none') {
      console.log('download pending 4...')
      return true
    }
    console.log('no download pending...')
    return false
  }

  public updateDownloadStates () {
    const { offlineState } = storeToRefs(this.globalStore)
    // set pending states

    // vocabulary_suggestions
    if (offlineState.value.offlineServices.vocabulary_suggestions.enabled) {
      if (offlineState.value.data_tables.kanjiSearchTermTable.status === 'error') offlineState.value.offlineServices.vocabulary_suggestions.status = 'error'
      else if (offlineState.value.data_tables.kanjiToSuggestionTable.status === 'error') offlineState.value.offlineServices.vocabulary_suggestions.status = 'error'
      else if (offlineState.value.data_tables.readingSearchTermTable.status === 'error') offlineState.value.offlineServices.vocabulary_suggestions.status = 'error'
      else if (offlineState.value.data_tables.readingToSuggestionTable.status === 'error') offlineState.value.offlineServices.vocabulary_suggestions.status = 'error'
      else if (offlineState.value.data_tables.vocabSuggestionTable.status === 'error') offlineState.value.offlineServices.vocabulary_suggestions.status = 'error'
      else if (offlineState.value.offlineServices.dictionary.enabled && offlineState.value.offlineServices.dictionary.status === 'downloading') {
        offlineState.value.offlineServices.dictionary.status = 'pending'
      } else if (offlineState.value.data_tables.kanjiSearchTermTable.status === 'downloaded' &&
        offlineState.value.data_tables.readingSearchTermTable.status === 'downloaded' &&
        offlineState.value.data_tables.kanjiToSuggestionTable.status === 'downloaded' &&
        offlineState.value.data_tables.readingToSuggestionTable.status === 'downloaded' &&
        offlineState.value.data_tables.vocabSuggestionTable.status === 'downloaded'
      ) offlineState.value.offlineServices.vocabulary_suggestions.status = 'downloaded'
      else if (offlineState.value.data_tables.kanjiSearchTermTable.status === 'downloading' ||
        offlineState.value.data_tables.readingSearchTermTable.status === 'downloading' ||
        offlineState.value.data_tables.kanjiToSuggestionTable.status === 'downloading' ||
        offlineState.value.data_tables.readingToSuggestionTable.status === 'downloading' ||
        offlineState.value.data_tables.vocabSuggestionTable.status === 'downloading'
      ) offlineState.value.offlineServices.vocabulary_suggestions.status = 'downloading'
    } else { // vocabulary suggestions disabled, dictionary disabled
      if (!offlineState.value.offlineServices.dictionary.enabled) {
        if (offlineState.value.data_tables.kanjiSearchTermTable.status === 'deleting' ||
            offlineState.value.data_tables.readingSearchTermTable.status === 'deleting' ||
            offlineState.value.data_tables.kanjiToSuggestionTable.status === 'deleting' ||
            offlineState.value.data_tables.readingToSuggestionTable.status === 'deleting' ||
            offlineState.value.data_tables.vocabSuggestionTable.status === 'deleting'
        ) offlineState.value.offlineServices.vocabulary_suggestions.status = 'deleting'
        else if (offlineState.value.data_tables.kanjiSearchTermTable.status === 'none' &&
            offlineState.value.data_tables.readingSearchTermTable.status === 'none' &&
            offlineState.value.data_tables.kanjiToSuggestionTable.status === 'none' &&
            offlineState.value.data_tables.readingToSuggestionTable.status === 'none' &&
            offlineState.value.data_tables.vocabSuggestionTable.status === 'none'
        ) offlineState.value.offlineServices.vocabulary_suggestions.status = 'none'
        else {
          offlineState.value.offlineServices.vocabulary_suggestions.status = 'deleting'
        }
      } else { // vocabulary suggestions disabled, dictionary enabled
        if (offlineState.value.data_tables.kanjiToSuggestionTable.status === 'deleting' ||
            offlineState.value.data_tables.readingToSuggestionTable.status === 'deleting' ||
            offlineState.value.data_tables.vocabSuggestionTable.status === 'deleting'
        ) offlineState.value.offlineServices.vocabulary_suggestions.status = 'deleting'
        else if (offlineState.value.data_tables.kanjiToSuggestionTable.status === 'none' &&
            offlineState.value.data_tables.readingToSuggestionTable.status === 'none' &&
            offlineState.value.data_tables.vocabSuggestionTable.status === 'none'
        ) offlineState.value.offlineServices.vocabulary_suggestions.status = 'none'
        else {
          offlineState.value.offlineServices.vocabulary_suggestions.status = 'deleting'
        }
      }
    }
    // dictionary
    if (offlineState.value.offlineServices.dictionary.enabled) {
      if (offlineState.value.data_tables.kanjiSearchTermTable.status === 'error') offlineState.value.offlineServices.dictionary.status = 'error'
      else if (offlineState.value.data_tables.readingSearchTermTable.status === 'error') offlineState.value.offlineServices.dictionary.status = 'error'
      else if (offlineState.value.data_tables.compactEntriesTable.status === 'error') offlineState.value.offlineServices.dictionary.status = 'error'
      else if (offlineState.value.offlineServices.vocabulary_suggestions.enabled && offlineState.value.offlineServices.vocabulary_suggestions.status === 'downloading') {
        offlineState.value.offlineServices.dictionary.status = 'pending'
      } else if (offlineState.value.data_tables.kanjiSearchTermTable.status === 'downloaded' &&
        offlineState.value.data_tables.readingSearchTermTable.status === 'downloaded' &&
        offlineState.value.data_tables.compactEntriesTable.status === 'downloaded'
      ) offlineState.value.offlineServices.dictionary.status = 'downloaded'
      else if (offlineState.value.data_tables.kanjiSearchTermTable.status === 'downloading' ||
        offlineState.value.data_tables.readingSearchTermTable.status === 'downloading' ||
        offlineState.value.data_tables.compactEntriesTable.status === 'downloading'
      ) offlineState.value.offlineServices.dictionary.status = 'downloading'
    } else { // dictionary disabled, vocabulary suggestions disabled
      if (!offlineState.value.offlineServices.vocabulary_suggestions.enabled) {
        if (offlineState.value.data_tables.kanjiSearchTermTable.status === 'deleting' ||
          offlineState.value.data_tables.readingSearchTermTable.status === 'deleting' ||
          offlineState.value.data_tables.compactEntriesTable.status === 'deleting'
        ) offlineState.value.offlineServices.dictionary.status = 'deleting'
        else if (offlineState.value.data_tables.kanjiSearchTermTable.status === 'none' &&
          offlineState.value.data_tables.readingSearchTermTable.status === 'none' &&
          offlineState.value.data_tables.compactEntriesTable.status === 'none'
        ) offlineState.value.offlineServices.dictionary.status = 'none'
        else {
          offlineState.value.offlineServices.dictionary.status = 'deleting'
        }
      } else { // dictionary disabled, vocabulary suggestions enabled
        if (offlineState.value.data_tables.compactEntriesTable.status === 'deleting'
        ) offlineState.value.offlineServices.dictionary.status = 'deleting'
        else if (offlineState.value.data_tables.compactEntriesTable.status === 'none'
        ) offlineState.value.offlineServices.dictionary.status = 'none'
        else {
          offlineState.value.offlineServices.dictionary.status = 'deleting'
        }
      }
    }
  }

  public restartServiceDownload (serviceName: OfflineServiceName) {
    const { offlineState } = storeToRefs(this.globalStore)
    if (serviceName === 'vocabulary_suggestions' && offlineState.value.offlineServices.vocabulary_suggestions.enabled) {
      offlineState.value.offlineServices.vocabulary_suggestions.status = 'downloading'
    }
    if (serviceName === 'dictionary' && offlineState.value.offlineServices.dictionary.enabled) {
      offlineState.value.offlineServices.dictionary.status = 'downloading'
    }
    setTimeout(() => {
      this.processDownloadQueue()
    }, 300)
  }

  public restartDownloadProcessing () {
    const { offlineServiceStatus } = storeToRefs(this.globalStore)
    offlineServiceStatus.value = 'okay'
    this.processDownloadQueue()
  }

  public processDownloadQueue () {
    const { offlineState, offlineServiceStatus } = storeToRefs(this.globalStore)
    console.log('processDownloadQueue')
    this.updateDownloadStates()
    if (this.isProcessingDownloads) return
    if (!this.isDownloadPending()) return

    this.getLatestDictionaryVersion().then((latestVersion) => {
      if (latestVersion !== offlineState.value.dictionary_version) {
        this.versionUpDictionary()
      } else {
        this.isProcessingDownloads = true
        this.getTableRecordCounts().then(() => {
          from(defer(() => this.nextDownload().finally(() => this.updateDownloadStates()))
          ).pipe(
            repeat({
              delay: () => {
                if (this.isDownloadPending()) {
                  return of(true)
                }
                return EMPTY
              }
            }),
            retry({
              delay: () => {
                if (this.isDownloadPending()) {
                  return of(true)
                }
                return EMPTY
              }
            }
            )).subscribe({
            complete: () => {
              console.log('complete processing queue')
              this.isProcessingDownloads = false
            },
            error: (err) => {
              this.isProcessingDownloads = false
              console.error(err)
            }
          })
        }).catch(err => {
          offlineServiceStatus.value = 'error'
          this.isProcessingDownloads = false
          console.error(err)
        })
      }
    }).catch(err => {
      offlineServiceStatus.value = 'error'
      this.isProcessingDownloads = false
      console.error(err)
    })
  } */

  /*   private pollFileStatus (): Promise<ExportVocabularyJobMeta> {
    console.log('pollFileStatus')
    return new Promise<ExportVocabularyJobMeta>((resolve, reject) => {
      const { offlineState } = storeToRefs(this.globalStore)
      const clientID = this.storageService.getValue(STORAGE_KEYS.CLEINT_ID)
      if (!clientID) {
        reject(new Error('deviceID missing, cannot poll export job'))
        return
      }
      const exportRequest: ExportRequest = {
        client_id: clientID
      }
      if (offlineState.value.offlineMode && offlineState.value.offlineServices.vocabulary.enabled && offlineState.value.offlineServices.vocabulary.last_synced) {
        exportRequest.last_vocab_sync_date = offlineState.value.offlineServices.vocabulary.last_synced
      }
      this.httpService.post<ExportRequest, ExportVocabularyJobMeta>(API_OFFLINE_FILESTATUS, exportRequest).then((response) => {
        if (process.env.DEBUGGING) {
          if (!exportVocabJobDataAalidator(response.data)) {
            throw new ValidationFailed(exportVocabJobDataAalidator.errors)
          }
        }
        resolve(response.data)
      }).catch(err => {
        reject(err)
      })
    })
  } */

  /*   public test_pollFileStatus (): Promise<ExportVocabularyJobMeta> {
    return new Promise<ExportVocabularyJobMeta>((resolve, reject) => {
      const { offlineState } = storeToRefs(this.globalStore)
      const clientID = this.storageService.getValue(STORAGE_KEYS.CLEINT_ID)
      if (!clientID) throw new Error('CLEINT_ID missing, cannot poll export job')
      const exportRequest: ExportRequest = {
        client_id: clientID
      }
      if (offlineState.value.offlineMode && offlineState.value.offlineServices.vocabulary.enabled && offlineState.value.offlineServices.vocabulary.last_synced) {
        exportRequest.last_vocab_sync_date = offlineState.value.offlineServices.vocabulary.last_synced
      }
      this.httpService.post<ExportRequest, ExportVocabularyJobMeta>(API_OFFLINE_FILESTATUS, exportRequest).then((response) => {
        if (process.env.DEBUGGING) {
          if (!exportVocabJobDataAalidator(response.data)) {
            throw new ValidationFailed(exportVocabJobDataAalidator.errors)
          }
        }
        this.exportVocabJobMeta = response.data
        console.log('poll result:')
        console.log(this.exportVocabJobMeta)
        resolve(response.data)
      }).catch(err => {
        reject(err)
      })
    })
  } */

  /*   public abortExportVocabularyJob () {
    this.abortexportJobPolling = true
  } */

  /*   public exportVocabularyJob (): Subject<ExportVocabularyJobMeta> {
    if (this.isPollingFileStatus) {
      console.log('already polling!')
      return this.fileStatusPollingSub
    } else {
      this.fileStatusPollingSub = new Subject<ExportVocabularyJobMeta>()
    }
    this.abortexportJobPolling = false
    this.isPollingFileStatus = true
    // poll server every X seconds, emit each poll result, stop when status is 'ready'
    // let lastPollTime = Date.now()
    // let pollIntervalMS = 3000
    console.log('gunna poll now!')
    const sub = from(defer(() => this.pollFileStatus())).pipe(
      switchMap((val: ExportVocabularyJobMeta) => {
        console.log('switching map')
        this.fileStatusPollingSub.next(val)
        if (val.status === 'finished' || val.status === 'error') {
          return of(val)
        } else {
          // return of(val)
          return throwError(() => {
            return new Error('Download not ready')
          })
        }
      }),
      retry({
        delay: (err) => {
          if (this.abortexportJobPolling) {
            console.log('case 1')
            return EMPTY
          }
          if (!err.response && err.message !== 'Download not ready') {
            console.log(err)
            return EMPTY
          }
          // dont retry for certain error codes, 500 etc.
          if (this.httpService.excludedStatusCodes.find(e => e === err?.response?.status)) {
            console.log('case 3')
            return EMPTY
          }
          // const timeDiff = Math.max(0, pollIntervalMS - (Date.now() - lastPollTime))
          // lastPollTime = Date.now()
          // pollIntervalMS = Math.max(60, pollIntervalMS + 1000)
          return timer(3000)
        }
      }),
      take(1)
    ).subscribe({
      complete: () => {
        console.log('polling complete!')
        sub.unsubscribe()
        this.fileStatusPollingSub.complete()
        this.isPollingFileStatus = false
        this.abortexportJobPolling = false
      }
    })
    return this.fileStatusPollingSub
  } */

  /*   public downloadAudio (audioData: AudioData): Promise<boolean> {
    // console.log('downloadAudio')
    return new Promise<boolean>((resolve, reject) => {
      this.httpService.fetchBlob(`${API_VOCABULARY_GET_AUDIO}/${audioData.audio_id}`).then((audioBlob: Blob) => {
        audioData.audio_blob = audioBlob
        // console.log('audio fetched')
        this.databaseService.putAudio(audioData).then(() => {
          // console.log('putAudio resolved!')
          resolve(true)
        }).catch(err => {
          // console.log('putAudio errored!')
          console.log(err)
          reject(err)
        })
      })
    })
  } */

  /*   private makeAudioBlobFromString (audioMetaData: AudioMetaData): Promise<AudioData> {
    return new Promise<AudioData>((resolve, reject) => {
      if (!audioMetaData.audio) throw new Error('makeAudioBlobFromString:: \'audio\' field of AudioMetaData missing')
      audioMetaData.audio = 'data:audio/mpeg;base64,'.concat(audioMetaData.audio)
      fetch(audioMetaData.audio).then(response => {
        response.blob().then((audioAsBlob: Blob) => {
          const blobAudioData: AudioData = {
            audio_id: audioMetaData.id,
            audio_blob: audioAsBlob,
            filename: audioMetaData.filename,
            vocab_id: audioMetaData.vocab_id
          }
          resolve(blobAudioData)
        }).catch(err => {
          reject(err)
        })
      }).catch(err => {
        reject(err)
      })
    })
  } */

  /*   public downloadAudioBatch (audioDatas: Array<AudioMetaData>): Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      const ids: Array<number> = audioDatas.map(audioData => audioData.id)
      this.httpService.postWithRetry<{ids: number[]}, AudioMetaData[]>(API_VOCABULARY_GET_AUDIOS, { ids }).then((audioFiles: AudioMetaData[]) => {
        audioFiles.forEach((audioFile: AudioMetaData) => {
          this.makeAudioBlobFromString(audioFile).then((audioData: AudioData) => {
            console.log('putting audio')
            console.log(audioData)
            this.databaseService.putAudio(audioData).then(() => {
              resolve(true)
            }).catch(err => {
              reject(err)
            })
          })
        })
      }).catch(err => {
        console.log(err)
        reject(err)
      })
    })
  } */

  /*   private handleVocabularySyncFailedNotif (): void {
    console.log('handled')
  } */

  /*   public syncVocabulary (): Promise<boolean> {
    const { offlineState } = storeToRefs(this.globalStore)
    console.log('syncing vocabulary!!')
    const vocabSyncStatus = offlineState.value.offlineServices.vocabulary.status
    if (vocabSyncStatus === 'syncing') {
      console.log('already syncing!')
      return Promise.resolve(true)
    } else if (vocabSyncStatus === 'error') {
      console.log('syncing error')
      return Promise.reject('sync error')
    }
    this.audioFilesPending = []
    return new Promise<boolean>((resolve, reject) => {
      this.settingsService.applyOfflineSettings({ offlineServices: { vocabulary: { status: 'preparing' } } }).then(() => {
        const exportJobSub = this.exportVocabularyJob().subscribe({
          next: (vocabJobMeta: ExportVocabularyJobMeta) => {
            this.exportVocabJobMeta = vocabJobMeta
            console.log('vocabJobMeta:')
            console.log(vocabJobMeta)
            console.log(vocabJobMeta.status)
            if (vocabJobMeta.status === 'error') {
              this.settingsService.applyOfflineSettings({ offlineServices: { vocabulary: { status: 'error' } } }).then(() => {
                console.log('export job error ocurred')
                Notify.create({
                  message: i18n.global.t('OfflineService.notifications.syncing.failed'),
                  type: 'negative',
                  timeout: 0,
                  actions: [
                    {
                      label: 'Dismiss',
                      color: 'white',
                      handler: this.handleVocabularySyncFailedNotif
                    }
                  ]
                })
                exportJobSub.unsubscribe()
                reject()
              })
            } else if (vocabJobMeta.status === 'finished') {
              this.doSyncVocab().then(() => resolve(true)).catch((err) => { console.log(err) })
            }
          },
          complete: () => {
            exportJobSub.unsubscribe()
          },
          error: (err) => {
            this.exportVocabJobMeta = null
            console.log(err)
            reject(err)
          }
        })
      }).catch(err => {
        console.log(err)
        reject(err)
      })
    })
  } */

  /*   public doSyncVocab (): Promise<boolean> {
    console.log('doSyncVocab')
    if (!this.exportVocabJobMeta) {
      throw new Error('ExportVocabularyJobMeta file not found')
    }
    return new Promise<boolean>((resolve, reject) => {
      const { offlineState } = storeToRefs(this.globalStore)
      let previousVocabState: OfflineServiceState = {
        enabled: offlineState.value.offlineServices.vocabulary.enabled,
        status: offlineState.value.offlineServices.vocabulary.status,
        last_synced: offlineState.value.offlineServices.vocabulary.last_synced
      }
      this.settingsService.applyOfflineSettings({ offlineServices: { vocabulary: { status: 'syncing' } } }).then(() => {
        let currentVocabState: OfflineServiceState = {
          enabled: offlineState.value.offlineServices.vocabulary.enabled,
          status: offlineState.value.offlineServices.vocabulary.status,
          last_synced: offlineState.value.offlineServices.vocabulary.last_synced
        }
        this.vocabularyServiceCaster.next({ previous: previousVocabState, current: currentVocabState })
        previousVocabState = {
          enabled: currentVocabState.enabled,
          status: currentVocabState.status,
          last_synced: currentVocabState.last_synced
        }
        this.syncDownstream().then(() => {
          this.syncUpstream().then(() => {
            if (!this.exportVocabJobMeta) {
              throw new Error('ExportVocabularyJobMeta file not found')
            }
            const lastSyncDate = this.exportVocabJobMeta.date_to
            console.log(`saving sync date: ${lastSyncDate}`)
            this.settingsService.applyOfflineSettings({ offlineServices: { vocabulary: { status: 'ready', last_synced: lastSyncDate } } }).then(() => {
              currentVocabState = {
                enabled: offlineState.value.offlineServices.vocabulary.enabled,
                status: offlineState.value.offlineServices.vocabulary.status,
                last_synced: offlineState.value.offlineServices.vocabulary.last_synced
              }
              this.vocabularyServiceCaster.next({ previous: previousVocabState, current: currentVocabState })
              resolve(true)
            })
          })
        })
      }).catch(err => {
        console.log(err)
        reject(err)
      })
    })
  } */

  /*   private syncDownstream (): Promise<boolean> {
    console.log('syncDownstream')
    return new Promise((resolve, reject) => {
      if (this.exportVocabJobMeta) {
        this.syncDownstreamVocabulary().then(() => {
          this.syncDownstreamAudio().then(() => {
            this.syncDownstreamLiebiaos().then(() => {
              this.syncDownstreamTags().then(() => {
                this.downloadPostagsIfNeeded().then(() => {
                  console.log('syncDownstream complete!')
                  resolve(true)
                })
              })
            })
          })
        })
      } else {
        reject('Export vocab stats not available')
      }
    })
  } */

  /*   // this needs to loop over all objects (some local vocabs might be created while synching is being done)
  private syncUpstream (): Promise<boolean> {
    return Promise.resolve(true)
    // this.exportVocabJobMeta?.date_to
  } */

  /*   private downloadPostagsIfNeeded (): Promise<boolean> {
    return new Promise((resolve, reject) => {
      const clientID = this.storageService.getValue(STORAGE_KEYS.CLEINT_ID)
      if (!clientID) throw new Error('deviceID missing, cannot poll export job')
      this.databaseService.getPostagCount().then((result: number) => {
        if (result <= 0) {
          const syncRequest: DownstreamSyncRequest = {
            client_id: clientID,
            postags: true
          }
          this.httpService.postWithRetry<DownstreamSyncRequest, Array<PosTagIndexed>>(API_SYNC_VOCABULARY, syncRequest).then((postags: Array<PosTagIndexed>) => {
            postags.forEach((postag: PosTagIndexed) => {
              this.databaseService.putPostag(postag).catch(err => {
                reject(err)
              })
            })
            resolve(true)
          })
        } else {
          resolve(true)
        }
      }).catch(err => {
        console.log(err)
        reject(err)
      })
    })
  } */

  /*   private syncDownstreamLiebiaos (): Promise<boolean> {
    return new Promise((resolve, reject) => {
      if (!this.exportVocabJobMeta || !this.exportVocabJobMeta.liebiaos.chunks) return Promise.reject('No liebiao chunks')
      const clientID = this.storageService.getValue(STORAGE_KEYS.CLEINT_ID)
      if (!clientID) throw new Error('deviceID missing, cannot poll export job')
      const syncRequest: DownstreamSyncRequest = {
        client_id: clientID,
        liebiao_chunk: 0
      }
      const liebiaodownSub = range(0, this.exportVocabJobMeta.liebiaos.chunks).pipe(
        concatMap((chunkIndex: number) => {
          syncRequest.liebiao_chunk = chunkIndex
          return from(this.httpService.postWithRetry<DownstreamSyncRequest, Array<LiebiaoIndexed>>(API_SYNC_VOCABULARY, syncRequest))
        })
      ).subscribe({
        next: (liebiaos: Array<LiebiaoIndexed>) => {
          if (process.env.DEBUGGING) {
            if (downstreamLiebiaosValidator) {
              if (!downstreamLiebiaosValidator(liebiaos)) {
                throw new ValidationFailed(downstreamLiebiaosValidator.errors)
              } else {
                console.log('validation fine!')
              }
            } else {
              throw new Error('downstreamLiebiaosValidator missing!')
            }
          }
          liebiaos.forEach((liebiao: LiebiaoIndexed) => {
            this.databaseService.putLiebiao(liebiao).catch(err => {
              reject(err)
            })
          })
        },
        complete: () => {
          console.log('syncDownstreamLiebiaos completed')
          resolve(true)
          liebiaodownSub.unsubscribe()
        },
        error: (err) => {
          console.log('syncDownstreamLiebiaos error')
          console.log(err)
          reject(false)
          liebiaodownSub.unsubscribe()
        }
      })
    })
  } */

  /*   private syncDownstreamTags (): Promise<boolean> {
    return new Promise((resolve, reject) => {
      if (!this.exportVocabJobMeta || !this.exportVocabJobMeta.tags.chunks) return Promise.reject('No liebiao chunks')
      const clientID = this.storageService.getValue(STORAGE_KEYS.CLEINT_ID)
      if (!clientID) throw new Error('deviceID missing, cannot poll export job')
      const syncRequest: DownstreamSyncRequest = {
        client_id: clientID,
        tag_chunk: 0
      }
      const tagdownSub = range(0, this.exportVocabJobMeta.tags.chunks).pipe(
        concatMap((chunkIndex: number) => {
          syncRequest.tag_chunk = chunkIndex
          return from(this.httpService.postWithRetry<DownstreamSyncRequest, Array<TagIndexed>>(API_SYNC_VOCABULARY, syncRequest))
        })
      ).subscribe({
        next: (tags: Array<TagIndexed>) => {
          if (process.env.DEBUGGING) {
            if (downstreamTagsValidator) {
              if (!downstreamTagsValidator(tags)) {
                throw new ValidationFailed(downstreamTagsValidator.errors)
              } else {
                console.log('validation fine!')
              }
            } else {
              throw new Error('downstreamTagsValidator missing!')
            }
          }
          tags.forEach((tag: TagIndexed) => {
            this.databaseService.putTag(tag).catch(err => {
              reject(err)
            })
          })
        },
        complete: () => {
          console.log('syncDownstreamTags completed')
          resolve(true)
          tagdownSub.unsubscribe()
        },
        error: (err) => {
          console.log('syncDownstreamTags error')
          console.log(err)
          reject(false)
          tagdownSub.unsubscribe()
        }
      })
    })
  } */

  /*   private syncDownstreamAudio (): Promise<boolean> {
    console.log('syncDownstreamAudio')
    console.log('audioFilesPending:')
    console.log(this.audioFilesPending)
    if (this.audioFilesPending.length <= 0) return Promise.resolve(true)
    const audioFilesPending: Array<Array<AudioMetaData>> = chunk(this.audioFilesPending, AUDIO_FILE_CHUNK_SIZE)
    this.audioFilesPending = []
    return new Promise<boolean>((resolve, reject) => {
      const syncDownstreamAudioSub = from(audioFilesPending).pipe(
        concatMap((audioData: AudioMetaData[]) => {
          // console.log('concattingMap!')
          return from(minDelay(this.downloadAudioBatch(audioData), 900)) // TODO need a better solution
        })
      ).subscribe({
        complete: () => {
          resolve(true)
          syncDownstreamAudioSub?.unsubscribe()
        },
        error: (err) => {
          reject(err)
          syncDownstreamAudioSub?.unsubscribe()
        }
      })
    })
  } */

  /*   private syncDownstreamVocabulary (): Promise<boolean> {
    console.log('syncDownstreamVocabulary')
    return new Promise<boolean>((resolve, reject) => {
      if (!this.exportVocabJobMeta || !this.exportVocabJobMeta.vocabulary.chunks) return Promise.reject('No vocab chunks')
      const clientID = this.storageService.getValue(STORAGE_KEYS.CLEINT_ID)
      if (!clientID) throw new Error('deviceID missing, cannot poll export job')
      const syncRequest: DownstreamSyncRequest = {
        vocabulary_chunk: 0,
        client_id: clientID
      }
      const vocabdownSub = range(0, this.exportVocabJobMeta.vocabulary.chunks).pipe(
        concatMap((chunkIndex: number) => {
          syncRequest.vocabulary_chunk = chunkIndex
          return from(this.httpService.postWithRetry<DownstreamSyncRequest, Array<VocabularyIndexed>>(API_SYNC_VOCABULARY, syncRequest))
        })
      ).subscribe({
        next: (vocabs: Array<VocabularyIndexed>) => {
          if (process.env.DEBUGGING) {
            if (downstreamVocabsValidator) {
              if (!downstreamVocabsValidator(vocabs)) {
                throw new ValidationFailed(downstreamVocabsValidator.errors)
              } else {
                console.log('validation fine!')
              }
            } else {
              throw new Error('downstreamVocabsValidator missing!')
            }
          }
          // console.log(vocabs)
          vocabs.forEach((vocab: VocabularyIndexed) => {
            if (vocab.audio_file?.vocab_id) {
              // console.log('adding audio id')
              this.audioFilesPending.push({
                id: vocab.audio_file.vocab_id,
                filename: vocab.audio_file.file_name,
                vocab_id: vocab.vocab_id
              })
            }
            console.log('put vocabulary:')
            console.log(vocab)
            this.databaseService.putVocabulary(vocab).catch(err => {
              console.log(err)
              reject(err)
            })
          })
        },
        complete: () => {
          console.log('syncDownstreamVocabulary completed')
          resolve(true)
          vocabdownSub.unsubscribe()
        },
        error: (err) => {
          console.log('syncDownstreamVocabulary error')
          console.log(err)
          reject(false)
          vocabdownSub.unsubscribe()
        }
      })
    })
  } */

  /*
  private async setStartSyncTime (): Promise<boolean> {
    return this.settingsService.applyOfflineSettings({ startSyncTime: Date.now().toString() })
  }
  */

  /*   public enableVocabularyService (): Promise<boolean> {
    console.log('enableVocabularyService')
    return new Promise<boolean>((resolve, reject) => {
      this.settingsService.applyOfflineSettings({ offlineServices: { vocabulary: { enabled: true, status: 'activating' } } }).then(() => {
        this.syncVocabulary().then(() => {
          Notify.create({
            timeout: TOAST_TIMEOUT,
            message: i18n.global.t('OfflineService.notifications.syncing.success'),
            type: 'positive'
          })
          resolve(true)
        }).catch(err => {
          reject(err)
        })
      })
    })
  } */

  /*   public disableVocabularyService (): Promise<boolean> {
    return new Promise<boolean>((resolve) => {
      this.settingsService.applyOfflineSettings({ offlineServices: { vocabulary: { enabled: false, status: 'deactivating' } } }).then(() => {
        this.databaseService.clearVocabDB()
        this.settingsService.applyOfflineSettings({ offlineServices: { vocabulary: { enabled: false, status: 'none' } } }).then(() => {
          resolve(true)
        })
      })
    })
  } */

  /*   public hasLocalUnsyncedVocab (): Promise<boolean> {
    return Promise.resolve(false)
    // return this.databaseService.hasLocalUnsyncedVocab()
  } */

/*   public cacheKuromojiFiles () {
    if (caches) {
      if (!process.env.MKCACHE) {
        console.error('process.env.MKCACHE not defined')
        return
      }
      caches.open(process.env.MKCACHE).then((mkCache) => {
        const paths = [
        `${this.kuromojiDatFilesPath}/base.dat.gz`,
        `${this.kuromojiDatFilesPath}/cc.dat.gz`,
        `${this.kuromojiDatFilesPath}/check.dat.gz`,
        `${this.kuromojiDatFilesPath}/tid.dat.gz`,
        `${this.kuromojiDatFilesPath}/tid_map.dat.gz`,
        `${this.kuromojiDatFilesPath}/tid_pos.dat.gz`,
        `${this.kuromojiDatFilesPath}/unk.dat.gz`,
        `${this.kuromojiDatFilesPath}/unk_char.dat.gz`,
        `${this.kuromojiDatFilesPath}/unk_compat.dat.gz`,
        `${this.kuromojiDatFilesPath}/unk_invoke.dat.gz`,
        `${this.kuromojiDatFilesPath}/unk_map.dat.gz`,
        `${this.kuromojiDatFilesPath}/unk_pos.dat.gz`
        ]
        mkCache.addAll(paths).then(() => {
          console.log('added to cache!')
        }).catch((err) => {
          console.error('Could not download kuromoji files to MKCACHE')
          console.error(err)
        })
      }).catch((err) => {
        console.error('Could not open MKCACHE')
        console.error(err)
      })
    } else {
      console.log('caches not available')
    }
  } */
}
