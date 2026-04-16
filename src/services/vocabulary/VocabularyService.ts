import { HttpService } from '@/services/http/HttpService'
import { BroadcasterService, BROADCAST_CHANNELS } from '@/services/broadcaster/BroadcasterService'
import { ROUTES } from '@/router/routes'
import {
  EditVocabularyData, NewVocabularyData, TagListed, EditTagData, TagIndexed, NewTagData, TagQueryParams, TagQueryResult,
  LiebiaoListed, DataTree, NewLiebiaoData, EditLiebiaoData, LiebiaoIndexed, LiebiaoQueryParams, LiebiaoQueryResult,
  VocabularyQueryParams, VocabularyQueryResult, VocabularySuggestionsResponse, VocabularySuggestionsRequest, JPToken,
  FuriganafyResult, FuriganafyRequest, VocabularyIndexed, Nullable, CJKSentence, CJKSentenceIndexed, UpSyncResult,
  ExampleIndexed, Example, AudioFileInfo, AudioData, Vocabulary, DownSyncQeury, DownSyncQeuryResult, UpSyncRequest,
  UpstreamDeletesRequest, UpstreamDeletesResult, LiebiaoSyncItem, DeletedIndexed, DownstreamDeletesRequest, DownstreamDeletesResponse
} from '@/types'
// import Ajv /*, { JSONSchemaType } */ from 'ajv'
import { AnyValidateFunction } from 'ajv/dist/types/index'
// import { storeToRefs } from 'pinia'
import Ajv2019 from 'ajv/dist/2019'
import addFormats from 'ajv-formats'
import { ValidationFailed } from '@/exceptions'
import { useGlobalStore } from '@/stores/global-store'
import { makeSearchableText, makeSearchableTextKanjiOnly, makeSearchableTextKanaOnly } from '@/helpers/helpers'
import { schemaDictionaryGloss, schemaVocabularySuggestion, schemaDictionarySense, schemaDictionaryKanji, schemaDictionaryReading, schemaDictionaryWord, schemaVocabulary, schemaIndexedVocabulary, schemaLiebiao, schemaTag, schemaPosTag, schemaLiebiaoTree, schemaLiebiaoIndexed } from '@/schemas'
import vocabularyDB from '@/services/database/VocabularyDB'
import type { OfflineService } from '@/services/offline/OfflineService'
import { storeToRefs } from 'pinia'
import { from, repeat, filter, take, of, defer, concatMap } from 'rxjs'
import { SYNC_CHUNK_SIZE, TOAST_TIMEOUT } from '@/applicationSettings'
import { Notify } from 'quasar'
import { i18n } from '@/boot/i18n'
import cloneDeep from 'lodash/cloneDeep'
import omit from 'lodash/omit'
import map from 'lodash/map'

type LiebiaoMaxDepthRequest = {
  client_id: number
  sync_from: number
  sync_to: number
}

type LiebiaoMaxDepthResponse = {
  depth: number
}

const vocabularyRequestResultsSchema = {
  $id: 'manakyun/schemas/vocabularyRequestResults',
  type: 'object',
  properties: {
    query: {
      type: 'object',
      nullable: true,
      properties: {
        total: { type: 'integer', minimum: 0, nullable: true },
        page: { type: 'integer', minimum: 0, nullable: true },
        taken: { type: 'integer', minimum: 0, nullable: true },
        query_id: { type: 'string', nullable: true }
      }
    },
    vocabulary_data: {
      nullable: true,
      type: 'array',
      items: { $ref: 'vocabulary#/definitions/vocabulary' }
    },
    stored: {
      nullable: true,
      type: 'array',
      items: { $ref: 'indexedVocabulary#/definitions/indexedVocabulary' }
    }
  }
}

const liebiaoRequestResultsSchema = {
  $id: 'manakyun/schemas/liebiaoRequestResults',
  type: 'object',
  properties: {
    query: {
      type: 'object',
      properties: {
        total: { type: 'integer', minimum: 0, nullable: false },
        page: { type: 'integer', minimum: 0, nullable: false },
        taken: { type: 'integer', minimum: 0, nullable: false },
        query_id: { type: 'string', nullable: true }
      },
      required: ['total', 'page', 'taken']
    },
    liebiao_data: {
      type: 'array',
      items: { $ref: 'liebiao#/definitions/liebiao' }
    },
    liebiao_tree: {
      type: 'array',
      items: { $ref: 'liebiaoTree#/definitions/liebiaoTree' }
    },
    stored: {
      type: 'array',
      items: { $ref: 'indexedLiebiao#/definitions/indexedLiebiao' }
    },
    deleted: {
      type: 'array',
      items: { type: 'integer' }
    }
  },
  required: ['query']
}

const tagRequestResultsSchema = {
  $id: 'manakyun/schemas/tagRequestResults',
  type: 'object',
  properties: {
    query: {
      type: 'object',
      nullable: true,
      properties: {
        total: { type: 'integer', minimum: 0, nullable: true },
        page: { type: 'integer', minimum: 0, nullable: true },
        taken: { type: 'integer', minimum: 0, nullable: true },
        query_id: { type: 'string', nullable: true }
      }
    },
    tag_data: {
      type: 'array',
      items: { $ref: 'tag#/definitions/tag' }
    }
  }
}

const posTagQueryResultsSchema = {
  $id: 'manakyun/schemas/posTagRequestResults',
  type: 'object',
  properties: {
    total: { type: 'integer', minimum: 0 },
    postag_data: {
      type: 'array',
      items: { $ref: 'postag#/definitions/postag' }
    }
  },
  required: ['total', 'postag_data']
}

