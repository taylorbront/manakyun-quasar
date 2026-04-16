import Dexie, { type EntityTable } from 'dexie'
import { JPToken, VocabularySuggestion, VocabularySuggestionsResponse, VocabularySuggestionsRequest, OfflineDataTableName, KanjiSearchTermRecord, ReadingSearchTermRecord, DictionaryDBRecordType, KanjiToSuggestionRecord, ReadingToSuggestionRecord, VocabSuggestionRecord, CompactEntryRecord } from '@/types'
import { range, concatMap, from } from 'rxjs'
import { httpService } from '@/boot/init'
import { ROUTES } from '@/router/routes'
import { getCJKComposition } from '@/helpers/helpers'
import map from 'lodash/map'
import { storeToRefs } from 'pinia'
import { useGlobalStore } from '@/stores/global-store'

type DataRecordMeta = {
  max_count: number
  current_count: number
  max_id: number
  current_id: number
}

type DataTableRecordCounts = {
  [K in OfflineDataTableName]: {max_count: number, max_id: number}
}

export class DictionaryDB extends Dexie {
  kanjiSearchTerms!: EntityTable<KanjiSearchTermRecord>
  kanjisToSuggestions!: EntityTable<KanjiToSuggestionRecord>
  readingSearchTerms!: EntityTable<ReadingSearchTermRecord>
  readingsToSuggestions!: EntityTable<ReadingToSuggestionRecord>
  vocabularySuggestions!: EntityTable<VocabSuggestionRecord>
  compactEntries!: EntityTable<CompactEntryRecord>
  private dbVersion = 1
  public latestDictionaryVersion = 0
  private httpService = httpService
  private tableMetaDataIsLoaded = false
  private globalStore: ReturnType<typeof useGlobalStore>

  public downloadableTableMeta: {[K in OfflineDataTableName]: DataRecordMeta} = {
    kanjiSearchTerms: { max_count: 0, current_count: 0, max_id: 0, current_id: 0 },
    kanjisToSuggestions: { max_count: 0, current_count: 0, max_id: 0, current_id: 0 },
    readingSearchTerms: { max_count: 0, current_count: 0, max_id: 0, current_id: 0 },
    readingsToSuggestions: { max_count: 0, current_count: 0, max_id: 0, current_id: 0 },
    vocabularySuggestions: { max_count: 0, current_count: 0, max_id: 0, current_id: 0 },
    compactEntries: { max_count: 0, current_count: 0, max_id: 0, current_id: 0 }
  }

  constructor () {
    super('DictionaryDB')
    // this.globalStore = useGlobalStore()
    this.version(this.dbVersion).stores({
      kanjiSearchTerms: '&kanji_uid, binary_reduced',
      kanjisToSuggestions: '&ks_id, kanji_uid',
      readingSearchTerms: '&reading_uid, binary_reduced',
      readingsToSuggestions: '&rs_id, reading_uid',
      vocabularySuggestions: '&sense_uid',
      compactEntries: '&entry_uid'
    })
    this.open().catch((err) => {
      console.log('Dexie open DictionaryDB Error:')
      console.error(err)
    })
    this.globalStore = useGlobalStore()
  }

  public loadTableMetaData (): Promise<boolean> {
    console.log('loadTableMetaData')
    if (this.tableMetaDataIsLoaded) return Promise.resolve(true)
    return new Promise<boolean>((resolve, reject) => {
      this.getLatestDictionaryVersion().then(() => {
        this.loadTableServerMeta().then(() => {
          this.loadTableLocalMeta().then(() => {
            this.tableMetaDataIsLoaded = true
            resolve(true)
          }).catch(err => reject(err))
        }).catch(err => reject(err))
      }).catch(err => reject(err))
    })
  }

