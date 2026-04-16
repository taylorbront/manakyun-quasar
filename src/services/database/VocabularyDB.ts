import Dexie, { type EntityTable, Collection } from 'dexie'
import {
  LiebiaoSyncItem, AudioFileInfo, JPToken, ExampleIndexed, TagListed, EditTagData, EditLiebiaoData,
  DataTree, LiebiaoListed, TagQueryResult, LiebiaoQueryParams, LiebiaoQueryResult, VocabularyQueryResult,
  VocabularyQueryParams, LiebiaoIndexed, Liebiao, Tag, TagQueryParams, PosTag, TagIndexed, Vocabulary,
  VocabularyIndexed, AudioData, CJKSentenceIndexed, UpSyncResult, DeletedIndexed, Nullable
} from '@/types'
// import { from, of, defer, mergeMap, throwError, retry } from 'rxjs'
import { makeSearchableText } from '@/helpers/helpers'
import orderBy from 'lodash/orderBy'
import map from 'lodash/map'
import posTagDataRaw from './postags.json' assert {type : 'json'}
import { LIEBIAO_DO_QUIZ_DEFAULT, DATABASE_VERSION } from '@/applicationSettings'
import { from, take, concat, filter, of, concatMap } from 'rxjs'

// a parial liebiao with local_id removed

export class VocabularyDB extends Dexie {
  vocabularyTable!: EntityTable<VocabularyIndexed, 'local_id'>
  audioTable!: EntityTable<AudioData, 'local_id'>
  liebiaoTable!: EntityTable<LiebiaoIndexed, 'local_id'>
  tagTable!: EntityTable<TagIndexed, 'local_id'>
  deletedTable!: EntityTable<DeletedIndexed, 'id'>
  dbVersion = DATABASE_VERSION
  posTagData: Array<PosTag> = posTagDataRaw as Array<PosTag>
  posTagDataMap: Map<number, number> = new Map<number, number>() // postag.id -> index

  constructor () {
    super('VocabularyDB')
    this.version(this.dbVersion).stores({
      vocabularyTable: `++local_id, global_id, head.text_searchable_kanji, head.text_searchable_kana_only,
       *variants.text_searchable_kanji, *variants.text_searchable_kana_only,
       status, *examples.text_searchable_kanji, *examples.text_searchable_kana_only, *examples.translation,
       *translations, created_at, times_quizzed, last_quiz,
       *tags.local_id, postags.id, note, hint, *liebiaos.local_id, synced`,
      audioTable: '++local_id',
      deletedTable: '++id, local_id, data_type',
      liebiaoTable: '++local_id, global_id, synced, touched, title_searchable, created_at, depth, parent_local_id, [title_searchable+parent_local_id]',
      tagTable: '++local_id, global_id, synced, touched, title_searchable, created_at'
    })
    this.open().catch((err) => {
      console.log('Dexie openDB Error:')
      console.log(err)
    })
    for (let i = 0; i < this.posTagData.length; i++) {
      this.posTagDataMap.set(this.posTagData[i].id, i)
    }
  }

  public clearDB (): Promise<boolean> {
    return new Promise<boolean>((resolve) => {
      this.audioTable.clear().then(() => {
        this.vocabularyTable.clear().then(() => {
          this.liebiaoTable.clear().then(() => {
            this.tagTable.clear().then(() => {
              resolve(true)
            })
          })
        })
      })
    })
  }