const furiganafyResultSchema = {
  $id: 'manakyun/schemas/furiganafyResults',
  type: 'object',
  properties: {
    tokenStream: {
      type: 'object',
      properties: {
        tokens: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              base: { type: 'string', nullable: false },
              furigana: { type: 'string', nullable: true }
            },
            required: ['base']
          }
        },
        jpInput: { type: 'string' },
        rubyResult: { type: 'string' },
        kanaResult: { type: 'string' },
        category: { type: 'string', enum: ['kana', 'kanji', 'mixed', 'unknown'] }
      },
      required: ['tokens', 'jpInput', 'rubyResult', 'category']
    }
  },
  required: ['tokenStream']
}

const vocabSuggResultsSchema = {
  $id: 'manakyun/schemas/vocabSuggResults',
  type: 'object',
  properties: {
    total: { type: 'integer' },
    suggestions: {
      type: 'array',
      items: { $ref: 'vocabularysuggestion#/definitions/vocabularysuggestion' }
    }
  },
  required: ['total', 'suggestions']
}

let theAJV: Nullable<Ajv2019> = null
let vocabularyRequestResultsValidator: Nullable<AnyValidateFunction<unknown>> | undefined = null
let liebiaoRequestResultsValidator: Nullable<AnyValidateFunction<unknown>> | undefined = null
let tagRequestResultsValidator: Nullable<AnyValidateFunction<unknown>> | undefined = null
let posTagRequestResultsValidator: Nullable<AnyValidateFunction<unknown>> | undefined = null
let furiganafyResultsValidator: Nullable<AnyValidateFunction<unknown>> | undefined = null
let vocabSuggResultsValidator: Nullable<AnyValidateFunction<unknown>> | undefined = null

if (process.env.DEBUGGING) {
  theAJV = new Ajv2019({ allErrors: true, schemas: [schemaDictionaryGloss, schemaVocabularySuggestion, schemaDictionarySense, schemaDictionaryKanji, schemaDictionaryReading, vocabSuggResultsSchema, schemaDictionaryWord, schemaLiebiaoIndexed, schemaLiebiaoTree, furiganafyResultSchema, vocabularyRequestResultsSchema, schemaVocabulary, schemaIndexedVocabulary, schemaPosTag, schemaLiebiao, schemaTag, liebiaoRequestResultsSchema, tagRequestResultsSchema, posTagQueryResultsSchema] })
  addFormats(theAJV)
  vocabularyRequestResultsValidator = theAJV.getSchema('manakyun/schemas/vocabularyRequestResults')
  liebiaoRequestResultsValidator = theAJV.getSchema('manakyun/schemas/liebiaoRequestResults')
  tagRequestResultsValidator = theAJV.getSchema('manakyun/schemas/tagRequestResults')
  posTagRequestResultsValidator = theAJV.getSchema('manakyun/schemas/posTagRequestResults')
  furiganafyResultsValidator = theAJV.getSchema('manakyun/schemas/furiganafyResults')
  vocabSuggResultsValidator = theAJV.getSchema('manakyun/schemas/vocabSuggResults')
}

export class VocabularyService {
  private httpService: HttpService
  private globalStore: ReturnType<typeof useGlobalStore>
  private broadcasterService: BroadcasterService
  private offlineService: Nullable<OfflineService>
  public vocabularyDB = vocabularyDB

  constructor (httpService: HttpService, broadcasterService: BroadcasterService, offlineService: Nullable<OfflineService>) {
    this.httpService = httpService
    this.broadcasterService = broadcasterService
    this.globalStore = useGlobalStore()
    this.offlineService = offlineService
  }

  public getVocabulary (vocabQueryParams: VocabularyQueryParams): Promise<VocabularyQueryResult> {
    return new Promise<VocabularyQueryResult>((resolve, reject) => {
      vocabularyDB.getVocabulary(vocabQueryParams).then((result) => {
        resolve(result)
      }).catch(err => {
        reject(err)
      })
    })
  }