  // call this from the offline settings page
  public getLatestDictionaryVersion (): Promise<number> {
    console.log('getLatestDictionaryVersion')
    if (this.latestDictionaryVersion > 0) return Promise.resolve(this.latestDictionaryVersion)
    return new Promise<number>((resolve, reject) => {
      this.httpService.postWithRetry<undefined, {version: number}>(ROUTES.API_OFFLINE_DICTIONARY_VERSION).then((response) => {
        this.latestDictionaryVersion = response.version
        resolve(this.latestDictionaryVersion)
      }).catch(err => reject(err))
    })
  }

  private loadTableServerMeta (): Promise<boolean> {
    console.log('loadTableServerMeta')
    if (this.downloadableTableMeta.kanjiSearchTerms.max_count > 0) return Promise.resolve(true)
    return new Promise<boolean>((resolve, reject) => {
      this.getLatestDictionaryVersion().then((latestVersion) => {
        this.httpService.postWithRetry<{dictionary_version: number}, DataTableRecordCounts>(ROUTES.API_OFFLINE_DICTIONARY_RECORD_COUNTS, { dictionary_version: latestVersion }).then((response) => {
          let tableName: keyof DataTableRecordCounts
          for (tableName in response) {
            tableName = tableName as OfflineDataTableName
            this.downloadableTableMeta[tableName].max_count = response[tableName].max_count
            this.downloadableTableMeta[tableName].max_id = response[tableName].max_id
          }
          resolve(true)
        }).catch(err => reject(err))
      }).catch(err => reject(err))
    })
  }