  public addDeletedItem (item: DeletedIndexed): Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      this.deletedTable.put(item).then(() => {
        resolve(true)
      }).catch(err => reject(err))
    })
  }

  public deleteAudiosFromVocabulary (vocabLocalID: number): Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      this.vocabularyTable.get(vocabLocalID).then(vocab => {
        if (vocab && vocab.audio_file_local_ids) {
          this.audioTable.where('local_id').anyOf(vocab.audio_file_local_ids).delete().then(() => {
            resolve(true)
          }).catch(err => reject(err))
        } else {
          resolve(true)
        }
      }).catch(err => reject(err))
    })
  }

  public addAudio (audioData: Omit<AudioData, 'local_id'>): Promise<number> {
    // console.log('vocabularyDB::putAudio')
    return new Promise<number>((resolve, reject) => {
      this.audioTable.put(audioData).then((insertID) => {
        // console.log('vocabularyDB::putAudio resolved')
        resolve(insertID)
      }).catch((err) => {
        // console.log('vocabularyDB::putAudio rejected')
        reject(err)
      })
    })
  }

  public getAudio (audioID: number): Promise<AudioData> {
    return new Promise<AudioData>((resolve) => {
      this.audioTable.get(audioID).then((audioDataResult: AudioData | undefined) => {
        if (audioDataResult) resolve(audioDataResult)
        else throw new Error(`AudioID [${audioID}] not found`)
      })
    })
  }

  public getAudiosFromVocabulary (localVocabID: number, loadFiles = false): Promise<Array<AudioFileInfo>> {
    return new Promise<Array<AudioFileInfo>>((resolve, reject) => {
      this.vocabularyTable.get(localVocabID).then(vocab => {
        if (vocab?.audio_file_local_ids) {
          this.audioTable.bulkGet(vocab?.audio_file_local_ids).then((audioDatas) => {
            if (audioDatas) {
              const nonEmptyAudioDatas: Array<AudioFileInfo> = []
              audioDatas.forEach(audioDatum => {
                if (audioDatum) nonEmptyAudioDatas.push(this.indexedAudioDataToAudioFileInfo(audioDatum, loadFiles))
              })
              resolve(nonEmptyAudioDatas)
            } else reject(`Vocabulary ${localVocabID} retrieved no audio files`)
          }).catch(err => reject(err))
        } else {
          reject(new Error(`Vocabulary ${localVocabID} has no audio files`))
        }
      }).catch(err => reject(err))
    })
  }

  private indexedAudioDataToAudioFileInfo (inAudioData: AudioData, loadFiles = false): AudioFileInfo {
    const result: AudioFileInfo = {
      audioFileName: inAudioData.filename,
      audioFileID: inAudioData.audioFileID,
      speedMultiplier: inAudioData.speedMultiplier,
      volumeMultipler: inAudioData.volumeMultipler,
      enabled: inAudioData.enabled,
      duration: inAudioData.duration,
      pauseTime: inAudioData.pauseTime,
      playRange: { min: inAudioData.playRange.min, max: inAudioData.playRange.max },
      note: inAudioData.note,
      order: inAudioData.order
    }
    if (loadFiles) {
      result.audioFile = inAudioData.audio_blob as File
    }
    return result
  }

  public getAudioTitlesFromVocabulary (localVocabID: number): Promise<Array<{title: string}>> {
    return new Promise<Array<{title:string}>>((resolve, reject) => {
      this.vocabularyTable.get(localVocabID).then(vocab => {
        if (vocab?.audio_file_local_ids) {
          this.audioTable.bulkGet(vocab?.audio_file_local_ids).then((audioDatas) => {
            if (audioDatas) {
              const nonEmptyAudioDatas: Array<{title: string}> = []
              audioDatas.forEach(audioDatum => {
                if (audioDatum) {
                  nonEmptyAudioDatas.push({ title: audioDatum.filename })
                }
              })
              resolve(nonEmptyAudioDatas)
            } else reject(`Vocabulary ${localVocabID} retrieved no audio files`)
          }).catch(err => reject(err))
        } else {
          reject(new Error(`Vocabulary ${localVocabID} has no audio files`))
        }
      }).catch(err => reject(err))
    })
  }

  public deleteVocabulary (vocab: Vocabulary): Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      this.vocabularyTable.where('local_id').equals(vocab.local_id).delete().then(() => {
        resolve(true)
      }).catch(err => reject(err))
    })
  }

  public deleteLiebiaosByGlobalIDs (globalIDs: Array<number>): Promise<number> {
    return new Promise<number>((resolve, reject) => {
      let netDeleteCount = 0
      of(...globalIDs).pipe(
        concatMap(globalID => {
          console.log(`deleteLiebiaosByGlobalIDs: ${globalID}`)
          return from(new Promise<boolean>((_resolve, _reject) => {
            this.getLiebiaoRawGlobalID(globalID).then((liebiao) => {
              if (liebiao) {
                const allChildLiebiaoLocalIDs: Array<number> = []
                this.getDescendants(liebiao.local_id, allChildLiebiaoLocalIDs).then(() => {
                  allChildLiebiaoLocalIDs.push(liebiao.local_id)
                  this.deletedTable.where('local_id').anyOf(allChildLiebiaoLocalIDs).delete().then(() => {
                    this.liebiaoTable.where('local_id').anyOf(allChildLiebiaoLocalIDs).delete().then((deleteCount) => {
                      netDeleteCount += deleteCount
                      return _resolve(true)
                    }).catch(err => _reject(err))
                  }).catch(err => _reject(err))
                }).catch(err => _reject(err))
              } else {
                return _resolve(true)
              }
            })
          }))
        })
      ).subscribe({
        complete: () => {
          return resolve(netDeleteCount)
        },
        error: (err) => {
          console.error(err)
          return reject(err)
        }
      })
    })
  }

  public getDescendants (startingLocalID: number, allLocalIDs: Array<number>): Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      this.liebiaoTable.where('parent_local_id').equals(startingLocalID).toArray().then((childLiebiaos) => {
        of(...childLiebiaos).pipe(
          concatMap(childLiebiao => {
            allLocalIDs.push(childLiebiao.local_id)
            return this.getDescendants(childLiebiao.local_id, allLocalIDs)
          })
        ).subscribe({
          complete: () => {
            return resolve(true)
          },
          error: (err) => {
            console.error(err)
            return reject(err)
          }
        })
      })
    })
  }

  public addVocabulary (vocab: Omit<VocabularyIndexed, 'local_id'>): Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      this.vocabularyTable.add(vocab).then(() => resolve(true)).catch((err) => {
        reject(err)
      })
    })
  }

  public updateVocabulary (vocab: VocabularyIndexed): Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      this.vocabularyTable.put(vocab).then(() => resolve(true)).catch((err) => {
        reject(err)
      })
    })
  }

  public addLiebiaos (liebiaos: Array<Omit<LiebiaoIndexed, 'local_id'>>): Promise<Array<number>> {
    return new Promise<Array<number>>((resolve, reject) => {
      this.liebiaoTable.bulkAdd(liebiaos, { allKeys: true }).then((insertedKeys) => resolve(insertedKeys)).catch((err) => reject(err))
    })
  }

  public addTags (tags: Array<Omit<TagIndexed, 'local_id'>>): Promise<Array<number>> {
    return new Promise<Array<number>>((resolve, reject) => {
      this.tagTable.bulkAdd(tags, { allKeys: true }).then((insertedKeys) => resolve(insertedKeys)).catch((err) => reject(err))
    })
  }

  public deleteLiebiaoBranch (liebiaoBranch: DataTree<LiebiaoListed>): Promise<number> {
    const descendentLiebiaos = this.getDescendentLiebiaos(liebiaoBranch)
    const now = Date.now()
    const deletionActions: Array<Promise<boolean>> = []
    descendentLiebiaos.forEach((descendentLiebiao) => {
      const deletionAction = new Promise<boolean>((resolve, reject) => {
        this.getLiebiaoRawLocalID(descendentLiebiao.local_id).then((storedLiebiao) => {
          if (storedLiebiao === null) throw new Error(`liebiao not found: ${descendentLiebiao.local_id}`)
          if (storedLiebiao.global_id) {
            this.deletedTable.add({
              data_type: 'liebiaos',
              global_id: storedLiebiao.global_id,
              local_id: storedLiebiao.local_id,
              deleted_at: now
            }).then(() => {
              this.liebiaoTable.where('local_id').equals(storedLiebiao.local_id).delete().then(() => resolve(true)).catch(err => reject(err))
            }).catch(err => reject(err))
          } else {
            this.liebiaoTable.where('local_id').equals(storedLiebiao.local_id).delete().then(() => resolve(true)).catch(err => reject(err))
          }
        })
      })
      deletionActions.push(deletionAction)
    })

    return new Promise<number>((resolve, reject) => {
      Promise.allSettled(deletionActions).then((actionResults) => {
        let deletedCount = 0
        actionResults.forEach((actionResult) => {
          if (actionResult.status === 'fulfilled') deletedCount++
        })
        resolve(deletedCount)
      }).catch(err => reject(err))
    })
  }

  private getDescendentLiebiaos (branchData: DataTree<LiebiaoListed>): Array<DataTree<LiebiaoListed>> {
    let liebiaoList: Array<DataTree<LiebiaoListed>> = [branchData]
    if (branchData.children) {
      branchData.children.forEach(child => {
        liebiaoList = liebiaoList.concat(this.getDescendentLiebiaos(child))
      })
    }
    return liebiaoList
  }

  public putTag (tag: TagIndexed): Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      this.tagTable.put(tag).then(() => resolve(true)).catch((err) => reject(err))
    })
  }

  public getTagById (tagId: number): Promise<Tag> {
    return new Promise<Tag>((resolve, reject) => {
      this.tagTable.get(tagId).then((result: TagIndexed | undefined) => {
        if (result === undefined) {
          reject()
        } else {
          const tagResult: Tag = this.indexedTagToTag(result)
          resolve(tagResult)
        }
      }).catch((err) => reject(err))
    })
  }

  /*   public getLiebiaoById (liebiaoID: number): Promise<Liebiao> {
    return new Promise<Liebiao>((resolve, reject) => {
      this.liebiaoTable.get(liebiaoID).then((result: LiebiaoIndexed | undefined) => {
        if (result === undefined) {
          reject()
        } else {
          const liebiaoResult: Liebiao = this.indexedLiebiaoToLiebiao(result)
          resolve(liebiaoResult)
        }
      }).catch((err) => reject(err))
    })
  } */

  public getIndexedVocabularyFromID (localVocabID: number): Promise<VocabularyIndexed> {
    return new Promise<VocabularyIndexed>((resolve, reject) => {
      this.vocabularyTable.get(localVocabID).then((vocab) => {
        if (vocab) resolve(vocab)
        else reject(new Error(`Vocabulary ${localVocabID} could not be retrieved`))
      }).catch(err => reject(err))
    })
  }

  public createVocabQuery (queryParams: VocabularyQueryParams, limitQuery: boolean): Collection {
    // head.text_searchable_kanji, head.text_searchable_kana_only
    // *variants.text_searchable_kanji, *variants.text_searchable_kana_only
    const vocabQuery = this.vocabularyTable.orderBy(queryParams.sort_column)
    if (queryParams.sort_order === 'desc') {
      vocabQuery.reverse()
    }
    if (limitQuery) {
      vocabQuery.offset(queryParams.page * queryParams.page_size).limit(queryParams.page_size)
    }
    if (queryParams.search_text_kana) {
      vocabQuery.filter(vocabIndexed => {
        return vocabIndexed.head.text_searchable_kana_only === queryParams.search_text_kana
      })
    }
    if (queryParams.search_text_kanji) {
      vocabQuery.filter(vocabIndexed => {
        return vocabIndexed.head.text_searchable_kanji === queryParams.search_text_kanji
      })
    }
    return vocabQuery
  }

  public indexedVocabsToVocab (indexedVocabs: Array<VocabularyIndexed>): Promise<Array<Vocabulary>> {
    return new Promise<Array<Vocabulary>>((resolve, reject) => {
      const pendingOps: Promise<boolean>[] = []
      const vocabs: Array<Vocabulary> = []
      indexedVocabs.forEach((vocabSearchable: VocabularyIndexed) => {
        pendingOps.push(new Promise<boolean>((resolve, reject) => {
          this.indexedVocabToVocab(vocabSearchable).then((vocab: Vocabulary) => {
            vocabs.push(vocab)
            resolve(true)
          }).catch(err => reject(err))
        }))
      })
      Promise.allSettled(pendingOps).then(() => {
        resolve(vocabs)
      }).catch(err => reject(err))
    })
  }

  public getVocabulary (queryParams: VocabularyQueryParams): Promise<VocabularyQueryResult> {
    // https://github.com/dexie/Dexie.js/issues/838
    return new Promise<VocabularyQueryResult>((resolve, reject) => {
      if (queryParams.query_count === 'all_vocab') {
        this.vocabularyTable.count().then(size => {
          const vocabQuery = this.createVocabQuery(queryParams, true)
          vocabQuery.toArray().then((result: Array<VocabularyIndexed>) => {
            this.indexedVocabsToVocab(result).then((vocabArray: Array<Vocabulary>) => {
              resolve({
                query_result: {
                  total: size,
                  page: queryParams.page,
                  taken: vocabArray.length
                },
                vocabulary_data: vocabArray
              })
            }).catch((err) => {
              console.error(err)
              reject(err)
            })
          }).catch(err => {
            console.log(err)
            reject(err)
          })
        })
      } else {
        const limitQuery = queryParams.query_count === 'none'
        let queryCount = -1
        const vocabQuery = this.createVocabQuery(queryParams, limitQuery)
        vocabQuery.toArray().then((result: Array<VocabularyIndexed>) => {
          this.indexedVocabsToVocab(result).then((vocabArray: Array<Vocabulary>) => {
            if (limitQuery) {
              queryCount = vocabArray.length
              vocabArray = vocabArray.slice(queryParams.page * queryParams.page_size, (queryParams.page + 1) * queryParams.page_size)
            }
            resolve({
              query_result: {
                total: queryCount,
                page: queryParams.page,
                taken: vocabArray.length
              },
              vocabulary_data: vocabArray
            })
          }).catch((err) => {
            console.error(err)
            reject(err)
          })
        }).catch(err => {
          console.log(err)
          reject(err)
        })
      }
    })
  }

  private liebaioIndexedToLiebiaoDataNode (indexedLiebiao: LiebiaoIndexed): DataTree<LiebiaoListed> {
    const liebiaoListed: DataTree<LiebiaoListed> = {
      global_id: indexedLiebiao.global_id,
      local_id: indexedLiebiao.local_id,
      synced: Boolean(indexedLiebiao.synced),
      title: indexedLiebiao.title,
      title_path: indexedLiebiao.title_path,
      created_at: indexedLiebiao.created_at,
      // path_titles: indexedLiebiao.path_titles,
      depth: indexedLiebiao.depth,
      title_searchable: makeSearchableText(indexedLiebiao.title),
      selected: false,
      leaves_selected: 0,
      disabled: false,
      actionMenu: false,
      children: [],
      parent: null,
      parent_local_id: indexedLiebiao.parent_local_id ?? 0,
      parent_global_id: indexedLiebiao.parent_global_id ?? 0,
      description: indexedLiebiao.description ?? '',
      do_quiz: indexedLiebiao.do_quiz === undefined ? LIEBIAO_DO_QUIZ_DEFAULT : indexedLiebiao.do_quiz
    }
    return liebiaoListed
  }

  public updateLiebiao (liebiaoUpsertData: EditLiebiaoData) : Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      this.liebiaoTable.update(liebiaoUpsertData.key, liebiaoUpsertData.changes).then(() => {
        resolve(true)
      }).catch(err => {
        reject(new Error(err))
      })
    })
  }

  public updateRawLiebiao (localID: number, liebiao: Omit<LiebiaoIndexed, 'local_id'>): Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      this.liebiaoTable.update(localID, liebiao).then(() => {
        resolve(true)
      }).catch(err => reject(err))
    })
  }

  public addRawLiebiao (liebiao: Omit<LiebiaoIndexed, 'local_id'>): Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      this.liebiaoTable.add(liebiao).then(() => {
        resolve(true)
      }).catch(err => reject(err))
    })
  }

  public getLiebiaoRawGlobalID (globalID: number): Promise<Nullable<LiebiaoIndexed>> {
    return new Promise<Nullable<LiebiaoIndexed>>((resolve, reject) => {
      this.liebiaoTable.where('global_id').equals(globalID).first().then(result => {
        resolve(result ?? null)
      }).catch(err => reject(err))
    })
  }

  public getLiebiaoRawLocalID (localID: number): Promise<Nullable<LiebiaoIndexed>> {
    return new Promise<Nullable<LiebiaoIndexed>>((resolve, reject) => {
      this.liebiaoTable.where('local_id').equals(localID).first().then(result => {
        resolve(result ?? null)
      }).catch(err => reject(err))
    })
  }

  public getLiebiaos (liebiaoQueryParams: LiebiaoQueryParams): Promise<LiebiaoQueryResult> {
    return new Promise<LiebiaoQueryResult>((resolve, reject) => {
      const liebiaoQueryResult: LiebiaoQueryResult = { query_result: { taken: 0, page: 0, total: 0 } }
      this.liebiaoTable.count().then(size => {
        if (liebiaoQueryParams.query_tree) {
          const liebiaoTree: DataTree<LiebiaoListed>[] = []
          const liebiaoNodeMap = new Map<number, DataTree<LiebiaoListed>>()
          this.liebiaoTable.toArray().then((result) => {
            if (liebiaoQueryParams.query_tree) result = orderBy(result, ['depth', liebiaoQueryParams.query_tree.sort_column], ['asc', liebiaoQueryParams.query_tree.sort_order])
            result.forEach((indexedLiebiao) => {
              liebiaoQueryResult.query_result.taken++
              const newLiebiaoNode = this.liebaioIndexedToLiebiaoDataNode(indexedLiebiao)
              liebiaoNodeMap.set(indexedLiebiao.local_id, newLiebiaoNode)
              if (indexedLiebiao.depth === 0) {
                liebiaoTree.push(newLiebiaoNode) // this object ref assignment is deliberate
              } else {
                if (!newLiebiaoNode.parent_local_id) return reject(new Error('liebiao child node missing parent_id'))
                const parentNodeRef = liebiaoNodeMap.get(newLiebiaoNode.parent_local_id)
                if (parentNodeRef === undefined) return reject(new Error('liebiao parent node not found'))
                newLiebiaoNode.parent = parentNodeRef
                parentNodeRef.children.push(newLiebiaoNode)
              }
            })
            liebiaoQueryResult.query_result.total = liebiaoQueryResult.query_result.taken
            liebiaoQueryResult.liebiao_tree = liebiaoTree
            resolve(liebiaoQueryResult)
          }).catch(err => console.error(err))
          /* this.liebiaoTable.orderBy('depth').each(indexedLiebiao => {
            liebiaoQueryResult.query_result.taken++
            const newLiebiaoNode = this.liebaioIndexedToLiebiaoDataNode(indexedLiebiao)
            liebiaoNodeMap.set(indexedLiebiao.local_id, newLiebiaoNode)
            if (indexedLiebiao.depth === 0) {
              liebiaoTree.push(newLiebiaoNode) // this object ref assignment is deliberate
            } else {
              if (!newLiebiaoNode.parent_id) return reject(new Error('liebiao child node missing parent_id'))
              const parentNodeRef = liebiaoNodeMap.get(newLiebiaoNode.parent_id)
              if (parentNodeRef === undefined) return reject(new Error('liebiao parent node not found'))
              newLiebiaoNode.parent = parentNodeRef
              parentNodeRef.children.push(newLiebiaoNode)
            }
          }).then(() => {
            liebiaoQueryResult.query_result.total = liebiaoQueryResult.query_result.taken
            liebiaoQueryResult.liebiao_tree = liebiaoTree
            resolve(liebiaoQueryResult)
          }).catch(err => console.error(err)) */
        } else if (liebiaoQueryParams.query_page) {
          const whereQuery: { [key: string]: string | number} = { }
          whereQuery.parent_local_id = liebiaoQueryParams.query_page.parent_local_id
          if (liebiaoQueryParams.query_page.title) {
            whereQuery.title_searchable = makeSearchableText(liebiaoQueryParams.query_page.title)
          }
          this.liebiaoTable.where(whereQuery).offset(liebiaoQueryParams.query_page.page * liebiaoQueryParams.query_page.page_size).limit(liebiaoQueryParams.query_page.page_size).toArray()
            .then((liebiaoResults: Array<LiebiaoIndexed>) => {
              liebiaoQueryResult.query_result = {
                total: size,
                page: liebiaoQueryParams.query_page?.page ?? 0,
                taken: liebiaoResults.length
              }
              liebiaoQueryResult.liebiao_data = liebiaoResults
              resolve(liebiaoQueryResult)
            }).catch(err => reject(err))
        } else if (liebiaoQueryParams.local_ids) {
          this.liebiaoTable.bulkGet(liebiaoQueryParams.local_ids).then((liebiaoResults) => {
            if (!liebiaoResults) return reject(new Error('liebiaoTable bulkGet failed'))
            const liebiaoResultsSafe: Array<LiebiaoIndexed> = liebiaoResults.filter(function (element) {
              return element !== undefined
            }) as Array<LiebiaoIndexed>
            liebiaoQueryResult.query_result = {
              total: size,
              page: liebiaoQueryParams.query_page?.page ?? 0,
              taken: liebiaoResults.length
            }
            liebiaoQueryResult.liebiao_data = liebiaoResultsSafe
            resolve(liebiaoQueryResult)
          })
        } else {
          reject('Invalid liebiao query params')
        }
      }).catch(err => reject(err))
    })
  }

  public getTags (tagQueryParams: TagQueryParams): Promise<TagQueryResult> {
    return new Promise<TagQueryResult>((resolve, reject) => {
      this.tagTable.count().then(size => {
        if (tagQueryParams.query_page) {
          let query = this.tagTable.offset(tagQueryParams.query_page.page * tagQueryParams.query_page.page_size)
          if (tagQueryParams.query_page.title) {
            query = this.tagTable.where('title_searchable').startsWith(tagQueryParams.query_page.title).offset(tagQueryParams.query_page.page * tagQueryParams.query_page.page_size)
          }
          query.limit(tagQueryParams.query_page.page_size).toArray()
            .then((tagResults: Array<TagIndexed>) => {
              const listedTags: Array<TagListed> = []
              tagResults.forEach(tagIndexed => {
                listedTags.push(this.indexedTagToListedTag(tagIndexed))
              })
              const tagPageResults: TagQueryResult = {
                query_result: {
                  total: size,
                  page: tagQueryParams.query_page ? tagQueryParams.query_page.page : 0,
                  taken: listedTags.length
                },
                tag_data: listedTags
              }
              resolve(tagPageResults)
            }).catch(err => reject(err))
        } else if (tagQueryParams.local_ids) {
          this.tagTable.bulkGet(tagQueryParams.local_ids).then((tagResults) => {
            if (!tagResults) return reject(new Error('tagTable bulkGet failed'))
            const listedTags: Array<TagListed> = []
            tagResults.forEach(tagIndexed => {
              if (tagIndexed !== undefined) listedTags.push(this.indexedTagToListedTag(tagIndexed))
            })
            const tagPageResults: TagQueryResult = {
              query_result: {
                total: size,
                page: 0,
                taken: listedTags.length
              },
              tag_data: listedTags
            }
            resolve(tagPageResults)
          })
        } else {
          return reject(new Error('VocabularyDB::getTags() - invalid tagQueryParams'))
        }
      }).catch(err => reject(err))
    })
  }

  public updateTags (tagUpsertDatas: Array<EditTagData>) : Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      console.log('data changes:')
      console.log(tagUpsertDatas)
      const tagCount = tagUpsertDatas.length
      this.tagTable.bulkUpdate(tagUpsertDatas).then((val) => {
        console.log('tags updated!')
        val === tagCount ? resolve(true) : reject(new Error('VocabularyDB::updateTags() - Some tags were not updated'))
      }).catch(err => {
        reject(new Error(err))
      })
    })
  }

  public deleteTags (tags: Array<TagListed>) {
    return new Promise<boolean>((resolve, reject) => {
      const tagIDs = map(tags, 'local_id')
      this.tagTable.bulkDelete(tagIDs).then(() => {
        resolve(true)
      }).catch(err => reject(err))
    })
  }

  /*
  public indexedLiebiaoToLiebiao (indexedLiebiao: LiebiaoIndexed): Liebiao {
    const liebiao: Liebiao = {
      liebiao_id: indexedLiebiao.liebiao_id,
      is_tent: indexedLiebiao.is_tent,
      title: indexedLiebiao.title,
      created_at: indexedLiebiao.created_at,
      vocabulary_count: indexedLiebiao.vocabulary_count,
      total_quizzed: indexedLiebiao.total_quizzed
    }
    if (indexedLiebiao.parent_id) liebiao.parent_id = indexedLiebiao.parent_id
    if (indexedLiebiao.description) liebiao.description = indexedLiebiao.description
    if (indexedLiebiao.last_quizzed) liebiao.last_quizzed = indexedLiebiao.last_quizzed
    return liebiao
  }
  */

  private indexedVocabToVocab (indexedVocab: VocabularyIndexed): Promise<Vocabulary> {
    // TODO cache liebiao and tag gets
    // put a lifetime on cache so we dont get memory bogged
    return new Promise<Vocabulary>((resolve, reject) => {
      const vocab: Vocabulary = {
        global_id: indexedVocab.global_id,
        synced: Boolean(indexedVocab.synced),
        local_id: indexedVocab.local_id,
        head: { token_stream: JSON.parse(indexedVocab.head.token_stream) as Array<JPToken> },
        created_at: new Date(indexedVocab.created_at).toISOString(),
        status: indexedVocab.status
      }
      const pendingOps: Promise<boolean>[] = []
      if (indexedVocab.variants) {
        vocab.variants = []
        indexedVocab.variants.forEach((variant: CJKSentenceIndexed) => {
          vocab.variants?.push({
            token_stream: JSON.parse(variant.token_stream) as Array<JPToken>
          })
        })
      }
      if (indexedVocab.status) vocab.status = indexedVocab.status
      if (indexedVocab.last_quiz) vocab.last_quiz = indexedVocab.last_quiz
      // if (indexedVocab.audio_files) vocab.audio_files = indexedVocab.audio_files
      if (indexedVocab.postags) {
        vocab.postags = []
        indexedVocab.postags.forEach((postagID) => {
          const postTagIndex = this.posTagDataMap.get(postagID)
          if (postTagIndex === undefined) throw new Error('posTag ID not found')
          if (typeof this.posTagData[postTagIndex] !== 'undefined') {
            if (vocab.postags) vocab.postags.push(this.posTagData[postTagIndex])
          }
        })
      }
      if (indexedVocab.no_quiz) vocab.no_quiz = indexedVocab.no_quiz
      // if (indexedVocab.selected) vocab.selected = ref(indexedVocab.selected)
      if (indexedVocab.translations) {
        vocab.translations = indexedVocab.translations
      }
      if (indexedVocab.examples) {
        vocab.examples = []
        indexedVocab.examples.forEach((exampleIndexed: ExampleIndexed) => {
          vocab.examples?.push({
            token_stream: JSON.parse(exampleIndexed.token_stream) as Array<JPToken>,
            translation: exampleIndexed.translation
          })
        })
      }
      if (indexedVocab.tags) {
        vocab.tags = []
        pendingOps.push(new Promise<boolean>((_resolve, _reject) => {
          this.getTags({ local_ids: indexedVocab.tags }).then((tagQueryResult) => {
            vocab.tags = tagQueryResult.tag_data
            _resolve(true)
          }).catch(err => {
            console.log(err)
            _reject(err)
          })
        }))
      }
      if (indexedVocab.note) {
        vocab.note = indexedVocab.note
      }
      if (indexedVocab.hint) {
        vocab.hint = indexedVocab.hint
      }
      if (indexedVocab.liebiaos) {
        vocab.liebiaos = []
        pendingOps.push(new Promise<boolean>((_resolve, _reject) => {
          this.getLiebiaos({ local_ids: indexedVocab.liebiaos }).then((liebiaoQueryResult) => {
            if (liebiaoQueryResult.liebiao_data) {
              liebiaoQueryResult.liebiao_data.forEach((liebiaoIndexed) => {
                vocab.liebiaos?.push(this.indexedLiebiaoToLiebiao(liebiaoIndexed))
              })
              _resolve(true)
            } else {
              _reject(new Error('indexedVocabToVocab - populating liebiaos - no liebiaos found'))
            }
          }).catch(err => {
            console.log(err)
            _reject(err)
          })
        }))
      }
      if (indexedVocab.audio_file_local_ids) {
        vocab.audio_file_local_ids = indexedVocab.audio_file_local_ids
      }
      Promise.all(pendingOps).then(() => {
        resolve(vocab)
      }).catch(err => {
        console.log(err)
        reject(err)
      })
    })
  }

  private indexedTagToTag (indexedTag: TagIndexed): Tag {
    const tag: Tag = {
      local_id: indexedTag.local_id,
      global_id: indexedTag.global_id,
      synced: Boolean(indexedTag.synced),
      title: indexedTag.title,
      created_at: new Date(indexedTag.created_at).toISOString()
    }
    if (indexedTag.description) tag.description = indexedTag.description
    if (indexedTag.vocabulary_count) tag.vocabulary_count = indexedTag.vocabulary_count
    return tag
  }

  private indexedTagToListedTag (indexedTag: TagIndexed): TagListed {
    const tag: TagListed = {
      local_id: indexedTag.local_id,
      global_id: indexedTag.global_id,
      synced: Boolean(indexedTag.synced),
      title: indexedTag.title,
      created_at: new Date(indexedTag.created_at).toISOString(),
      selected: false,
      actionMenu: false,
      title_searchable: indexedTag.title_searchable,
      visible: false
    }
    if (indexedTag.description) tag.description = indexedTag.description
    if (indexedTag.vocabulary_count) tag.vocabulary_count = indexedTag.vocabulary_count
    return tag
  }

  private indexedLiebiaoToLiebiao (indexedLiebiao: LiebiaoIndexed): Liebiao {
    const liebiao: Liebiao = {
      local_id: indexedLiebiao.local_id,
      global_id: indexedLiebiao.global_id,
      parent_local_id: indexedLiebiao.parent_local_id,
      parent_global_id: indexedLiebiao.parent_global_id,
      depth: indexedLiebiao.depth,
      synced: Boolean(indexedLiebiao.synced),
      title: indexedLiebiao.title,
      title_path: indexedLiebiao.title_path,
      vocabulary_count: indexedLiebiao.vocabulary_count,
      total_quizzed: indexedLiebiao.total_quizzed,
      // path_titles: indexedLiebiao.path_titles,
      created_at: indexedLiebiao.created_at
    }
    if (indexedLiebiao.description) liebiao.description = indexedLiebiao.description
    if (indexedLiebiao.last_quizzed) liebiao.last_quizzed = indexedLiebiao.last_quizzed
    if (indexedLiebiao.do_quiz) liebiao.do_quiz = indexedLiebiao.do_quiz
    return liebiao
  }

  public getMaxUnsyncedDepth (): Promise<number> {
    return new Promise<number>((resolve, reject) => {
      this.liebiaoTable.orderBy('depth').and((liebiao) => liebiao.synced === 0).last().then((lastResult) => {
        if (lastResult) {
          return resolve(lastResult.depth)
        } else {
          resolve(-1)
        }
      }).catch(err => reject(err))
    })
  }

  public getUnsyncedLiebiaos (lastSync: number, targetSync: number, depth: number, limit: number): Promise<Array<LiebiaoSyncItem>> {
    console.log(`getUnsyncedLiebiaos(): depth ${depth}, limit ${limit}, sync_from ${lastSync}, sync_to ${targetSync}`)
    return new Promise<Array<LiebiaoSyncItem>>((resolve, reject) => {
      const results: Array<LiebiaoSyncItem> = []
      this.liebiaoTable.where('touched').above(lastSync).filter((liebiao) => liebiao.synced === 0 && liebiao.depth === depth && liebiao.touched <= targetSync)
        .limit(limit).toArray().then(liebiaoResults => {
          console.log(liebiaoResults)
          liebiaoResults.forEach((liebiaoResult) => {
            results.push({
              local_id: liebiaoResult.local_id,
              global_id: liebiaoResult.global_id,
              touched: liebiaoResult.touched,
              depth: liebiaoResult.depth,
              parent_local_id: liebiaoResult.parent_local_id,
              parent_global_id: liebiaoResult.parent_global_id,
              item: JSON.stringify(liebiaoResult)
            })
          })
          return resolve(results)
        }).catch(err => reject(err))
    })
  }

  public getDeletedLiebiaos (limit: number): Promise<Array<Omit<DeletedIndexed, 'data_type'>>> {
    console.log('getDeletedLiebiaos')
    return new Promise<Array<Omit<DeletedIndexed, 'data_type'>>>((resolve, reject) => {
      const results: Array<Omit<DeletedIndexed, 'data_type'>> = []
      this.deletedTable.where('data_type').equals('liebiaos').limit(limit).sortBy('id').then(deletedLiebiaos => {
        console.log(deletedLiebiaos)
        deletedLiebiaos.forEach((deletedLiebiao) => {
          results.push({
            id: deletedLiebiao.id,
            local_id: deletedLiebiao.local_id,
            global_id: deletedLiebiao.global_id,
            deleted_at: deletedLiebiao.deleted_at
          })
        })
        resolve(results)
      }).catch(err => reject(err))
    })
  }

  public clearDeletedLocalLiebiaos (syncedDeletedLiebiaos: Array<Omit<DeletedIndexed, 'data_type'>>): Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      const deletedIds = map(syncedDeletedLiebiaos, 'local_id')
      this.deletedTable.where('local_id').anyOf(deletedIds).and(liebiaoRecord => liebiaoRecord.data_type === 'liebiaos').delete().then(() => {
        resolve(true)
      }).catch(err => reject(err))
    })
  }

  public syncLocalLiebiaos (syncRes: UpSyncResult): Promise<boolean> {
    console.log('syncLocalLiebiaos')
    console.log(syncRes)
    return new Promise<boolean>((resolve, reject) => {
      of(...syncRes.items).pipe(
        concatMap((liebiaoToSync) => {
          return from(new Promise<boolean>((_resolve, _reject) => {
            this.liebiaoTable.where('local_id').equals(liebiaoToSync.local_id).first().then((storedLiebiao) => {
              if (storedLiebiao) {
                // the local liebiao might have been updated as it was being synced with the server
                const syncValue = Number(storedLiebiao.touched <= liebiaoToSync.touched)
                this.liebiaoTable.update(liebiaoToSync.local_id, { global_id: liebiaoToSync.global_id, synced: syncValue, parent_global_id: liebiaoToSync.parent_global_id }).then(() => {
                  _resolve(true)
                }).catch(err => _reject(err))
              } else {
                throw new Error(`cannot find stored liebiao with local_id: ${liebiaoToSync.local_id}`)
              }
            })
          }))
        })
      ).subscribe({
        complete: () => {
          resolve(true)
        },
        error: err => {
          console.error(err)
          reject(err)
        }
      })
    })
  }

  public hasLocalUnsycedVocabulary (): Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      console.log('hasLocalUnsycedVocabulary')
      this.deletedTable.count().then((recordCount) => {
        if (recordCount > 0) return resolve(true)
      }).catch(err => reject(err))

      const unsycedVocabQuery = this.vocabularyTable.where('synced').equals(0).limit(1).first()
      const unsyncedLiebiaoQuery = this.liebiaoTable.where('synced').equals(0).limit(1).first()
      const unsyncedTagQuery = this.tagTable.where('synced').equals(0).limit(1).first()

      let hasUnsyncedItem = false
      const queryResult = concat(from(unsycedVocabQuery), from(unsyncedLiebiaoQuery), from(unsyncedTagQuery)).pipe(
        filter((val) => val !== undefined),
        take(1)
      ).subscribe({
        next: (val) => {
          if (val !== undefined) hasUnsyncedItem = true
        },
        error: (err) => {
          reject(err)
        },
        complete: () => {
          resolve(hasUnsyncedItem)
          queryResult.unsubscribe()
        }
      })
    })
  }
}

const vocabularyDB = new VocabularyDB()
export default vocabularyDB
