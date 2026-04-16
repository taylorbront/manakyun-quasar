"use strict";
(globalThis["webpackChunkv2_manakyun_webpack"] = globalThis["webpackChunkv2_manakyun_webpack"] || []).push([[929],{

/***/ 4929:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  OfflineService: () => (/* binding */ OfflineService)
});

// EXTERNAL MODULE: ./src/stores/global-store.ts
var global_store = __webpack_require__(42335);
// EXTERNAL MODULE: ./src/applicationSettings.ts
var applicationSettings = __webpack_require__(83128);
// EXTERNAL MODULE: ./src/router/routes.ts + 12 modules
var routes = __webpack_require__(76510);
// EXTERNAL MODULE: ./node_modules/rxjs/dist/esm5/internal/Subject.js + 1 modules
var Subject = __webpack_require__(7166);
// EXTERNAL MODULE: ./node_modules/rxjs/dist/esm5/internal/observable/from.js + 9 modules
var from = __webpack_require__(40059);
// EXTERNAL MODULE: ./node_modules/rxjs/dist/esm5/internal/observable/defer.js
var defer = __webpack_require__(77677);
// EXTERNAL MODULE: ./node_modules/rxjs/dist/esm5/internal/operators/retry.js
var retry = __webpack_require__(41599);
// EXTERNAL MODULE: ./node_modules/rxjs/dist/esm5/internal/observable/of.js
var of = __webpack_require__(2552);
// EXTERNAL MODULE: ./node_modules/rxjs/dist/esm5/internal/observable/empty.js
var empty = __webpack_require__(29572);
// EXTERNAL MODULE: ./node_modules/rxjs/dist/esm5/internal/operators/repeat.js
var repeat = __webpack_require__(95086);
// EXTERNAL MODULE: ./node_modules/rxjs/dist/esm5/internal/operators/concatMap.js
var concatMap = __webpack_require__(83587);
// EXTERNAL MODULE: ./node_modules/rxjs/dist/esm5/internal/operators/switchMap.js
var switchMap = __webpack_require__(4611);
// EXTERNAL MODULE: ./node_modules/pinia/dist/pinia.mjs + 1 modules
var pinia = __webpack_require__(15679);
// EXTERNAL MODULE: ./node_modules/ajv/dist/ajv.js
var ajv = __webpack_require__(84951);
var ajv_default = /*#__PURE__*/__webpack_require__.n(ajv);
// EXTERNAL MODULE: ./node_modules/ajv-formats/dist/index.js
var dist = __webpack_require__(26471);
var dist_default = /*#__PURE__*/__webpack_require__.n(dist);
// EXTERNAL MODULE: ./src/schemas.ts
var schemas = __webpack_require__(9215);
// EXTERNAL MODULE: ./node_modules/dexie/import-wrapper-prod.mjs
var import_wrapper_prod = __webpack_require__(7118);
// EXTERNAL MODULE: ./node_modules/rxjs/dist/esm5/internal/observable/range.js
var range = __webpack_require__(27068);
// EXTERNAL MODULE: ./src/boot/init.ts + 5 modules
var init = __webpack_require__(40956);
// EXTERNAL MODULE: ./src/helpers/helpers.ts
var helpers = __webpack_require__(96436);
// EXTERNAL MODULE: ./node_modules/lodash/map.js
var map = __webpack_require__(6823);
var map_default = /*#__PURE__*/__webpack_require__.n(map);
;// ./src/services/database/DictionaryDB.ts






class DictionaryDB extends import_wrapper_prod/* default */.Ay {
    constructor() {
        super('DictionaryDB');
        this.dbVersion = 1;
        this.latestDictionaryVersion = 0;
        this.httpService = init.httpService;
        this.tableMetaDataIsLoaded = false;
        // private globalStore: ReturnType<typeof useGlobalStore>
        this.downloadableTableMeta = {
            kanjiSearchTerms: { max_count: 0, current_count: 0, max_id: 0, current_id: 0 },
            kanjisToSuggestions: { max_count: 0, current_count: 0, max_id: 0, current_id: 0 },
            readingSearchTerms: { max_count: 0, current_count: 0, max_id: 0, current_id: 0 },
            readingsToSuggestions: { max_count: 0, current_count: 0, max_id: 0, current_id: 0 },
            vocabularySuggestions: { max_count: 0, current_count: 0, max_id: 0, current_id: 0 },
            compactEntries: { max_count: 0, current_count: 0, max_id: 0, current_id: 0 }
        };
        // this.globalStore = useGlobalStore()
        this.version(this.dbVersion).stores({
            kanjiSearchTerms: '&kanji_uid, binary_reduced',
            kanjisToSuggestions: '&ks_id, kanji_uid',
            readingSearchTerms: '&reading_uid, binary_reduced',
            readingsToSuggestions: '&rs_id, reading_uid',
            vocabularySuggestions: '&sense_uid',
            compactEntries: '&entry_uid'
        });
        this.open().catch((err) => {
            console.log('Dexie open DictionaryDB Error:');
            console.error(err);
        });
    }
    loadTableMetaData() {
        console.log('loadTableMetaData');
        if (this.tableMetaDataIsLoaded)
            return Promise.resolve(true);
        return new Promise((resolve, reject) => {
            this.getLatestDictionaryVersion().then(() => {
                this.loadTableServerMeta().then(() => {
                    this.loadTableLocalMeta().then(() => {
                        this.tableMetaDataIsLoaded = true;
                        resolve(true);
                    }).catch(err => reject(err));
                }).catch(err => reject(err));
            }).catch(err => reject(err));
        });
    }
    // call this from the offline settings page
    getLatestDictionaryVersion() {
        console.log('getLatestDictionaryVersion');
        if (this.latestDictionaryVersion > 0)
            return Promise.resolve(this.latestDictionaryVersion);
        return new Promise((resolve, reject) => {
            this.httpService.postWithRetry(routes/* ROUTES */.bw.API_OFFLINE_DICTIONARY_VERSION).then((response) => {
                this.latestDictionaryVersion = response.version;
                resolve(this.latestDictionaryVersion);
            }).catch(err => reject(err));
        });
    }
    loadTableServerMeta() {
        console.log('loadTableServerMeta');
        if (this.downloadableTableMeta.kanjiSearchTerms.max_count > 0)
            return Promise.resolve(true);
        return new Promise((resolve, reject) => {
            this.getLatestDictionaryVersion().then((latestVersion) => {
                this.httpService.postWithRetry(routes/* ROUTES */.bw.API_OFFLINE_DICTIONARY_RECORD_COUNTS, { dictionary_version: latestVersion }).then((response) => {
                    let tableName;
                    for (tableName in response) {
                        tableName = tableName;
                        this.downloadableTableMeta[tableName].max_count = response[tableName].max_count;
                        this.downloadableTableMeta[tableName].max_id = response[tableName].max_id;
                    }
                    resolve(true);
                }).catch(err => reject(err));
            }).catch(err => reject(err));
        });
    }
    loadTableLocalMeta() {
        console.log('loadTableLocalMeta');
        return new Promise((resolve, reject) => {
            // kanjiSearchTerms
            const kanjiSearchTermsScan = new Promise((_resolve, _reject) => {
                this.kanjiSearchTerms.count((count) => {
                    this.downloadableTableMeta.kanjiSearchTerms.current_count = count;
                    this.kanjiSearchTerms.orderBy('kanji_uid').last((lastKanjiID) => {
                        this.downloadableTableMeta.kanjiSearchTerms.current_id = lastKanjiID !== undefined ? lastKanjiID.kanji_uid : 0;
                        resolve(true);
                    }).catch(err => _reject(err));
                }).catch(err => _reject(err));
            });
            // kanjiToSuggestions
            const kanjisToSuggestionsScan = new Promise((_resolve, _reject) => {
                this.kanjisToSuggestions.count((count) => {
                    this.downloadableTableMeta.kanjisToSuggestions.current_count = count;
                    this.kanjisToSuggestions.orderBy('ks_id').last((lastID) => {
                        this.downloadableTableMeta.kanjisToSuggestions.current_id = lastID !== undefined ? lastID.ks_id : 0;
                        resolve(true);
                    }).catch(err => _reject(err));
                }).catch(err => _reject(err));
            });
            // readingSearchTerms
            const readingSearchTermsScan = new Promise((_resolve, _reject) => {
                this.readingSearchTerms.count((count) => {
                    this.downloadableTableMeta.readingSearchTerms.current_count = count;
                    this.readingSearchTerms.orderBy('reading_uid').last((readingSearchTermRecord) => {
                        this.downloadableTableMeta.readingSearchTerms.current_id = readingSearchTermRecord !== undefined ? readingSearchTermRecord.reading_uid : 0;
                        resolve(true);
                    }).catch(err => _reject(err));
                }).catch(err => _reject(err));
            });
            // readingsToSuggestions
            const readingsToSuggestionsScan = new Promise((_resolve, _reject) => {
                this.readingsToSuggestions.count((count) => {
                    this.downloadableTableMeta.readingsToSuggestions.current_count = count;
                    this.readingsToSuggestions.orderBy('rs_id').last((lastReadingSuggestionRecod) => {
                        this.downloadableTableMeta.readingsToSuggestions.current_id = lastReadingSuggestionRecod !== undefined ? lastReadingSuggestionRecod.rs_id : 0;
                        resolve(true);
                    }).catch(err => _reject(err));
                }).catch(err => _reject(err));
            });
            // vocabularySuggestions
            const vocabularySuggestionsScan = new Promise((_resolve, _reject) => {
                this.vocabularySuggestions.count((count) => {
                    this.downloadableTableMeta.vocabularySuggestions.current_count = count;
                    this.vocabularySuggestions.orderBy('sense_uid').last((lastVocabSuggestionRecod) => {
                        this.downloadableTableMeta.vocabularySuggestions.current_id = lastVocabSuggestionRecod !== undefined ? lastVocabSuggestionRecod.sense_uid : 0;
                        resolve(true);
                    }).catch(err => _reject(err));
                }).catch(err => _reject(err));
            });
            // vocabularySuggestions
            const compactEntries = new Promise((_resolve, _reject) => {
                this.compactEntries.count((count) => {
                    this.downloadableTableMeta.compactEntries.current_count = count;
                    this.compactEntries.orderBy('entry_uid').last((lastCompactEntry) => {
                        this.downloadableTableMeta.compactEntries.current_id = lastCompactEntry !== undefined ? lastCompactEntry.entry_uid : 0;
                        resolve(true);
                    }).catch(err => _reject(err));
                }).catch(err => _reject(err));
            });
            Promise.all([kanjiSearchTermsScan, kanjisToSuggestionsScan, readingSearchTermsScan, readingsToSuggestionsScan, vocabularySuggestionsScan, compactEntries]).then(() => {
                resolve(true);
            }).catch(err => reject(err));
        });
    }
    clearTable(tableName) {
        return new Promise((resolve, reject) => {
            switch (tableName) {
                case 'kanjiSearchTerms':
                    this.kanjiSearchTerms.clear().then(() => {
                        this.downloadableTableMeta[tableName].current_count = 0;
                        this.downloadableTableMeta[tableName].current_id = 0;
                        resolve(true);
                    }).catch(err => reject(err));
                    break;
                case 'kanjisToSuggestions':
                    this.kanjisToSuggestions.clear().then(() => {
                        this.downloadableTableMeta[tableName].current_count = 0;
                        this.downloadableTableMeta[tableName].current_id = 0;
                        resolve(true);
                    }).catch(err => reject(err));
                    break;
                case 'readingSearchTerms':
                    this.readingSearchTerms.clear().then(() => {
                        this.downloadableTableMeta[tableName].current_count = 0;
                        this.downloadableTableMeta[tableName].current_id = 0;
                        resolve(true);
                    }).catch(err => reject(err));
                    break;
                case 'readingsToSuggestions':
                    this.readingsToSuggestions.clear().then(() => {
                        this.downloadableTableMeta[tableName].current_count = 0;
                        this.downloadableTableMeta[tableName].current_id = 0;
                        resolve(true);
                    }).catch(err => reject(err));
                    break;
                case 'vocabularySuggestions':
                    this.vocabularySuggestions.clear().then(() => {
                        this.downloadableTableMeta[tableName].current_count = 0;
                        this.downloadableTableMeta[tableName].current_id = 0;
                        resolve(true);
                    }).catch(err => reject(err));
                    break;
                case 'compactEntries':
                    this.compactEntries.clear().then(() => {
                        this.downloadableTableMeta[tableName].current_count = 0;
                        this.downloadableTableMeta[tableName].current_id = 0;
                        resolve(true);
                    }).catch(err => reject(err));
                    break;
                default:
                    reject('DictionaryDB::clearTable() - Table does not exist');
                    break;
            }
        });
    }
    // returns last inserted id
    putBulkData(tableName, bulkData) {
        return new Promise((resolve, reject) => {
            switch (tableName) {
                case 'kanjiSearchTerms':
                    {
                        const kanjiSearchTerms = bulkData;
                        if (!kanjiSearchTerms)
                            return reject(new Error('Trying to insert wrong data type into kanjiSearchTerms table'));
                        (0,range/* range */.y)(0, kanjiSearchTerms.length).pipe((0,concatMap/* concatMap */.H)((chunkIndex) => {
                            return (0,from/* from */.H)(this.kanjiSearchTerms.bulkPut(kanjiSearchTerms[chunkIndex]).then(() => {
                                this.downloadableTableMeta[tableName].current_count += kanjiSearchTerms[chunkIndex].length;
                                const lastInsert = kanjiSearchTerms[chunkIndex].at(-1);
                                if (!lastInsert)
                                    return reject(new Error('Unable to to find current_id for kanjiSearchTerms'));
                                this.downloadableTableMeta[tableName].current_id = lastInsert.kanji_uid;
                            }));
                        })).subscribe({
                            complete: () => resolve(this.downloadableTableMeta[tableName].current_id),
                            error: (err) => reject(err)
                        });
                    }
                    break;
                case 'kanjisToSuggestions':
                    {
                        const kanjiToSuggestions = bulkData;
                        if (!kanjiToSuggestions)
                            return reject(new Error('Trying to insert wrong data type into kanjisToSuggestions table'));
                        (0,range/* range */.y)(0, kanjiToSuggestions.length).pipe((0,concatMap/* concatMap */.H)((chunkIndex) => {
                            return (0,from/* from */.H)(this.kanjisToSuggestions.bulkPut(kanjiToSuggestions[chunkIndex]).then(() => {
                                this.downloadableTableMeta[tableName].current_count += kanjiToSuggestions[chunkIndex].length;
                                const lastInsert = kanjiToSuggestions[chunkIndex].at(-1);
                                if (!lastInsert)
                                    return reject(new Error('Unable to to find current_id for kanjisToSuggestions'));
                                this.downloadableTableMeta[tableName].current_id = lastInsert.ks_id;
                            }));
                        })).subscribe({
                            complete: () => resolve(this.downloadableTableMeta[tableName].current_id),
                            error: (err) => reject(err)
                        });
                    }
                    break;
                case 'readingSearchTerms':
                    {
                        const readingSearchTerms = bulkData;
                        if (!readingSearchTerms)
                            return reject(new Error('Trying to insert wrong data type into readingSearchTerms table'));
                        (0,range/* range */.y)(0, readingSearchTerms.length).pipe((0,concatMap/* concatMap */.H)((chunkIndex) => {
                            return (0,from/* from */.H)(this.readingSearchTerms.bulkPut(readingSearchTerms[chunkIndex]).then(() => {
                                this.downloadableTableMeta[tableName].current_count += readingSearchTerms[chunkIndex].length;
                                const lastInsert = readingSearchTerms[chunkIndex].at(-1);
                                if (!lastInsert)
                                    return reject(new Error('Unable to to find current_id for readingSearchTerms'));
                                this.downloadableTableMeta[tableName].current_id = lastInsert.reading_uid;
                            }));
                        })).subscribe({
                            complete: () => resolve(this.downloadableTableMeta[tableName].current_id),
                            error: (err) => reject(err)
                        });
                    }
                    break;
                case 'readingsToSuggestions':
                    {
                        const readingsToSuggestions = bulkData;
                        if (!readingsToSuggestions)
                            return reject(new Error('Trying to insert wrong data type into readingsToSuggestions table'));
                        (0,range/* range */.y)(0, readingsToSuggestions.length).pipe((0,concatMap/* concatMap */.H)((chunkIndex) => {
                            return (0,from/* from */.H)(this.readingsToSuggestions.bulkPut(readingsToSuggestions[chunkIndex]).then(() => {
                                this.downloadableTableMeta[tableName].current_count += readingsToSuggestions[chunkIndex].length;
                                const lastInsert = readingsToSuggestions[chunkIndex].at(-1);
                                if (!lastInsert)
                                    return reject(new Error('Unable to to find current_id for readingsToSuggestions'));
                                this.downloadableTableMeta[tableName].current_id = lastInsert.rs_id;
                            }));
                        })).subscribe({
                            complete: () => resolve(this.downloadableTableMeta[tableName].current_id),
                            error: (err) => reject(err)
                        });
                    }
                    break;
                case 'vocabularySuggestions':
                    {
                        const vocabSuggestions = bulkData;
                        if (!vocabSuggestions)
                            return reject(new Error('Trying to insert wrong data type into vocabularySuggestions table'));
                        (0,range/* range */.y)(0, vocabSuggestions.length).pipe((0,concatMap/* concatMap */.H)((chunkIndex) => {
                            return (0,from/* from */.H)(this.vocabularySuggestions.bulkPut(vocabSuggestions[chunkIndex]).then(() => {
                                this.downloadableTableMeta[tableName].current_count += vocabSuggestions[chunkIndex].length;
                                const lastInsert = vocabSuggestions[chunkIndex].at(-1);
                                if (!lastInsert)
                                    return reject(new Error('Unable to to find current_id for vocabularySuggestions'));
                                this.downloadableTableMeta[tableName].current_id = lastInsert.sense_uid;
                            }));
                        })).subscribe({
                            complete: () => resolve(this.downloadableTableMeta[tableName].current_id),
                            error: (err) => reject(err)
                        });
                    }
                    break;
                case 'compactEntries': {
                    const compactEntries = bulkData;
                    if (!compactEntries)
                        return reject(new Error('Trying to insert wrong data type into compactEntries table'));
                    (0,range/* range */.y)(0, compactEntries.length).pipe((0,concatMap/* concatMap */.H)((chunkIndex) => {
                        return (0,from/* from */.H)(this.compactEntries.bulkPut(compactEntries[chunkIndex]).then(() => {
                            this.downloadableTableMeta[tableName].current_count += compactEntries[chunkIndex].length;
                            const lastInsert = compactEntries[chunkIndex].at(-1);
                            if (!lastInsert)
                                return reject(new Error('Unable to to find current_id for compactEntries'));
                            this.downloadableTableMeta[tableName].current_id = lastInsert.entry_uid;
                        }));
                    })).subscribe({
                        complete: () => resolve(this.downloadableTableMeta[tableName].current_id),
                        error: (err) => reject(err)
                    });
                }
            }
        });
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
    getVocabularySuggestions(vocabSugReq) {
        return new Promise((resolve, reject) => {
            const cjkComp = (0,helpers/* getCJKComposition */.XW)(vocabSugReq.jpText);
            const vocabSuggestions = [];
            let resultCount = 0;
            switch (cjkComp) {
                case 'mixed':
                case 'kanji':
                    this.kanjiSearchTerms.where('binary_reduced').startsWith(vocabSugReq.jpText).limit(vocabSugReq.query_params.page_size).toArray().then((kanjiSearchTermRecords) => {
                        kanjiSearchTermRecords.forEach((kanjiSearchTermRecord) => {
                            this.kanjisToSuggestions.where('kanji_uid').equals(kanjiSearchTermRecord.kanji_uid).toArray().then((kanjiToSuggestions) => {
                                const senseUIDs = map_default()(kanjiToSuggestions, 'sense_uid');
                                this.vocabularySuggestions.where('sense_uid').anyOf(senseUIDs).each((vocabularySuggestionRecord) => {
                                    resultCount++;
                                    const vocabSuggestion = JSON.parse(vocabularySuggestionRecord.suggestion);
                                    const vocabSuggestionItem = {
                                        head: kanjiSearchTermRecord.binary_reduced,
                                        glosses: vocabSuggestion.glosses
                                    };
                                    if (kanjiSearchTermRecord.furiganas)
                                        vocabSuggestionItem.furiganas = JSON.parse(kanjiSearchTermRecord.furiganas);
                                    if (vocabSuggestion.postags)
                                        vocabSuggestionItem.postags = vocabSuggestion.postags;
                                    vocabSuggestions.push(vocabSuggestionItem);
                                }).then(() => {
                                    resolve({ total: resultCount, suggestions: vocabSuggestions });
                                }).catch(err => reject(err));
                            });
                        });
                    });
                    break;
                case 'kana':
                    this.readingSearchTerms.where('binary_reduced').startsWith(vocabSugReq.jpText).limit(vocabSugReq.query_params.page_size).toArray().then((readingSearchTermRecords) => {
                        readingSearchTermRecords.forEach((readingSearchTermRecord) => {
                            this.readingsToSuggestions.where('reading_uid').equals(readingSearchTermRecord.reading_uid).toArray().then((readingToSuggestions) => {
                                const senseUIDs = map_default()(readingToSuggestions, 'sense_uid');
                                this.vocabularySuggestions.where('sense_uid').anyOf(senseUIDs).each((vocabularySuggestionRecord) => {
                                    resultCount++;
                                    const vocabSuggestion = JSON.parse(vocabularySuggestionRecord.suggestion);
                                    const vocabSuggestionItem = {
                                        head: readingSearchTermRecord.binary_reduced,
                                        glosses: vocabSuggestion.glosses
                                    };
                                    if (readingSearchTermRecord.furiganas)
                                        vocabSuggestionItem.furiganas = JSON.parse(readingSearchTermRecord.furiganas);
                                    if (vocabSuggestion.postags)
                                        vocabSuggestionItem.postags = vocabSuggestion.postags;
                                    vocabSuggestions.push(vocabSuggestionItem);
                                }).then(() => {
                                    resolve({ total: resultCount, suggestions: vocabSuggestions });
                                }).catch(err => reject(err));
                            });
                        });
                    });
                    break;
                default:
                    reject(new Error('Unknown CJK compisition'));
                    break;
            }
        });
    }
}
const dictionaryDB = new DictionaryDB();
/* harmony default export */ const database_DictionaryDB = (dictionaryDB);

// EXTERNAL MODULE: ./node_modules/lodash/remove.js
var remove = __webpack_require__(98405);
var remove_default = /*#__PURE__*/__webpack_require__.n(remove);
;// ./src/services/offline/OfflineService.ts







// import { ValidationFailed } from '@/exceptions'




const exportVocabStatsDataSchema = {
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
};
const OfflineService_ajv = new (ajv_default())();
dist_default()(OfflineService_ajv);
const exportVocabJobDataAalidator = OfflineService_ajv.compile(exportVocabStatsDataSchema);
const schemaDownstreamVocabs = {
    $id: 'manakyun/schemas/downstreamVocabs',
    type: 'array',
    items: { $ref: 'indexedVocabulary#/definitions/indexedVocabulary' }
};
const schemaDownstreamLiebiaos = {
    $id: 'manakyun/schemas/downstreamLiebiaos',
    type: 'array',
    items: { $ref: 'indexedLiebiao#/definitions/indexedLiebiao' }
};
const schemaDownstreamTags = {
    $id: 'manakyun/schemas/downstreamTags',
    type: 'array',
    items: { $ref: 'indexedTag#/definitions/indexedTag' }
};
const theAJV = new (ajv_default())({ schemas: [schemas/* schemaIndexedVocabulary */.pV, schemaDownstreamVocabs, schemas/* schemaLiebiaoIndexed */._n, schemaDownstreamLiebiaos, schemas/* schemaTagIndexed */.LI, schemaDownstreamTags] });
dist_default()(theAJV);
const downstreamVocabsValidator = theAJV.getSchema('manakyun/schemas/downstreamVocabs');
const downstreamLiebiaosValidator = theAJV.getSchema('manakyun/schemas/downstreamLiebiaos');
const downstreamTagsValidator = theAJV.getSchema('manakyun/schemas/downstreamTags');
/*
  Testing cases:
  1) Download fully and refresh browser
  3) Disable service during download
  2) Close browser during download (downlaod should resume when browser opened)
  3) Disable network during download (download should resume when browser opened)
  4) Return server error during download (download should error, let user retry download)
*/
class OfflineService {
    constructor(httpService, storageService) {
        this.exportVocabJobMeta = null;
        this.abortexportJobPolling = false;
        this.audioFilesPending = []; // array of audio file data
        this.fileStatusPollingSub = new Subject/* Subject */.B();
        this.isPollingFileStatus = false;
        this.syncFinishTime = '';
        this.processingDownloadQueue = false;
        this.isProcessingQueue = false;
        // private kuromojiDatFilesPath = `${process.env.API}/${JDICT_KUROMOJI_DATA}`
        this.vocabularyServiceCaster = new Subject/* Subject */.B();
        this.dictionaryDB = database_DictionaryDB;
        this.serviceTables = {
            vocabulary_suggestions: ['kanjiSearchTerms', 'kanjisToSuggestions', 'readingSearchTerms', 'readingsToSuggestions', 'vocabularySuggestions'],
            dictionary: ['kanjiSearchTerms', 'readingSearchTerms', 'compactEntries']
        };
        this.promptedUserForDictionaryUpdate = false;
        this.latestDictionaryVersion = 0;
        this.downloadsPaused = false;
        this.storageService = storageService;
        this.httpService = httpService;
        this.globalStore = (0,global_store/* useGlobalStore */.o)();
    }
    // true if user decides to update, false if user chooses not to update
    checkDBVersion() {
        const { offlineState, offlineServiceStatus } = (0,pinia/* storeToRefs */.bP)(this.globalStore);
        console.log('checkDBVersion');
        return new Promise((resolve, reject) => {
            this.dictionaryDB.getLatestDictionaryVersion().then((latestVersion) => {
                // need to prompt users for dictionary update because it takes a while
                if (latestVersion > offlineState.value.dictionary_version) {
                    if (!this.promptedUserForDictionaryUpdate) {
                        this.promptUserForDictionaryUpdate().then((willUpdate) => {
                            resolve(willUpdate);
                        }).catch(err => {
                            offlineServiceStatus.value = 'error';
                            reject(err);
                        });
                    }
                    resolve(true);
                }
                resolve(true);
            }).catch(err => {
                offlineServiceStatus.value = 'error';
                reject(err);
            });
        });
    }
    // true if user decides to update, false if user chooses not to update
    promptUserForDictionaryUpdate() {
        return new Promise((resolve) => {
            resolve(false);
        });
    }
    versionUpDictionary() {
        const { offlineState } = (0,pinia/* storeToRefs */.bP)(this.globalStore);
    }
    loadTabledMeta() {
        console.log('loadTabledMeta');
        return new Promise((resolve, reject) => {
            this.dictionaryDB.loadTableMetaData().then(() => {
                resolve(true);
            }).catch(err => reject(err));
        });
    }
    resumeQueueProcessing() {
        const { offlineServiceStatus } = (0,pinia/* storeToRefs */.bP)(this.globalStore);
        this.checkDBVersion().then(() => {
            this.loadTabledMeta().then(() => {
                this.downloadsPaused = false;
                this.processQueue();
            }).catch(err => {
                offlineServiceStatus.value = 'error';
                console.error(err);
            });
        }).catch(err => {
            offlineServiceStatus.value = 'error';
            console.error(err);
        });
    }
    restartQueueProcessing() {
        const { offlineState, offlineServiceStatus } = (0,pinia/* storeToRefs */.bP)(this.globalStore);
        this.checkDBVersion().then(() => {
            this.loadTabledMeta().then(() => {
                offlineServiceStatus.value = 'okay';
                if (offlineState.value.offlineServices.vocabulary_suggestions.enabled) {
                    this.activateService('vocabulary_suggestions');
                }
                else {
                    this.deactivateService('vocabulary_suggestions');
                }
                if (offlineState.value.offlineServices.dictionary.enabled) {
                    this.activateService('dictionary');
                }
                else {
                    this.deactivateService('dictionary');
                }
                this.processQueue();
            }).catch(err => {
                offlineServiceStatus.value = 'error';
                console.error(err);
            });
        }).catch(err => {
            offlineServiceStatus.value = 'error';
            console.error(err);
        });
    }
    reactivateService(serviceName) {
        const { offlineServiceStatus } = (0,pinia/* storeToRefs */.bP)(this.globalStore);
        console.log(`isProcessingQueue: ${this.isProcessingQueue}`);
        console.log(`offlineServiceStatus: ${offlineServiceStatus.value}`);
        offlineServiceStatus.value = 'okay';
        this.activateService(serviceName);
    }
    activateService(serviceName) {
        const { offlineState, offlineServiceStatus } = (0,pinia/* storeToRefs */.bP)(this.globalStore);
        console.log('activateService');
        this.checkDBVersion().then(() => {
            console.log('activateService 2');
            this.loadTabledMeta().then(() => {
                if (offlineState.value.download_queue.length > 0 || offlineState.value.delete_queue.length > 0)
                    offlineState.value.offlineServices[serviceName].status = 'pending';
                offlineState.value.download_queue.push({ service_name: serviceName });
                this.refreshTableStatuses();
                this.processQueue();
            }).catch(err => {
                offlineServiceStatus.value = 'error';
                console.error(err);
            });
        }).catch(err => {
            offlineServiceStatus.value = 'error';
            console.error(err);
        });
    }
    deactivateService(serviceName) {
        const { offlineState, offlineServiceStatus } = (0,pinia/* storeToRefs */.bP)(this.globalStore);
        console.log('deactivateService');
        this.checkDBVersion().then(() => {
            this.loadTabledMeta().then(() => {
                console.log('deactivateService 2');
                if (offlineState.value.delete_queue.length > 0)
                    offlineState.value.offlineServices[serviceName].status = 'pending';
                remove_default()(offlineState.value.download_queue, (queuedService) => queuedService.service_name === serviceName);
                offlineState.value.delete_queue.push({ service_name: serviceName });
                if (this.isProcessingQueue)
                    this.downloadsPaused = true;
                this.refreshTableStatuses();
                this.processQueue();
            }).catch(err => {
                offlineServiceStatus.value = 'error';
                console.error(err);
            });
        }).catch(err => {
            offlineServiceStatus.value = 'error';
            console.error(err);
        });
    }
    refreshTableStatuses() {
        const { offlineState } = (0,pinia/* storeToRefs */.bP)(this.globalStore);
        offlineState.value.data_tables.kanjiSearchTerms.enabled = false;
        offlineState.value.data_tables.readingSearchTerms.enabled = false;
        offlineState.value.data_tables.kanjisToSuggestions.enabled = false;
        offlineState.value.data_tables.readingsToSuggestions.enabled = false;
        offlineState.value.data_tables.vocabularySuggestions.enabled = false;
        offlineState.value.data_tables.compactEntries.enabled = false;
        if (offlineState.value.offlineServices.vocabulary_suggestions.enabled) {
            offlineState.value.data_tables.kanjiSearchTerms.enabled = true;
            offlineState.value.data_tables.readingSearchTerms.enabled = true;
            offlineState.value.data_tables.kanjisToSuggestions.enabled = true;
            offlineState.value.data_tables.readingsToSuggestions.enabled = true;
            offlineState.value.data_tables.vocabularySuggestions.enabled = true;
        }
        if (offlineState.value.offlineServices.dictionary.enabled) {
            offlineState.value.data_tables.kanjiSearchTerms.enabled = true;
            offlineState.value.data_tables.readingSearchTerms.enabled = true;
            offlineState.value.data_tables.compactEntries.enabled = true;
        }
    }
    processQueue() {
        const { offlineState, offlineServiceStatus } = (0,pinia/* storeToRefs */.bP)(this.globalStore);
        console.log('processQueue');
        if (offlineServiceStatus.value === 'error') {
            console.log('processQueue exit 1');
            return;
        }
        if (this.isProcessingQueue) {
            console.log('processQueue exit 2');
            return;
        }
        if (offlineState.value.download_queue.length <= 0 && offlineState.value.delete_queue.length <= 0) {
            console.log('processQueue exit 3');
            return;
        }
        this.isProcessingQueue = true;
        (0,from/* from */.H)((0,defer/* defer */.v)(() => {
            return new Promise((resolve, reject) => {
                this.processDeleteQueue().then(() => {
                    this.downloadsPaused = false;
                    this.processDownloadQueue().then(() => {
                        resolve(true);
                        console.log('processDownloadQueue promise resolved');
                    }).catch(err => reject(err));
                }).catch(err => reject(err));
            });
        })).pipe((0,retry/* retry */.L)({
            delay: () => {
                if (offlineState.value.download_queue.length > 0 || offlineState.value.delete_queue.length > 0)
                    return (0,of.of)(true);
                return empty/* EMPTY */.w;
            }
        }), (0,repeat/* repeat */.u)({
            delay: () => {
                if (!this.globalStore.hasLocalOrInternetConnection)
                    return empty/* EMPTY */.w; // pause and abort if connection lost
                if (offlineState.value.download_queue.length > 0 || offlineState.value.delete_queue.length > 0)
                    return (0,of.of)(true);
                return empty/* EMPTY */.w;
            }
        })).subscribe({
            complete: () => {
                console.log('processQueue completed');
                console.log('download_queque:');
                console.log(offlineState.value.download_queue);
                this.isProcessingQueue = false;
            },
            error: (err) => {
                console.log('processQueue error');
                this.isProcessingQueue = false;
                offlineServiceStatus.value = 'error';
                console.error(err);
            }
        });
    }
    processDownloadQueue() {
        const { offlineState } = (0,pinia/* storeToRefs */.bP)(this.globalStore);
        console.log('processDownloadQueue');
        return new Promise((resolve, reject) => {
            (0,from/* from */.H)((0,defer/* defer */.v)(() => {
                const currentDownloadItem = offlineState.value.download_queue[0];
                if (currentDownloadItem == null) {
                    console.log('download queue empty');
                    return (0,of.of)('finished');
                }
                if (currentDownloadItem.service_name) {
                    return this.processServiceDownloads(currentDownloadItem.service_name).then(() => console.log('processServiceDownloads promise resolved'));
                }
                else if (currentDownloadItem.lession_id) {
                    return this.processLessonDownloads(currentDownloadItem.lession_id).then(() => console.log('processLessonDownloads promise resolved'));
                }
                throw new Error('processDownloadQueue(): download queue item data missing fields');
            })).pipe((0,repeat/* repeat */.u)({
                delay: () => {
                    if (this.downloadsPaused)
                        throw new Error('paused');
                    console.log('shifting download_queue');
                    offlineState.value.download_queue.shift();
                    if (offlineState.value.download_queue.length > 0) {
                        return (0,of.of)(true);
                    }
                    return empty/* EMPTY */.w;
                }
            })
            // finish if queue resolved with 'paused' or there is something in the delete queue
            ).subscribe({
                complete: () => {
                    console.log('processDownloadQueue completed');
                    resolve('finished');
                },
                error: (err) => {
                    if (this.downloadsPaused) {
                        resolve('paused');
                    }
                    else {
                        offlineState.value.download_queue.shift();
                        reject(err);
                    }
                }
            });
        });
    }
    processServiceDownloads(serviceName) {
        const { offlineState } = (0,pinia/* storeToRefs */.bP)(this.globalStore);
        console.log('processServiceDownloads');
        if (!this.globalStore.hasLocalOrInternetConnection) {
            offlineState.value.offlineServices[serviceName].status = 'paused';
            this.downloadsPaused = true;
            return Promise.resolve('paused');
        }
        return new Promise((resolve, reject) => {
            offlineState.value.offlineServices[serviceName].status = 'downloading';
            (0,from/* from */.H)(this.serviceTables[serviceName]).pipe((0,concatMap/* concatMap */.H)((tableName) => {
                return (0,from/* from */.H)(this.downloadTable(serviceName, tableName).then((serviceStatus) => {
                    console.log('downloadTable promise resolved');
                    if (serviceStatus === 'paused')
                        throw new Error('paused');
                }));
            })).pipe().subscribe({
                complete: () => {
                    console.log('processServiceDownloads completed');
                    offlineState.value.offlineServices[serviceName].status = 'downloaded';
                    resolve('downloaded');
                },
                error: (err) => {
                    if (this.downloadsPaused) {
                        offlineState.value.offlineServices[serviceName].status = 'paused';
                        resolve('paused');
                    }
                    else {
                        offlineState.value.offlineServices[serviceName].status = 'error';
                        reject(err);
                    }
                }
            });
        });
    }
    downloadTable(serviceName, tableName) {
        const { clientID, offlineState } = (0,pinia/* storeToRefs */.bP)(this.globalStore);
        if (offlineState.value.data_tables[tableName].status === 'downloaded')
            return Promise.resolve('downloaded');
        const requestData = {
            client_id: clientID.value,
            table: tableName,
            packet_size: applicationSettings/* DICTIONARY_DOWNLOAD_PACKET_SIZE */.$P,
            chunk_size: applicationSettings/* DICTIONARY_DOWNLOAD_CHUNK_SIZE */.oz,
            max_id: 0,
            dictionary_version: 0
        };
        const downloadRequest = () => new Promise((resolve, reject) => {
            requestData.max_id = this.dictionaryDB.downloadableTableMeta[tableName].current_id;
            this.httpService.postWithRetry(routes/* ROUTES */.bw.API_OFFLINE_DICTIONARY_DATA, requestData).then((response) => {
                resolve(response);
            }).catch(err => reject(err));
        });
        const prepareTable = () => new Promise((resolve, reject) => {
            if (offlineState.value.data_tables[tableName].status === 'error' || offlineState.value.data_tables[tableName].status === 'deleting') {
                this.dictionaryDB.clearTable(tableName).then(() => {
                    offlineState.value.data_tables[tableName].download_progress = 0;
                    this.updateDownloadProgress();
                    resolve(true);
                }).catch(err => reject(err));
            }
            else {
                return resolve(true);
            }
        });
        let dictionaryDataResponse = null;
        return new Promise((resolve, reject) => {
            this.dictionaryDB.getLatestDictionaryVersion().then((latestDictionaryVer) => {
                requestData.dictionary_version = latestDictionaryVer;
                prepareTable().then(() => {
                    offlineState.value.data_tables[tableName].status = 'downloading';
                    (0,from/* from */.H)((0,defer/* defer */.v)(() => downloadRequest())).pipe((0,switchMap/* switchMap */.n)((response) => {
                        dictionaryDataResponse = response;
                        if (dictionaryDataResponse.records && dictionaryDataResponse.records.length > 0) {
                            return (0,from/* from */.H)(this.dictionaryDB.putBulkData(tableName, dictionaryDataResponse.records).then(() => {
                                offlineState.value.data_tables[tableName].download_progress = this.dictionaryDB.downloadableTableMeta[tableName].current_count / this.dictionaryDB.downloadableTableMeta[tableName].max_count;
                                this.updateDownloadProgress();
                            }).catch(err => {
                                offlineState.value.data_tables[tableName].status = 'error';
                                console.error(err);
                                throw new Error(err);
                            }));
                        }
                        return (0,of.of)(false);
                    }), (0,repeat/* repeat */.u)({
                        delay: () => {
                            if (this.downloadsPaused)
                                return empty/* EMPTY */.w;
                            if (!offlineState.value.offlineServices[serviceName].enabled)
                                return empty/* EMPTY */.w;
                            if (offlineState.value.data_tables[tableName].status === 'error')
                                throw new Error('some error');
                            if (dictionaryDataResponse && dictionaryDataResponse.records && dictionaryDataResponse.records.length > 0) {
                                return (0,of.of)(true);
                            }
                            else {
                                offlineState.value.data_tables[tableName].status = 'downloaded';
                                return empty/* EMPTY */.w;
                            }
                        }
                    })).subscribe({
                        complete: () => {
                            console.log('downloadTable completed');
                            if (this.downloadsPaused)
                                return resolve('paused');
                            resolve('downloaded');
                        },
                        error: (err) => {
                            if (!this.globalStore.hasLocalOrInternetConnection) {
                                this.downloadsPaused = true;
                                resolve('paused');
                            }
                            else {
                                offlineState.value.data_tables[tableName].status = 'error';
                                console.error(err);
                                reject(err);
                            }
                        }
                    });
                });
            });
        });
    }
    processLessonDownloads(lessionId) {
        // const { offlineState } = storeToRefs(this.globalStore)
        return new Promise((resolve, reject) => {
            resolve('downloaded');
        });
    }
    processDeleteQueue() {
        const { offlineState } = (0,pinia/* storeToRefs */.bP)(this.globalStore);
        console.log('processDeleteQueue');
        return new Promise((resolve, reject) => {
            (0,from/* from */.H)((0,defer/* defer */.v)(() => {
                const currentDownloadItem = offlineState.value.delete_queue[0];
                if (!currentDownloadItem) {
                    console.log('delete queue empty');
                    return (0,of.of)('finished');
                }
                if (currentDownloadItem.service_name) {
                    return this.deleteServiceDownloads(currentDownloadItem.service_name).then(() => console.log('deleteServiceDownlaods promise resolved'));
                }
                else if (currentDownloadItem.lession_id) {
                    return this.deleteLessonDownloads(currentDownloadItem.lession_id).then(() => console.log('deleteLessonDownloads promise resolved'));
                }
                throw new Error('processDeleteQueue(): delete queue item data missing fields');
            })).pipe((0,repeat/* repeat */.u)({
                delay: () => {
                    offlineState.value.delete_queue.shift();
                    console.log(offlineState.value.delete_queue);
                    if (offlineState.value.delete_queue.length > 0) {
                        return (0,of.of)(true);
                    }
                    return empty/* EMPTY */.w;
                }
            })
            // finish if queue resolved with 'paused' or there is something in the delete queue
            ).subscribe({
                complete: () => {
                    console.log('processDeleteQueue completed');
                    resolve('finished');
                },
                error: (err) => {
                    reject(err);
                }
            });
        });
    }
    deleteServiceDownloads(serviceName) {
        const { offlineState } = (0,pinia/* storeToRefs */.bP)(this.globalStore);
        console.log('deleteServiceDownloads');
        return new Promise((resolve, reject) => {
            offlineState.value.offlineServices[serviceName].status = 'deleting';
            (0,from/* from */.H)(this.serviceTables[serviceName]).pipe((0,concatMap/* concatMap */.H)((tableName) => {
                if (!offlineState.value.data_tables[tableName].enabled) {
                    return (0,from/* from */.H)(new Promise((resolve, reject) => {
                        offlineState.value.data_tables[tableName].status = 'deleting';
                        this.clearTable(tableName).then(() => {
                            offlineState.value.data_tables[tableName].status = 'none';
                            offlineState.value.data_tables[tableName].download_progress = 0;
                            this.updateDownloadProgress();
                            resolve(true);
                        }).catch(err => reject(err));
                    }));
                }
                else
                    return (0,of.of)(true);
            })).pipe((0,helpers/* minDelayPiped */.yv)(1200)).subscribe({
                complete: () => {
                    console.log('deleteServiceDownloads completed');
                    offlineState.value.offlineServices[serviceName].status = 'none';
                    this.updateDownloadProgress();
                    resolve('none');
                },
                error: (err) => {
                    offlineState.value.offlineServices[serviceName].status = 'error';
                    reject(err);
                }
            });
        });
    }
    clearTable(tableName) {
        console.log('clearTable');
        return new Promise((resolve, reject) => {
            this.dictionaryDB.clearTable(tableName).then(() => {
                resolve('none');
            }).catch(err => reject(err));
        });
    }
    deleteLessonDownloads(lessonId) {
        // const { offlineState } = storeToRefs(this.globalStore)
        console.log('deleteLessonDownloads');
        return new Promise((resolve) => {
            resolve('none');
        });
    }
    updateDownloadProgress() {
        const { offlineState } = (0,pinia/* storeToRefs */.bP)(this.globalStore);
        offlineState.value.offlineServices.vocabulary_suggestions.download_progress = 0;
        offlineState.value.offlineServices.vocabulary_suggestions.download_progress += offlineState.value.data_tables.kanjiSearchTerms.download_progress;
        offlineState.value.offlineServices.vocabulary_suggestions.download_progress += offlineState.value.data_tables.kanjisToSuggestions.download_progress;
        offlineState.value.offlineServices.vocabulary_suggestions.download_progress += offlineState.value.data_tables.readingSearchTerms.download_progress;
        offlineState.value.offlineServices.vocabulary_suggestions.download_progress += offlineState.value.data_tables.readingsToSuggestions.download_progress;
        offlineState.value.offlineServices.vocabulary_suggestions.download_progress += offlineState.value.data_tables.vocabularySuggestions.download_progress;
        offlineState.value.offlineServices.vocabulary_suggestions.download_progress /= 5;
        offlineState.value.offlineServices.dictionary.download_progress = 0;
        offlineState.value.offlineServices.dictionary.download_progress += offlineState.value.data_tables.kanjiSearchTerms.download_progress;
        offlineState.value.offlineServices.dictionary.download_progress += offlineState.value.data_tables.readingSearchTerms.download_progress;
        offlineState.value.offlineServices.dictionary.download_progress += offlineState.value.data_tables.compactEntries.download_progress;
        offlineState.value.offlineServices.dictionary.download_progress /= 3;
    }
}


/***/ })

}]);
//# sourceMappingURL=929.js.map