  // IMPORTANT this function must be called after loadTableServerMeta
  private loadTableLocalMeta (): Promise<boolean> {
    const { offlineState } = storeToRefs(this.globalStore)
    console.log('loadTableLocalMeta')
    return new Promise<boolean>((resolve, reject) => {
      // kanjiSearchTerms
      const kanjiSearchTermsScan = new Promise<boolean>((_resolve, _reject) => {
        this.kanjiSearchTerms.count((count) => {
          this.downloadableTableMeta.kanjiSearchTerms.current_count = count
          this.kanjiSearchTerms.orderBy('kanji_uid').last((lastKanjiID) => {
            this.downloadableTableMeta.kanjiSearchTerms.current_id = lastKanjiID !== undefined ? lastKanjiID.kanji_uid : 0
            offlineState.value.data_tables.kanjiSearchTerms.download_progress = this.downloadableTableMeta.kanjiSearchTerms.current_count / this.downloadableTableMeta.kanjiSearchTerms.max_count
            resolve(true)
          }).catch(err => _reject(err))
        }).catch(err => _reject(err))
      })
      // kanjiToSuggestions
      const kanjisToSuggestionsScan = new Promise<boolean>((_resolve, _reject) => {
        this.kanjisToSuggestions.count((count) => {
          this.downloadableTableMeta.kanjisToSuggestions.current_count = count
          this.kanjisToSuggestions.orderBy('ks_id').last((lastID) => {
            this.downloadableTableMeta.kanjisToSuggestions.current_id = lastID !== undefined ? lastID.ks_id : 0
            offlineState.value.data_tables.kanjisToSuggestions.download_progress = this.downloadableTableMeta.kanjisToSuggestions.current_count / this.downloadableTableMeta.kanjisToSuggestions.max_count
            resolve(true)
          }).catch(err => _reject(err))
        }).catch(err => _reject(err))
      })
      // readingSearchTerms
      const readingSearchTermsScan = new Promise<boolean>((_resolve, _reject) => {
        this.readingSearchTerms.count((count) => {
          this.downloadableTableMeta.readingSearchTerms.current_count = count
          this.readingSearchTerms.orderBy('reading_uid').last((readingSearchTermRecord) => {
            this.downloadableTableMeta.readingSearchTerms.current_id = readingSearchTermRecord !== undefined ? readingSearchTermRecord.reading_uid : 0
            offlineState.value.data_tables.readingSearchTerms.download_progress = this.downloadableTableMeta.readingSearchTerms.current_count / this.downloadableTableMeta.readingSearchTerms.max_count
            resolve(true)
          }).catch(err => _reject(err))
        }).catch(err => _reject(err))
      })
      // readingsToSuggestions
      const readingsToSuggestionsScan = new Promise<boolean>((_resolve, _reject) => {
        this.readingsToSuggestions.count((count) => {
          this.downloadableTableMeta.readingsToSuggestions.current_count = count
          this.readingsToSuggestions.orderBy('rs_id').last((lastReadingSuggestionRecod) => {
            this.downloadableTableMeta.readingsToSuggestions.current_id = lastReadingSuggestionRecod !== undefined ? lastReadingSuggestionRecod.rs_id : 0
            offlineState.value.data_tables.readingsToSuggestions.download_progress = this.downloadableTableMeta.readingsToSuggestions.current_count / this.downloadableTableMeta.readingsToSuggestions.max_count
            resolve(true)
          }).catch(err => _reject(err))
        }).catch(err => _reject(err))
      })
      // vocabularySuggestions
      const vocabularySuggestionsScan = new Promise<boolean>((_resolve, _reject) => {
        this.vocabularySuggestions.count((count) => {
          this.downloadableTableMeta.vocabularySuggestions.current_count = count
          this.vocabularySuggestions.orderBy('sense_uid').last((lastVocabSuggestionRecod) => {
            this.downloadableTableMeta.vocabularySuggestions.current_id = lastVocabSuggestionRecod !== undefined ? lastVocabSuggestionRecod.sense_uid : 0
            offlineState.value.data_tables.vocabularySuggestions.download_progress = this.downloadableTableMeta.vocabularySuggestions.current_count / this.downloadableTableMeta.vocabularySuggestions.max_count
            resolve(true)
          }).catch(err => _reject(err))
        }).catch(err => _reject(err))
      })
      // vocabularySuggestions
      const compactEntries = new Promise<boolean>((_resolve, _reject) => {
        this.compactEntries.count((count) => {
          this.downloadableTableMeta.compactEntries.current_count = count
          this.compactEntries.orderBy('entry_uid').last((lastCompactEntry) => {
            this.downloadableTableMeta.compactEntries.current_id = lastCompactEntry !== undefined ? lastCompactEntry.entry_uid : 0
            offlineState.value.data_tables.compactEntries.download_progress = this.downloadableTableMeta.compactEntries.current_count / this.downloadableTableMeta.compactEntries.max_count
            resolve(true)
          }).catch(err => _reject(err))
        }).catch(err => _reject(err))
      })

      Promise.all([kanjiSearchTermsScan, kanjisToSuggestionsScan, readingSearchTermsScan, readingsToSuggestionsScan, vocabularySuggestionsScan, compactEntries]).then(() => {
        resolve(true)
      }).catch(err => reject(err))
    })
  }

