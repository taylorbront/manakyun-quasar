"use strict";
(globalThis["webpackChunkv2_manakyun_webpack"] = globalThis["webpackChunkv2_manakyun_webpack"] || []).push([[278],{

/***/ 20278:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  VocabularyService: () => (/* binding */ VocabularyService)
});

// EXTERNAL MODULE: ./src/services/broadcaster/BroadcasterService.ts
var BroadcasterService = __webpack_require__(67924);
// EXTERNAL MODULE: ./src/router/routes.ts + 12 modules
var routes = __webpack_require__(76510);
// EXTERNAL MODULE: ./node_modules/ajv/dist/2019.js
var _2019 = __webpack_require__(23958);
var _2019_default = /*#__PURE__*/__webpack_require__.n(_2019);
// EXTERNAL MODULE: ./node_modules/ajv-formats/dist/index.js
var dist = __webpack_require__(26471);
var dist_default = /*#__PURE__*/__webpack_require__.n(dist);
;// ./src/exceptions.ts
/* eslint @typescript-eslint/no-explicit-any: 0 */
class ValidationFailed extends Error {
    constructor(messageBag) {
        super('');
        console.log('Validation failed');
        messageBag === null || messageBag === void 0 ? void 0 : messageBag.forEach((errorObj) => {
            console.log(errorObj);
        });
        this.name = 'Validation Failed';
    }
}

// EXTERNAL MODULE: ./src/stores/global-store.ts
var global_store = __webpack_require__(42335);
// EXTERNAL MODULE: ./src/helpers/helpers.ts
var helpers = __webpack_require__(96436);
// EXTERNAL MODULE: ./src/schemas.ts
var schemas = __webpack_require__(9215);
// EXTERNAL MODULE: ./node_modules/dexie/import-wrapper-prod.mjs
var import_wrapper_prod = __webpack_require__(7118);
// EXTERNAL MODULE: ./node_modules/lodash/lodash.js
var lodash = __webpack_require__(43436);
// EXTERNAL MODULE: ./src/applicationSettings.ts
var applicationSettings = __webpack_require__(83128);
;// ./src/services/database/VocabularyDB.ts

// import { from, of, defer, mergeMap, throwError, retry } from 'rxjs'



// a parial liebiao with local_id removed
class VocabularyDB extends import_wrapper_prod/* default */.Ay {
    constructor() {
        super('VocabularyDB');
        this.dbVersion = 1;
        this.version(this.dbVersion).stores({
            vocabularyTable: `++local_id, global_id, head.text_searchable_kanji_only, head.text_searchable_kana_only,
       *variants.text_searchable_kanji_only, *variants.text_searchable_kana_only, touched,
       status, *examples.text_searchable_kanji_only, *examples.text_searchable_kana_only, *examples.translation_searchable,
       *translations.text_searchable, created_at,
       tags.id, postags.id, note.text_searchable, hint.text_searchable, *liebiaos.id, synced, deleted`,
            audioTable: '++id',
            liebiaoTable: '++local_id, global_id, synced, deleted, touched, title_searchable, created_at, depth',
            tagTable: '++id, global_id, synced, deleted, touched, title_searchable, created_at',
            postagTable: '&id, title_searchable'
        });
        this.open().catch((err) => {
            console.log('Dexie openDB Error:');
            console.log(err);
        });
    }
    /*   db.on("populate", function() {
      // Init your DB with some default statuses:
      db.statuses.add({id: 1, name: "opened", openess: true});
      db.statuses.add({id: 2, name: "closed", openess: false});
      db.statuses.add({id: 3, name: "resolved", openess: false});
      db.statuses.add({id: 4, name: "wontfix", openess: false});
  }); */
    clearDB() {
        return new Promise((resolve) => {
            this.audioTable.clear().then(() => {
                this.vocabularyTable.clear().then(() => {
                    this.liebiaoTable.clear().then(() => {
                        this.tagTable.clear().then(() => {
                            this.postagTable.clear().then(() => {
                                resolve(true);
                            });
                        });
                    });
                });
            });
        });
    }
    putAudio(audioData) {
        // console.log('vocabularyDB::putAudio')
        return new Promise((resolve, reject) => {
            this.audioTable.put(audioData).then(() => {
                // console.log('vocabularyDB::putAudio resolved')
                resolve(true);
            }).catch((err) => {
                // console.log('vocabularyDB::putAudio rejected')
                reject(err);
            });
        });
    }
    getAudio(audioID) {
        return new Promise((resolve) => {
            this.audioTable.get({ id: audioID }).then((audioDataResult) => {
                if (audioDataResult)
                    resolve(audioDataResult);
                else
                    throw new Error(`AudioID [${audioID}] not found`);
            });
        });
    }
    addVocabularies(vocab) {
        return new Promise((resolve, reject) => {
            this.vocabularyTable.bulkAdd(vocab).then(() => resolve(true)).catch((err) => {
                reject(err);
            });
        });
    }
    addLiebiaos(liebiaos) {
        return new Promise((resolve, reject) => {
            this.liebiaoTable.bulkAdd(liebiaos, { allKeys: true }).then((insertedKeys) => resolve(insertedKeys)).catch((err) => reject(err));
        });
    }
    deleteLiebiaoBranch(liebiaoBranch) {
        return new Promise((resolve, reject) => {
            const liebiaoIds = this.getDescendentLocalIds(liebiaoBranch);
            const updateData = [];
            liebiaoIds.forEach(liebiaoId => {
                updateData.push({
                    key: liebiaoId,
                    changes: { deleted: 1 }
                });
            });
            this.liebiaoTable.bulkUpdate(updateData).then(() => {
                resolve(true);
            }).catch(err => {
                reject(err);
            });
        });
    }
    getDescendentLocalIds(branchData) {
        let ids = [branchData.local_id];
        if (branchData.children) {
            branchData.children.forEach(child => {
                ids = ids.concat(this.getDescendentLocalIds(child));
            });
        }
        return ids;
    }
    putTag(tag) {
        return new Promise((resolve, reject) => {
            this.tagTable.put(tag).then(() => resolve(true)).catch((err) => reject(err));
        });
    }
    getTagById(tagId) {
        return new Promise((resolve, reject) => {
            this.tagTable.get(tagId).then((result) => {
                if (result === undefined) {
                    reject();
                }
                else {
                    const tagResult = this.indexedTagToTag(result);
                    resolve(tagResult);
                }
            }).catch((err) => reject(err));
        });
    }
    getPosTagById(postagId) {
        return new Promise((resolve, reject) => {
            this.postagTable.get(postagId).then((result) => {
                if (result === undefined) {
                    reject();
                }
                else {
                    const postTagResult = result;
                    resolve(postTagResult);
                }
            }).catch((err) => reject(err));
        });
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
    getPostagCount() {
        return new Promise((resolve, reject) => {
            this.postagTable.count().then((result) => resolve(result)).catch((err) => reject(err));
        });
    }
    putPostag(posTag) {
        return new Promise((resolve, reject) => {
            this.postagTable.put(posTag).then(() => resolve(true)).catch((err) => reject(err));
        });
    }
    getVocabulary(queryParams) {
        console.log('getVocabulary!');
        return new Promise((resolve, reject) => {
            const pendingOps = [];
            this.vocabularyTable.count().then(size => {
                const vocabQuery = this.vocabularyTable.orderBy('created_at');
                if (queryParams.sort_order === 'desc') {
                    vocabQuery.reverse();
                }
                vocabQuery.offset(queryParams.page * queryParams.page_size).limit(queryParams.page_size).toArray()
                    .then((result) => {
                    // console.log('fetched result:')
                    // console.log(result)
                    const vocabs = [];
                    result.forEach((vocabSearchable) => {
                        pendingOps.push(new Promise((resolve, reject) => {
                            this.indexedVocabToVocab(vocabSearchable).then((vocab) => {
                                vocabs.push(vocab);
                                resolve(true);
                            }).catch(err => reject(err));
                        }));
                    });
                    const vocabularyQueryResult = {
                        query_result: {
                            total: size,
                            taken: result.length,
                            page: queryParams.page
                        },
                        vocabulary_data: vocabs
                    };
                    Promise.allSettled(pendingOps).then(() => {
                        /* setTimeout(() => {
                          resolve(vocabularyQueryResult)
                        }, 3000) */
                        resolve(vocabularyQueryResult);
                    }).catch(err => reject(err));
                }).catch(err => {
                    console.log(err);
                    reject(err);
                });
            });
        });
    }
    liebaioIndexedToLiebiaoDataNode(indexedLiebiao) {
        var _a, _b;
        const liebiaoListed = {
            global_id: indexedLiebiao.global_id,
            local_id: indexedLiebiao.local_id,
            synced: indexedLiebiao.synced,
            title: indexedLiebiao.title,
            created_at: new Date(indexedLiebiao.created_at).toLocaleDateString(),
            // path_titles: indexedLiebiao.path_titles,
            depth: indexedLiebiao.depth,
            title_searchable: (0,helpers/* makeSearchableText */.Id)(indexedLiebiao.title),
            selected: false,
            leaves_selected: 0,
            disabled: false,
            actionMenu: false,
            children: [],
            parent: null,
            parent_id: (_a = indexedLiebiao.parent_id) !== null && _a !== void 0 ? _a : 0,
            description: (_b = indexedLiebiao.description) !== null && _b !== void 0 ? _b : '',
            do_quiz: indexedLiebiao.do_quiz === undefined ? applicationSettings/* LIEBIAO_DO_QUIZ_DEFAULT */._Z : indexedLiebiao.do_quiz
        };
        return liebiaoListed;
    }
    updateLiebiaos(liebiaoUpsertDatas) {
        return new Promise((resolve, reject) => {
            console.log('data changes:');
            console.log(liebiaoUpsertDatas);
            const liebiaoCount = liebiaoUpsertDatas.length;
            this.liebiaoTable.bulkUpdate(liebiaoUpsertDatas).then((val) => {
                console.log('liebiao updated!');
                val === liebiaoCount ? resolve(true) : reject(new Error('VocabularyDB::updateLiebiaos() - Some liebiaos were not updated'));
            }).catch(err => {
                reject(new Error(err));
            });
        });
    }
    getLiebiaos(liebiaoQueryParams, getDeleted = false) {
        return new Promise((resolve, reject) => {
            const liebiaoQueryResult = { query_result: { taken: 0, page: 0, total: 0 } };
            this.liebiaoTable.where('deleted').equals(+getDeleted).count().then(size => {
                if (liebiaoQueryParams.query_tree) {
                    const liebiaoTree = [];
                    const liebiaoNodeMap = new Map();
                    this.liebiaoTable.where('deleted').equals(+getDeleted).toArray().then((result) => {
                        if (liebiaoQueryParams.query_tree)
                            result = (0,lodash.orderBy)(result, ['depth', liebiaoQueryParams.query_tree.sort_column], ['asc', liebiaoQueryParams.query_tree.sort_order]);
                        result.forEach((indexedLiebiao) => {
                            liebiaoQueryResult.query_result.taken++;
                            const newLiebiaoNode = this.liebaioIndexedToLiebiaoDataNode(indexedLiebiao);
                            liebiaoNodeMap.set(indexedLiebiao.local_id, newLiebiaoNode);
                            if (indexedLiebiao.depth === 0) {
                                liebiaoTree.push(newLiebiaoNode); // this object ref assignment is deliberate
                            }
                            else {
                                if (!newLiebiaoNode.parent_id)
                                    return reject(new Error('liebiao child node missing parent_id'));
                                const parentNodeRef = liebiaoNodeMap.get(newLiebiaoNode.parent_id);
                                if (parentNodeRef === undefined)
                                    return reject(new Error('liebiao parent node not found'));
                                newLiebiaoNode.parent = parentNodeRef;
                                parentNodeRef.children.push(newLiebiaoNode);
                            }
                        });
                        liebiaoQueryResult.query_result.total = liebiaoQueryResult.query_result.taken;
                        liebiaoQueryResult.liebiao_tree = liebiaoTree;
                        resolve(liebiaoQueryResult);
                    }).catch(err => console.error(err));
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
                }
                else if (liebiaoQueryParams.query_page) {
                    const whereQuery = { deleted: +getDeleted };
                    if (liebiaoQueryParams.query_page.title) {
                        whereQuery.title_searchable = (0,helpers/* makeSearchableText */.Id)(liebiaoQueryParams.query_page.title);
                    }
                    if (liebiaoQueryParams.query_page.parent_id) {
                        whereQuery.parent_id = liebiaoQueryParams.query_page.parent_id;
                    }
                    this.liebiaoTable.where(whereQuery).offset(liebiaoQueryParams.query_page.page * liebiaoQueryParams.query_page.page_size).limit(liebiaoQueryParams.query_page.page_size).toArray()
                        .then((liebiaoResults) => {
                        var _a, _b;
                        liebiaoQueryResult.query_result = {
                            total: size,
                            page: (_b = (_a = liebiaoQueryParams.query_page) === null || _a === void 0 ? void 0 : _a.page) !== null && _b !== void 0 ? _b : 0,
                            taken: liebiaoResults.length
                        };
                        liebiaoQueryResult.liebiao_data = liebiaoResults;
                        resolve(liebiaoQueryResult);
                    }).catch(err => reject(err));
                }
                else if (liebiaoQueryParams.local_ids) {
                    this.liebiaoTable.bulkGet(liebiaoQueryParams.local_ids).then((liebiaoResults) => {
                        var _a, _b;
                        if (!liebiaoResults)
                            return reject(new Error('liebiaoTable bulkGet failed'));
                        const liebiaoResultsSafe = liebiaoResults.filter(function (element) {
                            return element !== undefined;
                        });
                        liebiaoQueryResult.query_result = {
                            total: size,
                            page: (_b = (_a = liebiaoQueryParams.query_page) === null || _a === void 0 ? void 0 : _a.page) !== null && _b !== void 0 ? _b : 0,
                            taken: liebiaoResults.length
                        };
                        liebiaoQueryResult.liebiao_data = liebiaoResultsSafe;
                        resolve(liebiaoQueryResult);
                    });
                }
                else {
                    reject('Invalid liebiao query params');
                }
            }).catch(err => reject(err));
        });
    }
    getTags(queryParams) {
        return new Promise((resolve, reject) => {
            this.tagTable.count().then(size => {
                this.tagTable.offset(queryParams.page * queryParams.page_size).limit(queryParams.page_size).toArray()
                    .then((tagResults) => {
                    const tags = [];
                    tagResults.forEach((indexedTag) => {
                        tags.push(this.indexedTagToTag(indexedTag));
                    });
                    const tagPageResults = {
                        query_result: {
                            total: size,
                            page: queryParams.page,
                            taken: tagResults.length
                        },
                        tag_data: tags
                    };
                    resolve(tagPageResults);
                }).catch(err => reject(err));
            }).catch(err => reject(err));
        });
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
    indexedVocabToVocab(indexedVocab) {
        return new Promise((resolve, reject) => {
            const vocab = {
                global_id: indexedVocab.global_id,
                synced: indexedVocab.synced,
                local_id: indexedVocab.local_id,
                head: { sent_id: indexedVocab.head.sent_id, text_raw: indexedVocab.head.text_raw },
                created_at: new Date(indexedVocab.created_at).toISOString(),
                status: indexedVocab.status,
                selected: false
            };
            const pendingOps = [];
            if (indexedVocab.variants) {
                vocab.variants = [];
                indexedVocab.variants.forEach((variant) => {
                    var _a;
                    (_a = vocab.variants) === null || _a === void 0 ? void 0 : _a.push({
                        sent_id: variant.sent_id,
                        text_raw: variant.text_raw
                    });
                });
            }
            if (indexedVocab.status)
                vocab.status = indexedVocab.status;
            if (indexedVocab.last_quiz)
                vocab.last_quiz = indexedVocab.last_quiz;
            if (indexedVocab.audio_files)
                vocab.audio_files = indexedVocab.audio_files;
            if (indexedVocab.postags) {
                vocab.postags = [];
                indexedVocab.postags.forEach((postagID) => {
                    pendingOps.push(new Promise((resolve, reject) => {
                        this.getPosTagById(postagID).then((posTag) => {
                            if (vocab.postags)
                                vocab.postags.push(posTag);
                            resolve(true);
                        }).catch(err => {
                            console.log(err);
                            reject(err);
                        });
                    }));
                });
            }
            if (indexedVocab.no_quiz)
                vocab.no_quiz = indexedVocab.no_quiz;
            // if (indexedVocab.selected) vocab.selected = ref(indexedVocab.selected)
            if (indexedVocab.translations) {
                vocab.translations = [];
                indexedVocab.translations.forEach((translation) => {
                    var _a;
                    (_a = vocab.translations) === null || _a === void 0 ? void 0 : _a.push({
                        sent_id: translation.sent_id,
                        text_raw: translation.text_raw
                    });
                });
            }
            if (indexedVocab.examples) {
                vocab.examples = [];
                indexedVocab.examples.forEach((example) => {
                    var _a;
                    (_a = vocab.examples) === null || _a === void 0 ? void 0 : _a.push({
                        sent_id: example.sent_id,
                        text_raw: example.text_raw,
                        translation_raw: example.translation_raw
                    });
                });
            }
            if (indexedVocab.tags) {
                vocab.tags = [];
                indexedVocab.tags.forEach((tagId) => {
                    pendingOps.push(new Promise((resolve, reject) => {
                        this.getTagById(tagId).then((tag) => {
                            if (vocab.tags)
                                vocab.tags.push(tag);
                            resolve(true);
                        }).catch(err => {
                            console.log(err);
                            reject(err);
                        });
                    }));
                });
            }
            if (indexedVocab.note) {
                vocab.note = {
                    sent_id: indexedVocab.note.sent_id,
                    text_raw: indexedVocab.note.text_raw
                };
            }
            if (indexedVocab.hint) {
                vocab.hint = {
                    sent_id: indexedVocab.hint.sent_id,
                    text_raw: indexedVocab.hint.text_raw
                };
            }
            if (indexedVocab.liebiaos) {
                /*         vocab.liebiaos = []
                indexedVocab.liebiaos.forEach((liebiaoID: number) => {
                  pendingOps.push(new Promise<boolean>((resolve, reject) => {
                    this.getLiebiaoById(liebiaoID).then((liebiao: Liebiao) => {
                      if (vocab.liebiaos) vocab.liebiaos.push(liebiao)
                      resolve(true)
                    }).catch(err => {
                      console.log(err)
                      reject(err)
                    })
                  }))
                }) */
            }
            Promise.all(pendingOps).then(() => {
                resolve(vocab);
            }).catch(err => {
                console.log(err);
                reject(err);
            });
        });
    }
    indexedTagToTag(indexedTag) {
        const tag = {
            id: indexedTag.id,
            global_id: indexedTag.global_id,
            local_id: indexedTag.local_id,
            synced: indexedTag.synced,
            title: indexedTag.title,
            created_at: new Date(indexedTag.created_at).toISOString()
        };
        if (indexedTag.description)
            tag.description = indexedTag.description;
        if (indexedTag.vocabulary_count)
            tag.vocabulary_count = indexedTag.vocabulary_count;
        return tag;
    }
    indexedLiebiaoToLiebiao(indexedLiebiao) {
        const liebiao = {
            local_id: indexedLiebiao.local_id,
            global_id: indexedLiebiao.global_id,
            parent_id: indexedLiebiao.parent_id,
            depth: indexedLiebiao.depth,
            synced: indexedLiebiao.synced,
            title: indexedLiebiao.title,
            vocabulary_count: indexedLiebiao.vocabulary_count,
            total_quizzed: indexedLiebiao.total_quizzed,
            // path_titles: indexedLiebiao.path_titles,
            created_at: new Date(indexedLiebiao.created_at).toISOString()
        };
        if (indexedLiebiao.description)
            indexedLiebiao.description = liebiao.description;
        if (indexedLiebiao.parent_id)
            indexedLiebiao.parent_id = liebiao.parent_id;
        if (indexedLiebiao.last_quizzed)
            indexedLiebiao.last_quizzed = liebiao.last_quizzed;
        return liebiao;
    }
    hasLocalUnsyncedVocab() {
        return new Promise((resolve, reject) => {
            this.vocabularyTable.where('is_tent').equals(1).limit(1).count().then((count) => {
                resolve(count > 0);
            }).catch(err => {
                console.log(err);
                reject(err);
            });
        });
    }
}
const vocabularyDB = new VocabularyDB();
/* harmony default export */ const database_VocabularyDB = (vocabularyDB);

;// ./src/services/vocabulary/VocabularyService.ts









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
};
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
};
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
};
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
};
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
};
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
};
let theAJV = null;
let vocabularyRequestResultsValidator = null;
let liebiaoRequestResultsValidator = null;
let tagRequestResultsValidator = null;
let posTagRequestResultsValidator = null;
let furiganafyResultsValidator = null;
let vocabSuggResultsValidator = null;
if (true) {
    theAJV = new (_2019_default())({ allErrors: true, schemas: [schemas/* schemaDictionaryGloss */.Wu, schemas/* schemaVocabularySuggestion */.oi, schemas/* schemaDictionarySense */.oV, schemas/* schemaDictionaryKanji */.jn, schemas/* schemaDictionaryReading */.Ai, vocabSuggResultsSchema, schemas/* schemaDictionaryWord */.iZ, schemas/* schemaLiebiaoIndexed */._n, schemas/* schemaLiebiaoTree */.vr, furiganafyResultSchema, vocabularyRequestResultsSchema, schemas/* schemaVocabulary */._D, schemas/* schemaIndexedVocabulary */.pV, schemas/* schemaPosTag */.oD, schemas/* schemaLiebiao */.Dj, schemas/* schemaTag */.Uo, liebiaoRequestResultsSchema, tagRequestResultsSchema, posTagQueryResultsSchema] });
    dist_default()(theAJV);
    vocabularyRequestResultsValidator = theAJV.getSchema('manakyun/schemas/vocabularyRequestResults');
    liebiaoRequestResultsValidator = theAJV.getSchema('manakyun/schemas/liebiaoRequestResults');
    tagRequestResultsValidator = theAJV.getSchema('manakyun/schemas/tagRequestResults');
    posTagRequestResultsValidator = theAJV.getSchema('manakyun/schemas/posTagRequestResults');
    furiganafyResultsValidator = theAJV.getSchema('manakyun/schemas/furiganafyResults');
    vocabSuggResultsValidator = theAJV.getSchema('manakyun/schemas/vocabSuggResults');
}
class VocabularyService {
    constructor(httpService, broadcasterService, offlineService) {
        this.httpService = httpService;
        this.broadcasterService = broadcasterService;
        this.globalStore = (0,global_store/* useGlobalStore */.o)();
        this.offlineService = offlineService;
    }
    getVocabulary(vocabQueryParams) {
        return new Promise((resolve, reject) => {
            database_VocabularyDB.getVocabulary(vocabQueryParams).then((result) => {
                resolve(result);
            }).catch(err => {
                reject(err);
            });
        });
    }
    updateLiebiaos(liebiaoUpsertDatas) {
        return new Promise((resolve, reject) => {
            database_VocabularyDB.updateLiebiaos(liebiaoUpsertDatas).then(() => resolve(true))
                .catch(err => reject(err));
        });
    }
    addLiebiaos(newLiebiaoDatas) {
        return new Promise((resolve, reject) => {
            const upsertLiabiaoIndexedDatas = [];
            newLiebiaoDatas.forEach(newLiebiaoData => {
                var _a;
                const liebiaoIndexed = {
                    global_id: 0,
                    synced: false,
                    title: newLiebiaoData.title,
                    created_at: Date.now(),
                    // path_titles: newLiebiaoData.path_titles,
                    vocabulary_count: 0,
                    total_quizzed: 0,
                    parent_id: (_a = newLiebiaoData.parent_id) !== null && _a !== void 0 ? _a : 0,
                    description: newLiebiaoData.description,
                    last_quizzed: 0,
                    do_quiz: newLiebiaoData.do_quiz,
                    title_searchable: (0,helpers/* makeSearchableText */.Id)(newLiebiaoData.title),
                    deleted: 0,
                    touched: Date.now(),
                    depth: newLiebiaoData.depth
                };
                upsertLiabiaoIndexedDatas.push(liebiaoIndexed);
            });
            database_VocabularyDB.addLiebiaos(upsertLiabiaoIndexedDatas).then((insertedKeys) => {
                database_VocabularyDB.getLiebiaos({ local_ids: insertedKeys }).then((liebiaoQueryResult) => {
                    if (!liebiaoQueryResult.liebiao_data)
                        return reject('putLiebiaos - query failed');
                    this.broadcasterService.broadcastMessage(BroadcasterService/* BROADCAST_CHANNELS */.x.LIEBIAOS, { timestamp: Date.now() });
                    resolve(liebiaoQueryResult.liebiao_data);
                }).catch(err => reject(err));
            }).catch(err => reject(err));
        });
    }
    getLiebiaos(liebiaoQueryParams) {
        return new Promise((resolve, reject) => {
            if (!liebiaoQueryParams.query_page && !liebiaoQueryParams.query_tree)
                return reject(new Error('getLiebiaos: No query params specified'));
            database_VocabularyDB.getLiebiaos(liebiaoQueryParams).then((result) => {
                resolve(result);
            }).catch(err => {
                reject(err);
            });
        });
    }
    deleteLiebiaos(liebiaos) {
        return new Promise((resolve, reject) => {
            let rejected = false;
            liebiaos.forEach((liebiaoBranch) => {
                database_VocabularyDB.deleteLiebiaoBranch(liebiaoBranch).catch(err => {
                    reject(err);
                    rejected = true;
                });
            });
            if (rejected)
                return;
            resolve(true);
        });
    }
    /*   private newVocabDataToIndexedVocabData (newVocabData: VocabularyData): Promise<VocabularyIndexed> {
      console.log('newVocabDataToIndexedVocabData')
      return new Promise<VocabularyIndexed>((resolve, reject) => {
        if (!this.offlineService) throw new Error('Offline service not available')
        const newHead: CJKSentenceIndexed = {
          sent_id: 0,
          text_raw: newVocabData.head,
          text_searchable_kanji_only: makeSearchableTextKanjiOnly(newVocabData.head),
          text_searchable_kana_only: makeSearchableTextKanaOnly(newVocabData.head)
        }
        this.offlineService.databaseService.generateTentIdSafe('vocabulary').then((tentVocabID: number) => {
          const nowDate = new Date()
          const indexedVocab: VocabularyIndexed = {
            vocab_id: tentVocabID,
            is_tent: true,
            created_at_ts: nowDate.getTime(),
            head: newHead,
            status: newVocabData.status,
            deleted: false
          }
          if (newVocabData.variants) {
            const newVariants: Array<CJKSentenceIndexed> = []
            newVocabData.variants.forEach((newVariant: string) => {
              newVariants.push({
                sent_id: 0,
                text_raw: newVariant,
                text_searchable_kanji_only: makeSearchableTextKanjiOnly(newVariant),
                text_searchable_kana_only: makeSearchableTextKanaOnly(newVariant)
              })
            })
            indexedVocab.variants = newVariants
          }
          if (newVocabData.audio_file) {
            indexedVocab.audio_file = {
              vocab_id: tentVocabID,
              file_name: newVocabData.audio_file.name
            }
          }
          resolve(indexedVocab)
        }).catch(err => {
          reject(err)
        })
      })
    } */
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
    /*   private requestVocabulary_Online (vocabPageRequest: VocabularyRequestData): Promise<VocabularyRequestResult> {
      console.log('requestVocabulary_Online')
      return this.requestVocabulary_Server(vocabPageRequest)
    }
  
    private requestVocabulary_Server (vocabReq: VocabularyRequestData): Promise<VocabularyRequestResult> {
      console.log('requestVocabulary_Server')
      const vocabFormData = this.makeVocabRequestFormData(vocabReq)
      return new Promise<VocabularyRequestResult>((resolve, reject) => {
        this.httpService.postWithRetry<FormData, VocabularyRequestResult>(API_VOCABULARY_INDEX, vocabFormData).then((response) => {
          if (process.env.DEBUGGING) {
            if (vocabularyRequestResultsValidator) {
              if (!vocabularyRequestResultsValidator(response)) {
                throw new ValidationFailed(vocabularyRequestResultsValidator.errors)
              }
            } else {
              throw new Error('vocabularyRequestResultsValidator missing!')
            }
          }
          console.log('got from server!')
          console.log(response)
          resolve(response)
        }).catch((error) => {
          reject(error)
        })
      })
    } */
    // store vocab that was created on server
    /*   private storeIndexedVocab_Local (vocabReq: Array<VocabularyIndexed>): Promise<boolean> {
      const requestOps: Array<Promise<boolean>> = []
      vocabReq.forEach((vocab: VocabularyIndexed) => {
        if (!this.offlineService) return Promise.reject('Offline service not available')
        requestOps.push(this.offlineService.databaseService.putVocabulary(vocab))
      })
      return new Promise<boolean>((resolve, reject) => {
        Promise.all(requestOps).then(() => resolve(true)).catch((err) => reject(err))
      })
    } */
    // store new vocab created on client
    /*   private storeNewVocab_Local (vocabReq: Array<VocabularyData>): Promise<boolean> {
      const requestOps: Array<Promise<boolean>> = []
      vocabReq.forEach((vocab: VocabularyData) => {
        const op = new Promise<boolean>((resolve, reject) => {
          this.newVocabDataToIndexedVocabData(vocab).then((vocab: VocabularyIndexed) => {
            databaseService.putVocabulary(vocab).then((val) => {
              resolve(val)
            })
          })
        })
        requestOps.push(op)
      })
      return new Promise<boolean>((resolve, reject) => {
        console.log('ops complete')
        Promise.all(requestOps).then(() => resolve(true)).catch((err) => reject(err))
      })
    }
   */
    /*   public requestPosTags (posTagReq: PosTagRequestData): Promise<PosTagRequestResult> {
      return new Promise((resolve, reject) => {
        this.httpService.postWithRetry<PosTagRequestData, PosTagRequestResult>(API_POSTAGS_INDEX, posTagReq).then((response) => {
          if (process.env.DEBUGGING) {
            if (posTagRequestResultsValidator) {
              if (!posTagRequestResultsValidator(response)) {
                throw new ValidationFailed(posTagRequestResultsValidator.errors)
              }
            } else {
              throw new Error('posTagRequestResultsValidator missing!')
            }
          }
          resolve(response)
        }).catch((error) => {
          reject(error)
        })
      })
    } */
    /*
    tokens: Array<JPToken>
    jpInput: string
    rubyResult: string
    kanaResult?: string
    category: CJKComposition
    */
    furiganafy(furiganaRequest) {
        if (this.globalStore.hasLocalOrInternetConnection)
            return this.furiganafy_Online(furiganaRequest);
        else
            return this.furiganafy_Offline(furiganaRequest);
    }
    furiganafy_Online(furiganaRequest) {
        return new Promise((resolve, reject) => {
            if (furiganaRequest.furiganaType === 'empty') {
                const jpTokens = [];
                const result = {
                    tokenStream: { tokens: jpTokens, jpInput: furiganaRequest.jpText, rubyResult: '', category: 'unknown' }
                };
                return resolve(result);
            }
            this.httpService.postWithRetry(routes/* ROUTES */.bw.PUB_KUROMOJI_FURIGANAFY, { jpText: furiganaRequest.jpText, furiganaType: 'hiragana' }).then((response) => {
                if (true) {
                    if (furiganafyResultsValidator) {
                        if (!furiganafyResultsValidator(response)) {
                            throw new ValidationFailed(furiganafyResultsValidator.errors);
                        }
                    }
                    else {
                        throw new Error('furiganafyResultsValidator missing!');
                    }
                }
                resolve(response);
            }).catch((error) => {
                reject(error);
            });
        });
    }
    furiganafy_Offline(furiganaRequest) {
        return new Promise((resolve, reject) => {
            const jpTokens = [];
            const result = {
                tokenStream: { tokens: jpTokens, jpInput: furiganaRequest.jpText, rubyResult: '', category: 'unknown' }
            };
            return resolve(result);
        });
    }
    getVocabularySuggestions(vocabSugReq) {
        console.log('getVocabularySuggestions');
        if (this.globalStore.hasLocalOrInternetConnection)
            return this.getVocabularySuggestions_Online(vocabSugReq);
        else
            return this.getVocabularySuggestions_Offline(vocabSugReq);
    }
    getVocabularySuggestions_Online(vocabSugReq) {
        console.log('getVocabularySuggestions_Online');
        return new Promise((resolve, reject) => {
            this.httpService.postWithRetry(routes/* ROUTES */.bw.PUB_DICT_VOCAB_SUGGESTIONS, vocabSugReq).then((response) => {
                if (true) {
                    if (vocabSuggResultsValidator) {
                        if (!vocabSuggResultsValidator(response)) {
                            throw new ValidationFailed(vocabSuggResultsValidator.errors);
                        }
                    }
                    else {
                        throw new Error('vocabSuggResultsValidator missing!');
                    }
                }
                resolve(response);
            }).catch((error) => {
                reject(error);
            });
        });
    }
    getVocabularySuggestions_Offline(vocabSugReq) {
        return new Promise((resolve, reject) => {
            if (this.offlineService === null)
                throw new Error('getVocabularySuggestions_Offline: offline service is null');
            this.offlineService.dictionaryDB.getVocabularySuggestions(vocabSugReq).then((response) => {
                resolve(response);
            }).catch(err => reject(err));
        });
    }
    downloadVocabularySuggestions() {
        return new Promise((resolve, reject) => {
            console.log('placeholder');
        });
    }
}


/***/ })

}]);
//# sourceMappingURL=278.js.map