  public updateLiebiao (liebiaoUpsertData: EditLiebiaoData) : Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      vocabularyDB.updateLiebiao(liebiaoUpsertData).then(() => resolve(true))
        .catch(err => reject(err))
    })
  }

  public addLiebiaos (newLiebiaoDatas: Array<NewLiebiaoData>): Promise<Array<LiebiaoIndexed>> {
    return new Promise<Array<LiebiaoIndexed>>((resolve, reject) => {
      const upsertLiabiaoIndexedDatas: Array<Omit<LiebiaoIndexed, 'local_id'>> = []
      newLiebiaoDatas.forEach(newLiebiaoData => {
        const liebiaoIndexed: Omit<LiebiaoIndexed, 'local_id'> = {
          global_id: 0,
          synced: 0,
          title: newLiebiaoData.title,
          title_path: newLiebiaoData.title_path,
          created_at: Date.now(),
          // path_titles: newLiebiaoData.path_titles,
          vocabulary_count: 0,
          total_quizzed: 0,
          parent_local_id: newLiebiaoData.parent_local_id ?? 0,
          parent_global_id: newLiebiaoData.parent_global_id ?? 0,
          description: newLiebiaoData.description,
          last_quizzed: 0,
          do_quiz: newLiebiaoData.do_quiz,
          title_searchable: makeSearchableText(newLiebiaoData.title),
          touched: newLiebiaoData.touched,
          depth: newLiebiaoData.depth
        }
        upsertLiabiaoIndexedDatas.push(liebiaoIndexed)
      })
      vocabularyDB.addLiebiaos(upsertLiabiaoIndexedDatas).then((insertedKeys) => {
        vocabularyDB.getLiebiaos({ local_ids: insertedKeys }).then((liebiaoQueryResult) => {
          if (!liebiaoQueryResult.liebiao_data) return reject('putLiebiaos - query failed')
          this.broadcasterService.broadcastMessage(BROADCAST_CHANNELS.LIEBIAOS, { timestamp: Date.now() })
          resolve(liebiaoQueryResult.liebiao_data)
        }).catch(err => reject(err))
      }).catch(err => reject(err))
    })
  }

  public getLiebiaos (liebiaoQueryParams: LiebiaoQueryParams): Promise<LiebiaoQueryResult> {
    return new Promise<LiebiaoQueryResult>((resolve, reject) => {
      if (!liebiaoQueryParams.query_page && !liebiaoQueryParams.query_tree && !liebiaoQueryParams.local_ids) return reject(new Error('getLiebiaos: No query params specified'))
      vocabularyDB.getLiebiaos(liebiaoQueryParams).then((result) => {
        resolve(result)
      }).catch(err => {
        reject(err)
      })
    })
  }

  public getAudio (audioID: number): Promise<AudioData> {
    return new Promise<AudioData>((resolve) => {
      vocabularyDB.getAudio(audioID).then((audioDataResult: AudioData | undefined) => {
        if (audioDataResult) resolve(audioDataResult)
        else throw new Error(`AudioID [${audioID}] not found`)
      })
    })
  }

  public getAudioTitlesFromVocabulary (vocabID: number): Promise<Array<{title: string}>> {
    return new Promise<Array<{title: string}>>((resolve, reject) => {
      vocabularyDB.getAudioTitlesFromVocabulary(vocabID).then((result) => {
        resolve(result)
      }).catch(err => {
        reject(err)
      })
    })
  }

  public getAudiosFromVocabulary (localVocabID: number, loadFiles = false): Promise<Array<AudioFileInfo>> {
    return new Promise<Array<AudioFileInfo>>((resolve, reject) => {
      vocabularyDB.getAudiosFromVocabulary(localVocabID, loadFiles).then((result) => {
        resolve(result)
      }).catch(err => {
        reject(err)
      })
    })
  }

  public getAudiosIDsFromVocabulary (localVocabID: number): Promise<Array<number>> {
    return new Promise<Array<number>>((resolve, reject) => {
      vocabularyDB.getIndexedVocabularyFromID(localVocabID).then((vocabIndexed) => {
        if (vocabIndexed.audio_file_local_ids) resolve(vocabIndexed.audio_file_local_ids)
        else resolve([])
      }).catch(err => reject(err))
    })
  }

  public deleteLiebiao (liebiaoBranch: DataTree<LiebiaoListed>): Promise<number> {
    return new Promise<number>((resolve, reject) => {
      vocabularyDB.deleteLiebiaoBranch(liebiaoBranch).then((liebiaosDeleted) => {
        resolve(liebiaosDeleted)
      }).catch(err => reject(err))
    })
  }

  public getTags (tagQueryParams: TagQueryParams): Promise<TagQueryResult> {
    return new Promise<TagQueryResult>((resolve, reject) => {
      vocabularyDB.getTags(tagQueryParams).then((result) => {
        resolve(result)
      }).catch(err => {
        reject(err)
      })
    })
  }

  public addTags (newLiebiaoDatas: Array<NewTagData>): Promise<Array<TagListed>> {
    return new Promise<Array<TagListed>>((resolve, reject) => {
      const upsertTagIndexedDatas: Array<Omit<TagIndexed, 'local_id'>> = []
      newLiebiaoDatas.forEach(newTagData => {
        const tagIndexed: Omit<TagIndexed, 'local_id'> = {
          global_id: 0,
          synced: 0,
          title: newTagData.title,
          created_at: Date.now(),
          vocabulary_count: 0,
          description: newTagData.description,
          do_quiz: newTagData.do_quiz,
          title_searchable: makeSearchableText(newTagData.title),
          touched: Date.now()
        }
        upsertTagIndexedDatas.push(tagIndexed)
      })
      vocabularyDB.addTags(upsertTagIndexedDatas).then((insertedKeys) => {
        vocabularyDB.getTags({ local_ids: insertedKeys }).then((tagResults) => {
          if (!tagResults.tag_data) return reject('putTags - query failed')
          // this.broadcasterService.broadcastMessage(BROADCAST_CHANNELS.LIEBIAOS, { timestamp: Date.now() })
          resolve(tagResults.tag_data)
        }).catch(err => reject(err))
      }).catch(err => reject(err))
    })
  }

  public updateTags (tagUpsertDatas: Array<EditTagData>) : Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      vocabularyDB.updateTags(tagUpsertDatas).then(() => resolve(true))
        .catch(err => reject(err))
    })
  }

  public deleteTags (tags: Array<TagListed>): Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      vocabularyDB.deleteTags(tags).then(() => {
        resolve(true)
      }).catch(err => reject(err))
    })
  }

  public deleteVocabulary (deleteVocab: Vocabulary): Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      vocabularyDB.deleteAudiosFromVocabulary(deleteVocab.local_id).then(() => {
        vocabularyDB.deleteVocabulary(deleteVocab).then(() => {
          resolve(true)
        }).catch(err => reject(err))
      }).catch(err => reject(err))
    })
  }

  public addVocabulary (newVocabularyData: NewVocabularyData): Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      this.newVocabDataToIndexedVocabData(newVocabularyData).then((indexedVocabData) => {
        vocabularyDB.addVocabulary(indexedVocabData).then(() => {
          resolve(true)
        }).catch(err => reject(err))
      }).catch(err => reject(err))
    })
  }

  public updateVocabulary (editVocabularyData: EditVocabularyData): Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      this.editVocabDataToIndexedVocabData(editVocabularyData).then((indexedVocabData) => {
        vocabularyDB.updateVocabulary(indexedVocabData).then(() => {
          resolve(true)
        }).catch(err => reject(err))
      }).catch(err => reject(err))
    })
  }

  private editVocabDataToIndexedVocabData (editVocabularyData: EditVocabularyData): Promise<VocabularyIndexed> {
    return new Promise<VocabularyIndexed>((resolve, reject) => {
      const nowTime = (new Date()).getTime()
      const indexedVocab: VocabularyIndexed = {
        local_id: editVocabularyData.local_id,
        global_id: editVocabularyData.global_id,
        synced: 0,
        created_at: nowTime,
        touched: nowTime,
        head: {
          token_stream: JSON.stringify(editVocabularyData.head.token_stream),
          text_searchable_kanji: makeSearchableTextKanjiOnly(editVocabularyData.head.token_stream),
          text_searchable_kana_only: makeSearchableTextKanaOnly(editVocabularyData.head.token_stream)
        },
        status: editVocabularyData.status
      }

      if (editVocabularyData.variants) {
        const newVariants: Array<CJKSentenceIndexed> = []
        editVocabularyData.variants.forEach((newVariant: CJKSentence) => {
          newVariants.push({
            token_stream: JSON.stringify(newVariant.token_stream),
            text_searchable_kanji: makeSearchableTextKanjiOnly(newVariant.token_stream),
            text_searchable_kana_only: makeSearchableTextKanaOnly(newVariant.token_stream)
          })
        })
        indexedVocab.variants = newVariants
      }
      if (editVocabularyData.translations) {
        indexedVocab.translations = editVocabularyData.translations
      }
      if (editVocabularyData.examples) {
        const newExamples: Array<ExampleIndexed> = []
        editVocabularyData.examples.forEach((newExample: Example) => {
          newExamples.push({
            token_stream: JSON.stringify(newExample.token_stream),
            text_searchable_kanji: makeSearchableTextKanjiOnly(newExample.token_stream),
            text_searchable_kana_only: makeSearchableTextKanaOnly(newExample.token_stream),
            translation: newExample.translation
          })
        })
        indexedVocab.examples = newExamples
      }
      if (editVocabularyData.tags) {
        indexedVocab.tags = editVocabularyData.tags
      }
      if (editVocabularyData.postags) {
        indexedVocab.postags = editVocabularyData.postags
      }
      if (editVocabularyData.liebiaos) {
        indexedVocab.liebiaos = editVocabularyData.liebiaos
      }
      if (editVocabularyData.note) {
        indexedVocab.note = editVocabularyData.note
      }
      if (editVocabularyData.hint) {
        indexedVocab.hint = editVocabularyData.hint
      }
      if (editVocabularyData.no_quiz) {
        indexedVocab.no_quiz = editVocabularyData.no_quiz
      }

      if (editVocabularyData.audio_files) {
        vocabularyDB.deleteAudiosFromVocabulary(editVocabularyData.local_id).then(() => {
          if (editVocabularyData.audio_files) {
            const storeAudioOps: Array<Promise<number>> = []
            for (let i = 0; i < editVocabularyData.audio_files.length; i++) {
              if (editVocabularyData.audio_files[i].audioFile !== undefined) {
                const audioFileData: Omit<AudioData, 'local_id'> = {
                  global_id: 0,
                  audioFileID: editVocabularyData.audio_files[i].audioFileID,
                  synced: false,
                  deleted: false,
                  touched: nowTime,
                  filename: editVocabularyData.audio_files[i].audioFileName,
                  audio_blob: editVocabularyData.audio_files[i].audioFile as File,
                  speedMultiplier: editVocabularyData.audio_files[i].speedMultiplier,
                  volumeMultipler: editVocabularyData.audio_files[i].volumeMultipler,
                  enabled: editVocabularyData.audio_files[i].enabled,
                  duration: editVocabularyData.audio_files[i].pauseTime,
                  playRange: {
                    max: editVocabularyData.audio_files[i].playRange.max,
                    min: editVocabularyData.audio_files[i].playRange.min
                  },
                  pauseTime: editVocabularyData.audio_files[i].pauseTime,
                  note: editVocabularyData.audio_files[i].note,
                  order: editVocabularyData.audio_files[i].order
                }
                storeAudioOps.push(vocabularyDB.addAudio(audioFileData))
              } else {
                return reject(new Error('Audio file missing 3312'))
              }
            }
            Promise.all(storeAudioOps).then((audioFileLocalIds) => {
              indexedVocab.audio_file_local_ids = audioFileLocalIds
              resolve(indexedVocab)
            }).catch(err => reject(err))
          }
        }).catch(err => reject(err))
      } else {
        resolve(indexedVocab)
      }
    })
  }

  private newVocabDataToIndexedVocabData (newVocabData: NewVocabularyData): Promise<Omit<VocabularyIndexed, 'local_id'>> {
    const nowTime = (new Date()).getTime()
    const indexedVocab: Omit<VocabularyIndexed, 'local_id'> = {
      global_id: 0,
      synced: 0,
      created_at: nowTime,
      touched: nowTime,
      head: {
        token_stream: JSON.stringify(newVocabData.head.token_stream),
        text_searchable_kanji: makeSearchableTextKanjiOnly(newVocabData.head.token_stream),
        text_searchable_kana_only: makeSearchableTextKanaOnly(newVocabData.head.token_stream)
      },
      status: newVocabData.status
    }
    if (newVocabData.variants) {
      const newVariants: Array<CJKSentenceIndexed> = []
      newVocabData.variants.forEach((newVariant: CJKSentence) => {
        newVariants.push({
          token_stream: JSON.stringify(newVariant.token_stream),
          text_searchable_kanji: makeSearchableTextKanjiOnly(newVariant.token_stream),
          text_searchable_kana_only: makeSearchableTextKanaOnly(newVariant.token_stream)
        })
      })
      indexedVocab.variants = newVariants
    }
    if (newVocabData.translations) {
      indexedVocab.translations = newVocabData.translations
    }
    if (newVocabData.examples) {
      const newExamples: Array<ExampleIndexed> = []
      newVocabData.examples.forEach((newExample: Example) => {
        newExamples.push({
          token_stream: JSON.stringify(newExample.token_stream),
          text_searchable_kanji: makeSearchableTextKanjiOnly(newExample.token_stream),
          text_searchable_kana_only: makeSearchableTextKanaOnly(newExample.token_stream),
          translation: newExample.translation
        })
      })
      indexedVocab.examples = newExamples
    }
    if (newVocabData.tags) {
      indexedVocab.tags = newVocabData.tags
    }
    if (newVocabData.postags) {
      indexedVocab.postags = newVocabData.postags
    }
    if (newVocabData.liebiaos) {
      indexedVocab.liebiaos = newVocabData.liebiaos
    }
    if (newVocabData.note) {
      indexedVocab.note = newVocabData.note
    }
    if (newVocabData.hint) {
      indexedVocab.hint = newVocabData.hint
    }
    if (newVocabData.no_quiz) {
      indexedVocab.no_quiz = newVocabData.no_quiz
    }

    return new Promise((resolve, reject) => {
      if (newVocabData.audio_files) {
        const storeAudioOps: Array<Promise<number>> = []
        for (let i = 0; i < newVocabData.audio_files.length; i++) {
          if (newVocabData.audio_files[i].audioFile !== undefined) {
            const audioFileData: Omit<AudioData, 'local_id'> = {
              global_id: 0,
              audioFileID: newVocabData.audio_files[i].audioFileID,
              synced: false,
              deleted: false,
              touched: nowTime,
              filename: newVocabData.audio_files[i].audioFileName,
              audio_blob: newVocabData.audio_files[i].audioFile as File,
              speedMultiplier: newVocabData.audio_files[i].speedMultiplier,
              volumeMultipler: newVocabData.audio_files[i].volumeMultipler,
              enabled: newVocabData.audio_files[i].enabled,
              duration: newVocabData.audio_files[i].pauseTime,
              playRange: {
                max: newVocabData.audio_files[i].playRange.max,
                min: newVocabData.audio_files[i].playRange.min
              },
              pauseTime: newVocabData.audio_files[i].pauseTime,
              note: newVocabData.audio_files[i].note,
              order: newVocabData.audio_files[i].order
            }
            storeAudioOps.push(vocabularyDB.addAudio(audioFileData))
          } else {
            return reject(new Error('Audio file missing 3312'))
          }
        }

        Promise.all(storeAudioOps).then((audioFileLocalIds) => {
          indexedVocab.audio_file_local_ids = audioFileLocalIds
          resolve(indexedVocab)
        }).catch(err => reject(err))
      } else {
        resolve(indexedVocab)
      }
    })
  }

  /*   private makeVocabRequestFormData (newVocabData: VocabularyRequestData): FormData {
    const vocabFormData = new FormData()
    // if (vocabPageRequest.new_vocab_data?.audio_file) {
    //   vocabFormData.append('audio_file', vocabPageRequest.new_vocab_data?.audio_file)
    //   vocabPageRequest.new_vocab_data.audio_file = null
    // }
    if (newVocabData.new_vocab_data && newVocabData.new_vocab_data.length > 0) {
      for (let i = 0; i < newVocabData.new_vocab_data.length; i++) {
        newVocabData.new_vocab_data[i].audio_index = i
        if (newVocabData.new_vocab_data[i].audio_file) {
          const fileBlob = newVocabData.new_vocab_data[i].audio_file
          if (fileBlob) {
            vocabFormData.set(`audio_file_${i}`, fileBlob)
          }
        }
      }
    }
    vocabFormData.set('form_data', JSON.stringify(newVocabData))
    return vocabFormData
  } */

  public furiganafy (furiganaRequest: FuriganafyRequest): Promise<FuriganafyResult> {
    if (this.globalStore.hasLocalOrInternetConnection) return this.furiganafy_Online(furiganaRequest)
    else return this.furiganafy_Offline(furiganaRequest)
  }

  public furiganafy_Online (furiganaRequest: FuriganafyRequest): Promise<FuriganafyResult> {
    return new Promise<FuriganafyResult>((resolve, reject) => {
      if (furiganaRequest.furiganaType === 'empty') {
        const jpTokens: Array<JPToken> = []
        const result: FuriganafyResult = {
          tokenStream: { tokens: jpTokens, rubyResult: '', category: 'unknown' }
        }
        return resolve(result)
      }
      this.httpService.postWithRetry<FuriganafyRequest, FuriganafyResult>(ROUTES.PUB_KUROMOJI_FURIGANAFY, { jpText: furiganaRequest.jpText, furiganaType: 'hiragana' }).then((response) => {
        if (process.env.DEBUGGING) {
          if (furiganafyResultsValidator) {
            if (!furiganafyResultsValidator(response)) {
              throw new ValidationFailed(furiganafyResultsValidator.errors)
            }
          } else {
            throw new Error('furiganafyResultsValidator missing!')
          }
        }
        resolve(response)
      }).catch((error) => {
        reject(error)
      })
    })
  }

  public furiganafy_Offline (furiganaRequest: FuriganafyRequest): Promise<FuriganafyResult> {
    return new Promise<FuriganafyResult>((resolve) => {
      const jpTokens: Array<JPToken> = []
      const result: FuriganafyResult = {
        tokenStream: { tokens: jpTokens, rubyResult: '', category: 'unknown' }
      }
      return resolve(result)
    })
  }

  public getVocabularySuggestions (vocabSugReq: VocabularySuggestionsRequest): Promise<VocabularySuggestionsResponse> {
    if (this.offlineService?.isOfflineServiceAvailable('vocabulary_suggestions')) return this.getVocabularySuggestions_Offline(vocabSugReq)
    else return this.getVocabularySuggestions_Online(vocabSugReq)
  }

  private getVocabularySuggestions_Online (vocabSugReq: VocabularySuggestionsRequest): Promise<VocabularySuggestionsResponse> {
    return new Promise<VocabularySuggestionsResponse>((resolve, reject) => {
      this.httpService.postWithRetry<VocabularySuggestionsRequest, VocabularySuggestionsResponse>(ROUTES.PUB_DICT_VOCAB_SUGGESTIONS, vocabSugReq).then((response) => {
        if (process.env.DEBUGGING) {
          if (vocabSuggResultsValidator) {
            if (!vocabSuggResultsValidator(response)) {
              throw new ValidationFailed(vocabSuggResultsValidator.errors)
            }
          } else {
            throw new Error('vocabSuggResultsValidator missing!')
          }
        }
        resolve(response)
      }).catch((error) => {
        reject(error)
      })
    })
  }

  private getVocabularySuggestions_Offline (vocabSugReq: VocabularySuggestionsRequest): Promise<VocabularySuggestionsResponse> {
    return new Promise<VocabularySuggestionsResponse>((resolve, reject) => {
      if (this.offlineService === null) throw new Error('getVocabularySuggestions_Offline: offline service is null')
      this.offlineService.dictionaryDB.getVocabularySuggestions(vocabSugReq).then((response) => {
        resolve(response)
      }).catch(err => reject(err))
    })
  }

  public downloadVocabularySuggestions (): Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      console.log('placeholder')
    })
  }

  public syncVocab (silent = false): Promise<boolean> {
    const { vocabularySyncState } = storeToRefs(this.globalStore)
    console.log('syncVocab')
    return new Promise<boolean>((resolve, reject) => {
      if (vocabularySyncState.value.current_status === 'syncing') {
        return resolve(true)
      }
      vocabularySyncState.value.current_status = 'syncing'
      vocabularySyncState.value.sync_result = {
        new_liebiao_data: false,
        new_vocabulary_data: false,
        new_tag_data: false
      }
      vocabularySyncState.value.silent = silent
      Notify.create({
        timeout: TOAST_TIMEOUT,
        type: 'positive',
        message: i18n.global.t('VocabularyService.notifications.syncing.starting')
      })
      this.syncDownstream().then(() => {
        this.syncUpStream().then(() => {
          if (!vocabularySyncState.value.silent) {
            Notify.create({
              timeout: TOAST_TIMEOUT,
              type: 'positive',
              message: i18n.global.t('VocabularyService.notifications.syncing.complete')
            })
          }
          vocabularySyncState.value.previous_status = 'syncing'
          vocabularySyncState.value.current_status = 'ready'
          vocabularySyncState.value.last_sync_date = vocabularySyncState.value.sync_target
          vocabularySyncState.value.sync_target = 0
          return resolve(true)
        }).catch(err => {
          vocabularySyncState.value.current_status = 'error'
          Notify.create({
            timeout: TOAST_TIMEOUT,
            type: 'negative',
            message: i18n.global.t('VocabularyService.notifications.syncing.errors.unkonwn')
          })
          return reject(err)
        })
      }).catch(err => {
        Notify.create({
          timeout: TOAST_TIMEOUT,
          type: 'negative',
          message: i18n.global.t('VocabularyService.notifications.syncing.errors.unkonwn')
        })
        vocabularySyncState.value.current_status = 'error'
        return reject(err)
      })
    })
  }

  private syncDownstream (): Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      this.syncDownstreamLiebiaos().then(() => {
        return resolve(true)
      }).catch(err => reject(err))
    })
  }

  private syncUpStream (): Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      this.syncUpstreamLiebiaos().then(() => {
        return resolve(true)
      }).catch(err => reject(err))
    })
  }

  private syncUpstreamLiebiaos (): Promise<boolean> {
    console.log('syncUpstreamLiebiaos')
    return new Promise<boolean>((resolve, reject) => {
      this.syncUpstreamLiebiaosTouched().then(() => {
        this.syncUpstreamLiebiaosDeleted().then(() => {
          return resolve(true)
        }).catch(err => reject(err))
      }).catch(err => reject(err))
    })
  }

  private syncUpstreamLiebiaosTouched (): Promise<boolean> {
    console.log('syncUpstreamLiebiaosTouched')
    const { vocabularySyncState, clientID } = storeToRefs(this.globalStore)
    return new Promise<boolean>((resolve, reject) => {
      vocabularyDB.getMaxUnsyncedDepth().then((maxDepth) => {
        if (maxDepth <= -1) maxDepth = 0
        let depth = 0
        const upstreamSynReq: UpSyncRequest<LiebiaoSyncItem> = {
          upload_time: vocabularySyncState.value.sync_target,
          type: 'liebiaos',
          client_id: clientID.value,
          items: []
        }
        from(defer(() => {
          return vocabularyDB.getUnsyncedLiebiaos(vocabularySyncState.value.last_sync_date, vocabularySyncState.value.sync_target, depth, SYNC_CHUNK_SIZE)
        })).pipe(
          concatMap((unsyncedLiebiaos) => {
            if (unsyncedLiebiaos.length > 0) {
              upstreamSynReq.items = unsyncedLiebiaos
              const downSync = new Promise<Array<LiebiaoSyncItem>>((_resolve, _reject) => {
                this.httpService.postWithRetry<UpSyncRequest<LiebiaoSyncItem>, UpSyncResult>(ROUTES.API_VOCABULARY_PUSH_UPSTREAM, upstreamSynReq).then((upSyncResult) => {
                  vocabularyDB.syncLocalLiebiaos(upSyncResult).then(() => {
                    return _resolve(unsyncedLiebiaos)
                  }).catch(err => _reject(err))
                }).catch(err => _reject(err))
              })
              return from(downSync)
            } else {
              return of(unsyncedLiebiaos)
            }
          }),
          repeat(),
          filter((unsyncedLiebiaos) => {
            // return true to end
            if (unsyncedLiebiaos.length < SYNC_CHUNK_SIZE) {
              if (depth < maxDepth) {
                depth++
                return false
              } else {
                return true
              }
            }
            return false
          }),
          take(1)
        ).subscribe({
          complete: () => {
            return resolve(true)
          },
          error: (err) => {
            return reject(err)
          }
        })
      }).catch(err => reject(err))
    })
  }

  private syncUpstreamLiebiaosDeleted (): Promise<boolean> {
    console.log('syncUpstreamLiebiaosDeleted')
    const { clientID, vocabularySyncState } = storeToRefs(this.globalStore)
    return new Promise<boolean>((resolve, reject) => {
      const upstreamDeleteReq: UpstreamDeletesRequest = {
        upload_time: vocabularySyncState.value.sync_target,
        type: 'liebiaos',
        client_id: clientID.value,
        items: []
      }
      from(defer(() => {
        return vocabularyDB.getDeletedLiebiaos(SYNC_CHUNK_SIZE)
      })).pipe(
        concatMap((deletedLiebiaos) => {
          console.log('gotDeletedLiebiaos loop')
          if (deletedLiebiaos.length > 0) {
            upstreamDeleteReq.items = deletedLiebiaos
            const upSyncDeletes = new Promise<Array<Omit<DeletedIndexed, 'data_type'>>>((_resolve, _reject) => {
              this.httpService.postWithRetry<UpstreamDeletesRequest, UpstreamDeletesResult>(ROUTES.API_VOCABULARY_PUSH_UPSTREAM_DELETES, upstreamDeleteReq).then((liebiaoDeletesResult) => {
                vocabularyDB.clearDeletedLocalLiebiaos(liebiaoDeletesResult.items).then(() => {
                  return _resolve(deletedLiebiaos)
                }).catch(err => _reject(err))
              }).catch(err => _reject(err))
            })
            return from(upSyncDeletes)
          } else {
            return of(deletedLiebiaos)
          }
        }),
        repeat(),
        filter((deletedLiebiaos) => {
          if (deletedLiebiaos.length < SYNC_CHUNK_SIZE) return true
          else return false
        }),
        take(1)
      ).subscribe({
        complete: () => {
          return resolve(true)
        },
        error: (err) => {
          return reject(err)
        }
      })
    })
  }

  private syncDownstreamLiebiaos (): Promise<boolean> {
    console.log('syncDownstreamLiebiaos')
    return new Promise<boolean>((resolve, reject) => {
      this.syncDownstreamLiebiaosTouched().then(() => {
        this.syncDownstreamLiebiaosDeleted().then(() => {
          return resolve(true)
        }).catch(err => reject(err))
      }).catch(err => reject(err))
    })
  }

  private syncDownstreamLiebiaosTouched (): Promise<boolean> {
    const { vocabularySyncState, clientID } = storeToRefs(this.globalStore)
    return new Promise<boolean>((resolve, reject) => {
      const liebiaoDepthReq = {
        sync_from: vocabularySyncState.value.last_sync_date,
        sync_to: vocabularySyncState.value.sync_target,
        client_id: clientID.value
      }
      this.httpService.postWithRetry<LiebiaoMaxDepthRequest, LiebiaoMaxDepthResponse>(ROUTES.API_VOCABULARY_GET_MAX_LIEBIAO_DEPTH, liebiaoDepthReq)
        .then((liebiaoDepthResponse) => {
          const maxDepth = liebiaoDepthResponse.depth
          let depth = 0
          let lastGlobalID = 0
          const downstreamSyncReq: DownSyncQeury = {
            last_global_id: lastGlobalID,
            sync_from: vocabularySyncState.value.last_sync_date,
            sync_to: vocabularySyncState.value.sync_target,
            client_id: clientID.value,
            type: 'liebiaos',
            page_size: SYNC_CHUNK_SIZE,
            depth
          }
          from(defer(() => {
            downstreamSyncReq.depth = depth
            downstreamSyncReq.last_global_id = lastGlobalID
            return this.httpService.postWithRetry<DownSyncQeury, DownSyncQeuryResult<LiebiaoSyncItem>>(ROUTES.API_VOCABULARY_GET_DOWNSTREAM, downstreamSyncReq)
          })).pipe(
            concatMap((downstreamSyncResult) => {
              if (downstreamSyncResult.items.length > 0) {
                vocabularySyncState.value.sync_result.new_liebiao_data = true
                const downSync = new Promise<DownSyncQeuryResult>((_resolve, _reject) => {
                  this.digestDownstreamLiebiaos(downstreamSyncResult).then(() => {
                    lastGlobalID = downstreamSyncResult.last_global_id
                    _resolve(downstreamSyncResult)
                  }).catch(err => _reject(err))
                })
                return from(downSync)
              } else {
                return of(downstreamSyncResult)
              }
            }),
            repeat(),
            filter((downstreamSyncResult) => {
              if (downstreamSyncResult.items.length < SYNC_CHUNK_SIZE) {
                if (depth < maxDepth) {
                  depth++
                  lastGlobalID = 0
                  return false
                } else {
                  return true
                }
              }
              return false
            }),
            take(1)
          ).subscribe({
            complete: () => {
              return resolve(true)
            },
            error: (err) => {
              return reject(err)
            }
          })
        }).catch(err => {
          console.error(err)
          return reject(err)
        })
    })
  }

  private syncDownstreamLiebiaosDeleted (): Promise<boolean> {
    console.log('syncDownstreamLiebiaosDeleted')
    const { vocabularySyncState, clientID } = storeToRefs(this.globalStore)
    return new Promise<boolean>((resolve, reject) => {
      const getDownstreamDeletes: DownstreamDeletesRequest = {
        last_global_id: 0,
        sync_from: vocabularySyncState.value.last_sync_date,
        sync_to: vocabularySyncState.value.sync_target,
        client_id: clientID.value,
        type: 'liebiaos',
        page_size: SYNC_CHUNK_SIZE
      }
      from(defer(() => this.httpService.postWithRetry < DownstreamDeletesRequest, DownstreamDeletesResponse>(ROUTES.API_VOCABULARY_GET_DOWNSTREAM_DELETES, getDownstreamDeletes))).pipe(
        concatMap((downstreamLiebiaoDeletes) => {
          if (downstreamLiebiaoDeletes.items.length > 0) {
            getDownstreamDeletes.last_global_id = downstreamLiebiaoDeletes.last_global_id
            const downSync = new Promise<DownstreamDeletesResponse>((_resolve, _reject) => {
              const globalIdsToDelete = map(downstreamLiebiaoDeletes.items, 'global_id')
              vocabularyDB.deleteLiebiaosByGlobalIDs(globalIdsToDelete).then((deletecCount) => {
                if (deletecCount > 0) vocabularySyncState.value.sync_result.new_liebiao_data = true
                return _resolve(downstreamLiebiaoDeletes)
              }).catch(err => _reject(err))
            })
            return from(downSync)
          } else {
            return of(downstreamLiebiaoDeletes)
          }
        }),
        repeat(),
        filter((downstreamSyncResult) => {
          if (downstreamSyncResult.items.length < SYNC_CHUNK_SIZE) return true
          else return false
        }),
        take(1)
      ).subscribe({
        complete: () => {
          return resolve(true)
        },
        error: (err) => {
          return reject(err)
        }
      })
    })
  }

  private digestDownstreamLiebiaos (downstreamVocabSyncResults: DownSyncQeuryResult<LiebiaoSyncItem>): Promise<boolean> {
    console.log('digestDownstreamLiebiaos()')
    console.log(downstreamVocabSyncResults)
    return new Promise<boolean>((resolve, reject) => {
      if (downstreamVocabSyncResults.items.length <= 0) {
        console.log('digestDownstreamLiebiaos() here 0')
        return resolve(true)
      } else {
        of(...downstreamVocabSyncResults.items).pipe(
          concatMap((liebiaoToDigest) => {
            try {
              const liebiaoToDigestIndexed: Nullable<LiebiaoIndexed> = JSON.parse(liebiaoToDigest.item) as LiebiaoIndexed
              return from(this.digestLiebiao(liebiaoToDigestIndexed))
            } catch {
              console.error('downstream liebiao is invalid')
              throw new Error('downstream liebiao is invalid')
            }
          })
        ).subscribe({
          complete: () => {
            return resolve(true)
          },
          error: (err) => {
            return reject(err)
          }
        })
      }
    })
  }

  private digestLiebiao (liebiaoToDigestIndexed: LiebiaoIndexed): Promise<boolean> {
    console.log('digestLiebiao()')
    console.log(liebiaoToDigestIndexed)
    return new Promise<boolean>((resolve, reject) => {
      vocabularyDB.getLiebiaoRawGlobalID(liebiaoToDigestIndexed.global_id).then((foundLiebiao) => {
        this.setLocalParentId(liebiaoToDigestIndexed).then((localParentIDSet) => {
          if (!localParentIDSet) return resolve(false) // if liebiao is a child but parent_local_id cannot be set, then don't digest it (its an orphan)
          liebiaoToDigestIndexed.synced = 1
          if (foundLiebiao) {
            console.log('digestLiebiao() here 1')
            // if liebiao exists, compare and use latest
            if (liebiaoToDigestIndexed.touched > foundLiebiao.touched) {
              liebiaoToDigestIndexed.local_id = foundLiebiao.local_id
              vocabularyDB.updateRawLiebiao(liebiaoToDigestIndexed.local_id, liebiaoToDigestIndexed as Omit<LiebiaoIndexed, 'local_id'>).then(() => {
                return resolve(true)
              }).catch(err => reject(err))
            } else {
              resolve(true)
            }
          } else {
            console.log('digestLiebiao() here 2')
            // liebiao does not exist, create new
            const newLiebiaoDataRaw: Omit<LiebiaoIndexed, 'local_id'> = omit(liebiaoToDigestIndexed, 'local_id') as Omit<LiebiaoIndexed, 'local_id'>
            vocabularyDB.addRawLiebiao(newLiebiaoDataRaw).then(() => {
              return resolve(true)
            }).catch(err => reject(err))
          }
        }).catch(err => reject(err))
      }).catch(err => reject(err))
    })
  }

  private setLocalParentId (childLiebiaoData: LiebiaoIndexed): Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      if (childLiebiaoData.depth > 0) {
        if (!childLiebiaoData.parent_global_id) throw new Error('setLocalParentId():: depth is nonzero put parent ID is missing from liebiao data')
        vocabularyDB.getLiebiaoRawGlobalID(childLiebiaoData.parent_global_id).then((parentLiebiao) => {
          if (!parentLiebiao) {
            return resolve(false) // this may be a child liebiao whose parent was already deleted by the client
          } else {
            childLiebiaoData.parent_local_id = parentLiebiao.local_id
            return resolve(true)
          }
        }).catch(err => reject(err))
      } else {
        resolve(true)
      }
    })
  }

  public setSyncTarget () {
    const { vocabularySyncState } = storeToRefs(this.globalStore)
    vocabularySyncState.value.sync_target = Date.now()
  }

  public hasServerUnsycedVocabulary (): Promise<boolean> {
    const { vocabularySyncState } = storeToRefs(this.globalStore)
    return new Promise<boolean>((resolve, reject) => {
      this.httpService.postWithRetry<{sync_from: number, sync_to: number}, {has_unsynced: boolean}>(ROUTES.API_VOCABULARY_SYNC_STATUS,
        { sync_from: vocabularySyncState.value.last_sync_date, sync_to: vocabularySyncState.value.sync_target })
        .then((syncStatusResult) => {
          return resolve(syncStatusResult.has_unsynced)
        }).catch(err => reject(err))
    })
  }

  public hasLocalUnsycedVocabulary (): Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      vocabularyDB.hasLocalUnsycedVocabulary().then((val) => {
        return resolve(val)
      }).catch(err => reject(err))
    })
  }
}