  public clearTable (tableName: OfflineDataTableName): Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      switch (tableName) {
        case 'kanjiSearchTerms':
          this.kanjiSearchTerms.clear().then(() => {
            this.downloadableTableMeta[tableName].current_count = 0
            this.downloadableTableMeta[tableName].current_id = 0
            resolve(true)
          }).catch(err => reject(err))
          break
        case 'kanjisToSuggestions':
          this.kanjisToSuggestions.clear().then(() => {
            this.downloadableTableMeta[tableName].current_count = 0
            this.downloadableTableMeta[tableName].current_id = 0
            resolve(true)
          }).catch(err => reject(err))
          break
        case 'readingSearchTerms':
          this.readingSearchTerms.clear().then(() => {
            this.downloadableTableMeta[tableName].current_count = 0
            this.downloadableTableMeta[tableName].current_id = 0
            resolve(true)
          }).catch(err => reject(err))
          break
        case 'readingsToSuggestions':
          this.readingsToSuggestions.clear().then(() => {
            this.downloadableTableMeta[tableName].current_count = 0
            this.downloadableTableMeta[tableName].current_id = 0
            resolve(true)
          }).catch(err => reject(err))
          break
        case 'vocabularySuggestions':
          this.vocabularySuggestions.clear().then(() => {
            this.downloadableTableMeta[tableName].current_count = 0
            this.downloadableTableMeta[tableName].current_id = 0
            resolve(true)
          }).catch(err => reject(err))
          break
        case 'compactEntries':
          this.compactEntries.clear().then(() => {
            this.downloadableTableMeta[tableName].current_count = 0
            this.downloadableTableMeta[tableName].current_id = 0
            resolve(true)
          }).catch(err => reject(err))
          break
        default:
          reject('DictionaryDB::clearTable() - Table does not exist')
          break
      }
    })
  }

  // returns last inserted id
  public putBulkData (tableName: OfflineDataTableName, bulkData: Array<Array<DictionaryDBRecordType>>): Promise<number> {
    return new Promise<number>((resolve, reject) => {
      switch (tableName) {
        case 'kanjiSearchTerms': {
          const kanjiSearchTerms: Array<Array<KanjiSearchTermRecord>> = bulkData as Array<Array<KanjiSearchTermRecord>>
          if (!kanjiSearchTerms) return reject(new Error('Trying to insert wrong data type into kanjiSearchTerms table'))
          range(0, kanjiSearchTerms.length).pipe(
            concatMap((chunkIndex) => {
              return from(this.kanjiSearchTerms.bulkPut(kanjiSearchTerms[chunkIndex]).then(() => {
                this.downloadableTableMeta[tableName].current_count += kanjiSearchTerms[chunkIndex].length
                const lastInsert = kanjiSearchTerms[chunkIndex].at(-1)
                if (!lastInsert) return reject(new Error('Unable to to find current_id for kanjiSearchTerms'))
                this.downloadableTableMeta[tableName].current_id = lastInsert.kanji_uid
              }))
            })
          ).subscribe({
            complete: () => resolve(this.downloadableTableMeta[tableName].current_id),
            error: (err) => reject(err)
          })
        }
          break
        case 'kanjisToSuggestions': {
          const kanjiToSuggestions: Array<Array<KanjiToSuggestionRecord>> = bulkData as Array<Array<KanjiToSuggestionRecord>>
          if (!kanjiToSuggestions) return reject(new Error('Trying to insert wrong data type into kanjisToSuggestions table'))
          range(0, kanjiToSuggestions.length).pipe(
            concatMap((chunkIndex) => {
              return from(this.kanjisToSuggestions.bulkPut(kanjiToSuggestions[chunkIndex]).then(() => {
                this.downloadableTableMeta[tableName].current_count += kanjiToSuggestions[chunkIndex].length
                const lastInsert = kanjiToSuggestions[chunkIndex].at(-1)
                if (!lastInsert) return reject(new Error('Unable to to find current_id for kanjisToSuggestions'))
                this.downloadableTableMeta[tableName].current_id = lastInsert.ks_id
              }))
            })
          ).subscribe({
            complete: () => resolve(this.downloadableTableMeta[tableName].current_id),
            error: (err) => reject(err)
          })
        }
          break
        case 'readingSearchTerms': {
          const readingSearchTerms: Array<Array<ReadingSearchTermRecord>> = bulkData as Array<Array<ReadingSearchTermRecord>>
          if (!readingSearchTerms) return reject(new Error('Trying to insert wrong data type into readingSearchTerms table'))
          range(0, readingSearchTerms.length).pipe(
            concatMap((chunkIndex) => {
              return from(this.readingSearchTerms.bulkPut(readingSearchTerms[chunkIndex]).then(() => {
                this.downloadableTableMeta[tableName].current_count += readingSearchTerms[chunkIndex].length
                const lastInsert = readingSearchTerms[chunkIndex].at(-1)
                if (!lastInsert) return reject(new Error('Unable to to find current_id for readingSearchTerms'))
                this.downloadableTableMeta[tableName].current_id = lastInsert.reading_uid
              }))
            })
          ).subscribe({
            complete: () => resolve(this.downloadableTableMeta[tableName].current_id),
            error: (err) => reject(err)
          })
        }
          break
        case 'readingsToSuggestions': {
          const readingsToSuggestions: Array<Array<ReadingToSuggestionRecord>> = bulkData as Array<Array<ReadingToSuggestionRecord>>
          if (!readingsToSuggestions) return reject(new Error('Trying to insert wrong data type into readingsToSuggestions table'))
          range(0, readingsToSuggestions.length).pipe(
            concatMap((chunkIndex) => {
              return from(this.readingsToSuggestions.bulkPut(readingsToSuggestions[chunkIndex]).then(() => {
                this.downloadableTableMeta[tableName].current_count += readingsToSuggestions[chunkIndex].length
                const lastInsert = readingsToSuggestions[chunkIndex].at(-1)
                if (!lastInsert) return reject(new Error('Unable to to find current_id for readingsToSuggestions'))
                this.downloadableTableMeta[tableName].current_id = lastInsert.rs_id
              }))
            })
          ).subscribe({
            complete: () => resolve(this.downloadableTableMeta[tableName].current_id),
            error: (err) => reject(err)
          })
        }
          break
        case 'vocabularySuggestions': {
          const vocabSuggestions: Array<Array<VocabSuggestionRecord>> = bulkData as Array<Array<VocabSuggestionRecord>>
          if (!vocabSuggestions) return reject(new Error('Trying to insert wrong data type into vocabularySuggestions table'))
          range(0, vocabSuggestions.length).pipe(
            concatMap((chunkIndex) => {
              return from(this.vocabularySuggestions.bulkPut(vocabSuggestions[chunkIndex]).then(() => {
                this.downloadableTableMeta[tableName].current_count += vocabSuggestions[chunkIndex].length
                const lastInsert = vocabSuggestions[chunkIndex].at(-1)
                if (!lastInsert) return reject(new Error('Unable to to find current_id for vocabularySuggestions'))
                this.downloadableTableMeta[tableName].current_id = lastInsert.sense_uid
              }))
            })
          ).subscribe({
            complete: () => resolve(this.downloadableTableMeta[tableName].current_id),
            error: (err) => reject(err)
          })
        }
          break
        case 'compactEntries': {
          const compactEntries: Array<Array<CompactEntryRecord>> = bulkData as Array<Array<CompactEntryRecord>>
          if (!compactEntries) return reject(new Error('Trying to insert wrong data type into compactEntries table'))
          range(0, compactEntries.length).pipe(
            concatMap((chunkIndex) => {
              return from(this.compactEntries.bulkPut(compactEntries[chunkIndex]).then(() => {
                this.downloadableTableMeta[tableName].current_count += compactEntries[chunkIndex].length
                const lastInsert = compactEntries[chunkIndex].at(-1)
                if (!lastInsert) return reject(new Error('Unable to to find current_id for compactEntries'))
                this.downloadableTableMeta[tableName].current_id = lastInsert.entry_uid
              }))
            })
          ).subscribe({
            complete: () => resolve(this.downloadableTableMeta[tableName].current_id),
            error: (err) => reject(err)
          })
        }
      }
    })
  }

  /*
  export type DictionarySearchMode = 'exact' | 'starts_with' | 'ends_with' | 'like'
  export type VocabularySuggestionsRequest = {
    query_params: {page: number, page_size: number, search_mode: DictionarySearchMode}
    jpText: string
    furiganaType: FuriganaType
  }
    export type VocabularySuggestionsResponse = {
      total: number
      suggestions: Array<VocabularySuggestion>
    }
      export type VocabularySuggestion = {
        head: string
        glosses: Array<DictionaryGloss>
        postags?: Array<PosTag>
        furiganas?: Array<Array<JPToken>>
      }
  */
  public getVocabularySuggestions (vocabSugReq: VocabularySuggestionsRequest): Promise<VocabularySuggestionsResponse> {
    return new Promise<VocabularySuggestionsResponse>((resolve, reject) => {
      const cjkComp = getCJKComposition(vocabSugReq.jpText)
      const vocabSuggestions: Array<VocabularySuggestion> = []
      let resultCount = 0
      switch (cjkComp) {
        case 'mixed':
        case 'kanji':
          this.kanjiSearchTerms.where('binary_reduced').startsWith(vocabSugReq.jpText).limit(vocabSugReq.query_params.page_size).toArray().then((kanjiSearchTermRecords) => {
            kanjiSearchTermRecords.forEach((kanjiSearchTermRecord) => {
              this.kanjisToSuggestions.where('kanji_uid').equals(kanjiSearchTermRecord.kanji_uid).toArray().then((kanjiToSuggestions) => {
                const senseUIDs: Array<number> = map(kanjiToSuggestions, 'sense_uid')
                this.vocabularySuggestions.where('sense_uid').anyOf(senseUIDs).each((vocabularySuggestionRecord) => {
                  resultCount++
                  const vocabSuggestion: VocabularySuggestion = JSON.parse(vocabularySuggestionRecord.suggestion) as VocabularySuggestion
                  const vocabSuggestionItem: VocabularySuggestion = {
                    head: kanjiSearchTermRecord.binary_reduced,
                    glosses: vocabSuggestion.glosses
                  }
                  if (kanjiSearchTermRecord.furiganas) vocabSuggestionItem.furiganas = JSON.parse(kanjiSearchTermRecord.furiganas) as Array<{furigana: Array<JPToken>, uc?: boolean}>
                  if (vocabSuggestion.postags) vocabSuggestionItem.postags = vocabSuggestion.postags
                  vocabSuggestions.push(vocabSuggestionItem)
                }).then(() => {
                  resolve({ total: resultCount, suggestions: vocabSuggestions })
                }).catch(err => reject(err))
              })
            })
          })
          break
        case 'kana':
          this.readingSearchTerms.where('binary_reduced').startsWith(vocabSugReq.jpText).limit(vocabSugReq.query_params.page_size).toArray().then((readingSearchTermRecords) => {
            readingSearchTermRecords.forEach((readingSearchTermRecord) => {
              this.readingsToSuggestions.where('reading_uid').equals(readingSearchTermRecord.reading_uid).toArray().then((readingToSuggestions) => {
                const senseUIDs: Array<number> = map(readingToSuggestions, 'sense_uid')
                this.vocabularySuggestions.where('sense_uid').anyOf(senseUIDs).each((vocabularySuggestionRecord) => {
                  resultCount++
                  const vocabSuggestion: VocabularySuggestion = JSON.parse(vocabularySuggestionRecord.suggestion) as VocabularySuggestion
                  const vocabSuggestionItem: VocabularySuggestion = {
                    head: readingSearchTermRecord.binary_reduced,
                    glosses: vocabSuggestion.glosses
                  }
                  if (readingSearchTermRecord.furiganas) vocabSuggestionItem.furiganas = JSON.parse(readingSearchTermRecord.furiganas) as Array<{furigana: Array<JPToken>, uc?: boolean}>
                  if (vocabSuggestion.postags) vocabSuggestionItem.postags = vocabSuggestion.postags
                  vocabSuggestions.push(vocabSuggestionItem)
                }).then(() => {
                  resolve({ total: resultCount, suggestions: vocabSuggestions })
                }).catch(err => reject(err))
              })
            })
          })
          break
        case 'notCJK':
        default:
          resolve({ total: 0, suggestions: [] })
          break
      }
    })
  }
}

const dictionaryDB = new DictionaryDB()
export default dictionaryDB
