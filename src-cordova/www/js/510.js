"use strict";
(globalThis["webpackChunkv2_manakyun_webpack"] = globalThis["webpackChunkv2_manakyun_webpack"] || []).push([[510],{

/***/ 31510:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ NewVocabularyComponent)
});

// EXTERNAL MODULE: ./node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
var runtime_core_esm_bundler = __webpack_require__(61758);
// EXTERNAL MODULE: ./node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
var reactivity_esm_bundler = __webpack_require__(38734);
// EXTERNAL MODULE: ./node_modules/@vue/shared/dist/shared.esm-bundler.js
var shared_esm_bundler = __webpack_require__(58790);
// EXTERNAL MODULE: ./node_modules/@vue/runtime-dom/dist/runtime-dom.esm-bundler.js
var runtime_dom_esm_bundler = __webpack_require__(29104);
// EXTERNAL MODULE: ./node_modules/pinia/dist/pinia.mjs + 1 modules
var pinia = __webpack_require__(15679);
// EXTERNAL MODULE: ./src/stores/global-store.ts
var global_store = __webpack_require__(42335);
// EXTERNAL MODULE: ./src/services/keys.ts
var keys = __webpack_require__(19462);
// EXTERNAL MODULE: ./src/helpers/helpers.ts
var helpers = __webpack_require__(96436);
// EXTERNAL MODULE: ./src/enums.ts
var enums = __webpack_require__(65837);
// EXTERNAL MODULE: ./src/applicationSettings.ts
var applicationSettings = __webpack_require__(83128);
// EXTERNAL MODULE: ./node_modules/rxjs/dist/esm5/internal/ReplaySubject.js
var ReplaySubject = __webpack_require__(39422);
// EXTERNAL MODULE: ./node_modules/rxjs/dist/esm5/internal/operators/debounceTime.js
var debounceTime = __webpack_require__(79619);
// EXTERNAL MODULE: ./node_modules/rxjs/dist/esm5/internal/operators/tap.js
var tap = __webpack_require__(63304);
// EXTERNAL MODULE: ./node_modules/rxjs/dist/esm5/internal/operators/switchMap.js
var switchMap = __webpack_require__(4611);
// EXTERNAL MODULE: ./node_modules/rxjs/dist/esm5/internal/observable/of.js
var of = __webpack_require__(2552);
// EXTERNAL MODULE: ./node_modules/rxjs/dist/esm5/internal/observable/from.js + 9 modules
var from = __webpack_require__(40059);
// EXTERNAL MODULE: ./node_modules/rxjs/dist/esm5/internal/operators/retry.js
var retry = __webpack_require__(41599);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/select/QSelect.js
var QSelect = __webpack_require__(94940);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/field/QField.js
var QField = __webpack_require__(67156);
// EXTERNAL MODULE: ./node_modules/quasar/src/composables/use-quasar/use-quasar.js
var use_quasar = __webpack_require__(14907);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/menu/QMenu.js
var QMenu = __webpack_require__(84436);
// EXTERNAL MODULE: ./node_modules/vue-i18n/dist/vue-i18n.mjs + 3 modules
var vue_i18n = __webpack_require__(23537);
// EXTERNAL MODULE: ./node_modules/overlayscrollbars/styles/overlayscrollbars.css
var overlayscrollbars = __webpack_require__(50327);
// EXTERNAL MODULE: ./node_modules/overlayscrollbars-vue/overlayscrollbars-vue.mjs + 1 modules
var overlayscrollbars_vue = __webpack_require__(87742);
;// ./node_modules/@quasar/app-webpack/lib/webpack/loader.js.transform-quasar-imports.js!./node_modules/ts-loader/index.js??clonedRuleSet-3.use[0]!./node_modules/@quasar/app-webpack/lib/webpack/loader.vue.auto-import-quasar.js??ruleSet[0].use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[1]!./src/components/vocabulary/VocabSuggestionsComponent.vue?vue&type=script&setup=true&lang=ts


const _hoisted_1 = {
    key: 0,
    class: "q-mt-sm q-mb-none q-ml-md text-weight-medium"
};
const _hoisted_2 = {
    key: 1,
    class: "q-mt-sm q-mb-sm q-ml-md text-h6"
};
const _hoisted_3 = { class: "column items-start align-center" };
const _hoisted_4 = { class: "row items-center align-start" };
const _hoisted_5 = {
    key: 0,
    class: "jp-font-normal"
};
const _hoisted_6 = ["innerHTML"];
const _hoisted_7 = {
    key: 1,
    class: "jp-font-normal"
};
const _hoisted_8 = { class: "row items-center" };
const _hoisted_9 = {
    key: 0,
    class: "q-mr-sm q-mb-none"
};
const _hoisted_10 = { class: "gloss-index q-pr-xs" };
const _hoisted_11 = { class: "row items-center align-start" };
const _hoisted_12 = { class: "jp-font-normal" };
const _hoisted_13 = ["innerHTML"];

// import { storeToRefs } from 'pinia'
// import { useGlobalStore } from '@/stores/global-store'


// import useQuasar from 'quasar/src/composables/use-quasar/use-quasar.js';
// import { useI18n } from 'vue-i18n'


/* harmony default export */ const VocabSuggestionsComponentvue_type_script_setup_true_lang_ts = (/*@__PURE__*/(0,runtime_core_esm_bundler/* defineComponent */.pM)({
    __name: 'VocabSuggestionsComponent',
    props: {
        initLoadingSub: {},
        dropdownMode: { type: Boolean, default: false },
        dropdownModeMaxCount: { default: 4 }
    },
    emits: ["onSuggestionSelected", "onFuriganaSelected", "onMoreClicked"],
    setup(__props, { emit: __emit }) {
        const vocabularyService = (0,runtime_core_esm_bundler/* inject */.WQ)(keys/* VOCABULARY_SERVICE_KEY */.r$);
        const scrollbarOptions = (0,runtime_core_esm_bundler/* inject */.WQ)(keys/* UI_SETTING_OVERLAY_SCROLLBARS */.b8);
        if (vocabularyService === undefined) {
            throw new Error('VocabularyService not found');
        }
        if (scrollbarOptions === undefined) {
            throw new Error('scrollbarOptions not found');
        }
        // BEWARE this is a shallowRef, pushing/shifting won't trigger rerender
        const vocabSuggestionsData = (0,runtime_core_esm_bundler/* inject */.WQ)(keys/* KEY_VOCAB_SUGGESTIONS */.Gv, (0,reactivity_esm_bundler/* shallowRef */.IJ)([]));
        const furiganaResultData = (0,runtime_core_esm_bundler/* inject */.WQ)(keys/* KEY_VOCAB_FURIGANARESULT */.l_, (0,reactivity_esm_bundler/* ref */.KR)(null));
        let initLoadingStatusSub = null;
        const initLoading = (0,reactivity_esm_bundler/* ref */.KR)(false);
        const props = __props;
        const emit = __emit;
        if (props.initLoadingSub) {
            initLoadingStatusSub = (0,helpers/* minDelayIfNotLoaded */.JR)(props.initLoadingSub).subscribe({
                next: (val) => {
                    console.log(val);
                    initLoading.value = val;
                },
                error: () => {
                    initLoading.value = false;
                    initLoadingStatusSub === null || initLoadingStatusSub === void 0 ? void 0 : initLoadingStatusSub.unsubscribe();
                },
                complete: () => {
                    initLoading.value = false;
                    initLoadingStatusSub === null || initLoadingStatusSub === void 0 ? void 0 : initLoadingStatusSub.unsubscribe();
                }
            });
        }
        else {
            // load suggestions data
        }
        /* function getVocabularySuggestions () {
          if (!vocabularyService) throw new Error('vocabularyService is null')
          const vocabSuggestionsRequest: VocabularySuggestionsRequest = {
            query_params: { page_size: 5, page: 0, order: 'asc', search_mode: 'starts_with' },
            jpText: japaneseWords[0].value,
            furiganaType: 'hiragana'
          }
          checkingVocab.value = true
          vocabularyService.getVocabularySuggestions(vocabSuggestionsRequest).then((suggestionsResponse) => {
            if (suggestionsResponse.suggestions.length > 0) {
              vocabSuggestions.value = suggestionsResponse
              vocabSuggestionsDropdown.value = true
            }
          }).catch(err => console.error(err)).finally(() => {
            checkingVocab.value = false
          })
        } */
        function selectSuggestion(suggestion) {
            emit('onSuggestionSelected', suggestion);
        }
        function onMoreClicked() {
            if (props.dropdownMode) {
                emit('onMoreClicked');
            }
            else {
                // TODO
            }
        }
        return (_ctx, _cache) => {
            const _component_q_separator = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-separator");
            const _component_q_chip = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-chip");
            const _component_q_item_section = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-item-section");
            const _component_q_item = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-item");
            const _component_q_btn = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-btn");
            const _component_q_list = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-list");
            return ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, null, [
                (props.dropdownMode)
                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("p", _hoisted_1, (0,shared_esm_bundler/* toDisplayString */.v_)((0,reactivity_esm_bundler/* unref */.R1)(vocabSuggestionsData).length > 0 ? 'Suggested vocabulary:' : 'Possible readings:'), 1))
                    : ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("p", _hoisted_2, "Suggested vocabulary")),
                (0,runtime_core_esm_bundler/* createVNode */.bF)((0,reactivity_esm_bundler/* unref */.R1)(overlayscrollbars_vue/* OverlayScrollbarsComponent */.r), {
                    options: (0,reactivity_esm_bundler/* unref */.R1)(scrollbarOptions),
                    class: "fixed-parent-height"
                }, {
                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                        ((0,reactivity_esm_bundler/* unref */.R1)(vocabSuggestionsData))
                            ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_list, {
                                key: 0,
                                class: "vocab-dropdown-list"
                            }, {
                                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                    ((0,runtime_core_esm_bundler/* openBlock */.uX)(true), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, null, (0,runtime_core_esm_bundler/* renderList */.pI)((0,reactivity_esm_bundler/* unref */.R1)(vocabSuggestionsData), (suggestion, wordIndex) => {
                                        return ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, {
                                            key: `dictWords${wordIndex}`
                                        }, [
                                            (!props.dropdownMode || (props.dropdownMode && wordIndex < props.dropdownModeMaxCount))
                                                ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, { key: 0 }, [
                                                    (wordIndex > 0)
                                                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_separator, {
                                                            key: 0,
                                                            inset: ""
                                                        }))
                                                        : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item, {
                                                        clickable: "",
                                                        onClick: ($event) => (selectSuggestion(suggestion))
                                                    }, {
                                                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, null, {
                                                                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_3, [
                                                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_4, [
                                                                            (suggestion.furiganas && suggestion.furiganas.length > 0)
                                                                                ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_5, [
                                                                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("span", {
                                                                                        class: "suggestions-ruby q-mr-sm",
                                                                                        innerHTML: (0,reactivity_esm_bundler/* unref */.R1)(helpers/* tokensToRuby */.GV)(suggestion.furiganas[0])
                                                                                    }, null, 8, _hoisted_6)
                                                                                ]))
                                                                                : ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_7, (0,shared_esm_bundler/* toDisplayString */.v_)(suggestion.head), 1)),
                                                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_8, [
                                                                                ((0,runtime_core_esm_bundler/* openBlock */.uX)(true), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, null, (0,runtime_core_esm_bundler/* renderList */.pI)(suggestion.postags, (postag) => {
                                                                                    return ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_chip, {
                                                                                        square: "",
                                                                                        key: `dictWords_post${postag.id}`,
                                                                                        color: "teal",
                                                                                        "text-color": "white",
                                                                                        icon: "label",
                                                                                        dense: ""
                                                                                    }, {
                                                                                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                            (0,runtime_core_esm_bundler/* createTextVNode */.eW)((0,shared_esm_bundler/* toDisplayString */.v_)(postag.title), 1)
                                                                                        ]),
                                                                                        _: 2
                                                                                    }, 1024));
                                                                                }), 128))
                                                                            ])
                                                                        ]),
                                                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
                                                                            class: (0,shared_esm_bundler/* normalizeClass */.C4)(["row items-center", { 'q-mb-xs': suggestion.furiganas && suggestion.furiganas.length > 0 }])
                                                                        }, [
                                                                            ((0,runtime_core_esm_bundler/* openBlock */.uX)(true), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, null, (0,runtime_core_esm_bundler/* renderList */.pI)(suggestion.glosses, (gloss, glossIndex) => {
                                                                                return ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, {
                                                                                    key: `dictWords_gloss${glossIndex}`
                                                                                }, [
                                                                                    (glossIndex < 2)
                                                                                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("p", _hoisted_9, [
                                                                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("sup", _hoisted_10, (0,shared_esm_bundler/* toDisplayString */.v_)(glossIndex + 1), 1),
                                                                                            (0,runtime_core_esm_bundler/* createTextVNode */.eW)((0,shared_esm_bundler/* toDisplayString */.v_)(gloss.binraw), 1)
                                                                                        ]))
                                                                                        : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                                                                                ], 64));
                                                                            }), 128))
                                                                        ], 2)
                                                                    ])
                                                                ]),
                                                                _: 2
                                                            }, 1024)
                                                        ]),
                                                        _: 2
                                                    }, 1032, ["onClick"])
                                                ], 64))
                                                : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                                        ], 64));
                                    }), 128)),
                                    ((0,reactivity_esm_bundler/* unref */.R1)(furiganaResultData))
                                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_item, {
                                            key: 0,
                                            clickable: "",
                                            onClick: _cache[0] || (_cache[0] = ($event) => (emit('onFuriganaSelected')))
                                        }, {
                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, null, {
                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_11, [
                                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_12, [
                                                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("span", {
                                                                    class: "suggestions-ruby q-mr-sm",
                                                                    innerHTML: (0,reactivity_esm_bundler/* unref */.R1)(furiganaResultData).tokenStream.rubyResult
                                                                }, null, 8, _hoisted_13)
                                                            ])
                                                        ])
                                                    ]),
                                                    _: 1
                                                })
                                            ]),
                                            _: 1
                                        }))
                                        : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                        class: "q-ml-md q-mb-sm",
                                        size: "12px",
                                        dense: "",
                                        flat: "",
                                        color: "primary",
                                        label: "View More",
                                        onClick: onMoreClicked
                                    })
                                ]),
                                _: 1
                            }))
                            : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                    ]),
                    _: 1
                }, 8, ["options"])
            ], 64));
        };
    }
}));

;// ./src/components/vocabulary/VocabSuggestionsComponent.vue?vue&type=script&setup=true&lang=ts
 
// EXTERNAL MODULE: ./node_modules/vue-loader/dist/exportHelper.js
var exportHelper = __webpack_require__(12807);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/item/QList.js
var QList = __webpack_require__(53999);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/separator/QSeparator.js
var QSeparator = __webpack_require__(10386);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/item/QItem.js
var QItem = __webpack_require__(90124);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/item/QItemSection.js
var QItemSection = __webpack_require__(25173);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/chip/QChip.js
var QChip = __webpack_require__(66760);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/btn/QBtn.js
var QBtn = __webpack_require__(56384);
// EXTERNAL MODULE: ./node_modules/@quasar/app-webpack/lib/webpack/runtime.auto-import.js
var runtime_auto_import = __webpack_require__(98582);
var runtime_auto_import_default = /*#__PURE__*/__webpack_require__.n(runtime_auto_import);
;// ./src/components/vocabulary/VocabSuggestionsComponent.vue



;


const __exports__ = /*#__PURE__*/(0,exportHelper/* default */.A)(VocabSuggestionsComponentvue_type_script_setup_true_lang_ts, [['__scopeId',"data-v-76c4afa3"]])

/* harmony default export */ const VocabSuggestionsComponent = (__exports__);
;






runtime_auto_import_default()(VocabSuggestionsComponentvue_type_script_setup_true_lang_ts, 'components', {QList: QList/* default */.A,QSeparator: QSeparator/* default */.A,QItem: QItem/* default */.A,QItemSection: QItemSection/* default */.A,QChip: QChip/* default */.A,QBtn: QBtn/* default */.A});

// EXTERNAL MODULE: ./src/components/dialogs/MKDialog.vue + 2 modules
var MKDialog = __webpack_require__(64452);
;// ./node_modules/@quasar/app-webpack/lib/webpack/loader.js.transform-quasar-imports.js!./node_modules/ts-loader/index.js??clonedRuleSet-3.use[0]!./node_modules/@quasar/app-webpack/lib/webpack/loader.vue.auto-import-quasar.js??ruleSet[0].use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[1]!./src/components/vocabulary/NewVocabularyComponent.vue?vue&type=script&setup=true&lang=ts


const NewVocabularyComponentvue_type_script_setup_true_lang_ts_hoisted_1 = { class: "fit column justify-start no-wrap max-dialog-height" };
const NewVocabularyComponentvue_type_script_setup_true_lang_ts_hoisted_2 = {
    key: 0,
    class: "column q-pt-sm"
};
const NewVocabularyComponentvue_type_script_setup_true_lang_ts_hoisted_3 = { class: "row justify-start items-center" };
const NewVocabularyComponentvue_type_script_setup_true_lang_ts_hoisted_4 = { class: "row items-center" };
const NewVocabularyComponentvue_type_script_setup_true_lang_ts_hoisted_5 = { key: 0 };
const NewVocabularyComponentvue_type_script_setup_true_lang_ts_hoisted_6 = { class: "row" };
const NewVocabularyComponentvue_type_script_setup_true_lang_ts_hoisted_7 = { class: "field-wrapper" };
const NewVocabularyComponentvue_type_script_setup_true_lang_ts_hoisted_8 = { class: "field-wrapper" };
const NewVocabularyComponentvue_type_script_setup_true_lang_ts_hoisted_9 = {
    style: { "flex-grow": "1" },
    class: "jp-font-input"
};
const NewVocabularyComponentvue_type_script_setup_true_lang_ts_hoisted_10 = { key: 0 };
const NewVocabularyComponentvue_type_script_setup_true_lang_ts_hoisted_11 = {
    key: 1,
    class: "row",
    style: { "flex-grow": "1" }
};
const NewVocabularyComponentvue_type_script_setup_true_lang_ts_hoisted_12 = { key: 2 };
const NewVocabularyComponentvue_type_script_setup_true_lang_ts_hoisted_13 = {
    key: 0,
    class: "row items-center justify-center"
};
const _hoisted_14 = {
    key: 0,
    class: "furigana-input-container"
};
const _hoisted_15 = {
    key: 1,
    class: "q-my-none"
};
const _hoisted_16 = { class: "q-my-none readingText readingKanji" };
const _hoisted_17 = {
    key: 0,
    class: ""
};
const _hoisted_18 = { class: "row justify-between" };
const _hoisted_19 = ["innerHTML"];
const _hoisted_20 = { class: "row" };
const _hoisted_21 = { class: "field-wrapper" };
const _hoisted_22 = { class: "field-wrapper" };
const _hoisted_23 = { class: "row" };
const _hoisted_24 = { class: "field-wrapper" };
const _hoisted_25 = { class: "field-wrapper" };
const _hoisted_26 = { class: "row items-center longable-chips q-py-xs" };
const _hoisted_27 = { class: "q-my-none" };
const _hoisted_28 = {
    key: 1,
    class: "q-mx-sm"
};
const _hoisted_29 = { class: "field-wrapper" };
const _hoisted_30 = { class: "field-input-label q-my-none" };
const _hoisted_31 = { class: "field-wrapper" };
const _hoisted_32 = { class: "field-input-label q-my-none" };
const _hoisted_33 = {
    style: { "flex-grow": "1" },
    class: "jp-font-input"
};
const _hoisted_34 = { key: 0 };
const _hoisted_35 = {
    key: 1,
    class: "row",
    style: { "flex-grow": "1" }
};
const _hoisted_36 = { key: 2 };
const _hoisted_37 = {
    key: 0,
    class: "row items-center justify-center"
};
const _hoisted_38 = {
    key: 0,
    class: "furigana-input-container"
};
const _hoisted_39 = {
    key: 1,
    class: "q-my-none"
};
const _hoisted_40 = { class: "q-my-none readingText readingKanji" };
const _hoisted_41 = {
    key: 0,
    class: ""
};
const _hoisted_42 = { class: "row justify-between" };
const _hoisted_43 = ["innerHTML"];
const _hoisted_44 = {
    key: 0,
    class: "row items-center"
};
const _hoisted_45 = { class: "field-wrapper" };
const _hoisted_46 = { class: "field-wrapper" };
const _hoisted_47 = { class: "field-input-label q-my-none" };
const _hoisted_48 = { class: "field-wrapper" };
const _hoisted_49 = { class: "field-input-label q-my-none" };
const _hoisted_50 = {
    key: 1,
    class: "row"
};
const _hoisted_51 = { class: "field-wrapper" };
const _hoisted_52 = { class: "row" };
const _hoisted_53 = { class: "field-wrapper" };
const _hoisted_54 = { class: "field-wrapper" };
const _hoisted_55 = { class: "row items-center longable-chips q-py-xs" };
const _hoisted_56 = { class: "q-my-none" };
const _hoisted_57 = { class: "row" };
const _hoisted_58 = { class: "field-wrapper" };
const _hoisted_59 = { class: "field-group-header q-mt-md q-mb-sm q-ml-lg" };
const _hoisted_60 = { class: "row" };
const _hoisted_61 = { class: "field-wrapper" };
const _hoisted_62 = { class: "field-wrapper" };
const _hoisted_63 = {
    key: 0,
    class: "row",
    style: { "flex-grow": "1" }
};
const _hoisted_64 = { key: 1 };
const _hoisted_65 = {
    key: 0,
    class: "row items-center justify-center"
};
const _hoisted_66 = {
    key: 0,
    class: "furigana-input-container"
};
const _hoisted_67 = {
    key: 1,
    class: "q-my-none"
};
const _hoisted_68 = { class: "q-my-none readingText readingKanji" };
const _hoisted_69 = {
    key: 0,
    class: ""
};
const _hoisted_70 = { class: "row" };
const _hoisted_71 = { class: "field-wrapper" };
const _hoisted_72 = {
    key: 2,
    class: "row q-ml-lg q-mt-md"
};
const _hoisted_73 = { class: "row" };
const _hoisted_74 = { class: "field-wrapper" };
const _hoisted_75 = { class: "field-wrapper" };
const _hoisted_76 = { class: "row" };
const _hoisted_77 = { class: "field-wrapper" };
const _hoisted_78 = { class: "field-wrapper" };
const _hoisted_79 = { class: "row align-center justify-around q-mt-md" };
const _hoisted_80 = { class: "q-px-md q-mt-lg" };
const _hoisted_81 = { class: "row justify-center q-mt-sm" };
const _hoisted_82 = { class: "row justify-evenly q-mb-md" };














const suggestionsMax = 4;
/* harmony default export */ const NewVocabularyComponentvue_type_script_setup_true_lang_ts = (/*@__PURE__*/(0,runtime_core_esm_bundler/* defineComponent */.pM)({
    __name: 'NewVocabularyComponent',
    emits: ["onAdvancedOptionsToggled", "onToggleForm", "onFormSubmitted"],
    setup(__props, { expose: __expose, emit: __emit }) {
        const appMode = (0,runtime_core_esm_bundler/* inject */.WQ)(keys/* PLATFORM_APP_MODE */.GG);
        const scrollbarOptions = (0,runtime_core_esm_bundler/* inject */.WQ)(keys/* UI_SETTING_OVERLAY_SCROLLBARS */.b8);
        const vocabularyServiceAsync = (0,runtime_core_esm_bundler/* inject */.WQ)(keys/* VOCABULARY_SERVICE_KEY */.r$);
        // const liebiaoComp = ref<InstanceType<typeof LiebiaoComponentType> | null>(null)
        if (vocabularyServiceAsync === undefined) {
            throw new Error('VocabularyService not found');
        }
        /* if (platformCordova === undefined) {
          throw new Error('platformCordova injected var is missing')
        }
        if (platformMobileBrowser === undefined) {
          throw new Error('platformMobileBrowser injected var is missing')
        } */
        if (appMode === undefined) {
            throw new Error('appMode injected var is missing');
        }
        if (scrollbarOptions === undefined) {
            throw new Error('scrollbarOptions not found');
        }
        const emit = __emit;
        const globalStore = (0,global_store/* useGlobalStore */.o)();
        const { userSettings } = (0,pinia/* storeToRefs */.bP)(globalStore);
        const $i18n = (0,vue_i18n/* useI18n */.s9)();
        const $q = (0,use_quasar/* default */.A)();
        const disableSubmitButton = (0,reactivity_esm_bundler/* ref */.KR)(false);
        const submitLoader = (0,reactivity_esm_bundler/* ref */.KR)(false);
        const submitAndCloseloading = (0,reactivity_esm_bundler/* ref */.KR)(false);
        const isEditMode = (0,reactivity_esm_bundler/* ref */.KR)(false);
        const vocabularyData = (0,reactivity_esm_bundler/* ref */.KR)();
        const advancedOptions = (0,reactivity_esm_bundler/* ref */.KR)(userSettings.value.new_vocab_form.alwaysShowMore);
        const autogenReadings = (0,reactivity_esm_bundler/* ref */.KR)(true);
        const autogenExampleReadings = (0,reactivity_esm_bundler/* ref */.KR)(true);
        const forcePersistant = (0,reactivity_esm_bundler/* ref */.KR)(false);
        const addingKeepOpen = (0,reactivity_esm_bundler/* ref */.KR)(false);
        const vocabSuggestionsDropdown = (0,reactivity_esm_bundler/* ref */.KR)(false);
        const vocabSuggestionsDialog = (0,reactivity_esm_bundler/* ref */.KR)(false);
        const checkingVocab = (0,reactivity_esm_bundler/* ref */.KR)(false);
        const vocabSuggSeleted = (0,reactivity_esm_bundler/* ref */.KR)(false);
        // 引っ張り出す感染がみられる市民
        const japaneseWordCount = (0,reactivity_esm_bundler/* ref */.KR)(1);
        const japaneseWords = [(0,helpers/* rxref */.O4)('')];
        const japaneseWordsSub = [];
        const readings = [(0,helpers/* rxref */.O4)({ tokens: [{ base: '', furigana: '' }], jpInput: '', readingInput: '', rubyResult: '', category: 'unknown' })];
        const readingTokensBuffer = [[{ base: '', furigana: '' }]];
        const readingEditToggles = (0,reactivity_esm_bundler/* ref */.KR)([false]);
        const readingLoaders = (0,reactivity_esm_bundler/* ref */.KR)([false]);
        const exampleEditToggles = (0,reactivity_esm_bundler/* ref */.KR)([]);
        const exampleLoaders = (0,reactivity_esm_bundler/* ref */.KR)([]);
        const vocabSuggestions = (0,reactivity_esm_bundler/* shallowRef */.IJ)([]);
        let vocabSuggestionsBuffer = [];
        (0,runtime_core_esm_bundler/* provide */.Gt)(keys/* KEY_VOCAB_SUGGESTIONS */.Gv, vocabSuggestions);
        const furiganaResult = (0,reactivity_esm_bundler/* ref */.KR)(null);
        (0,runtime_core_esm_bundler/* provide */.Gt)(keys/* KEY_VOCAB_FURIGANARESULT */.l_, furiganaResult);
        const exampleInputCount = (0,reactivity_esm_bundler/* ref */.KR)(0);
        const examples = [];
        const examplesInputsRaw = (0,reactivity_esm_bundler/* ref */.KR)([]);
        const exampleInputStreams = [];
        const exampleInputStreamSubs = [];
        const exampleReadingTokenStreams = (0,reactivity_esm_bundler/* ref */.KR)([]);
        for (let j = 0; j < applicationSettings/* VOCABULARY_MAX_EXAMPLES */.Mq + 1; j++) {
            examplesInputsRaw.value[j] = '';
            exampleInputStreams[j] = (0,helpers/* rxref */.O4)('');
            (0,runtime_core_esm_bundler/* watch */.wB)(() => examplesInputsRaw.value[j], () => {
                console.log(examplesInputsRaw.value[j]);
                exampleInputStreams[j].next(examplesInputsRaw.value[j]);
            });
        }
        const exampleTranslations = (0,reactivity_esm_bundler/* ref */.KR)(['']);
        const englishes = [(0,reactivity_esm_bundler/* ref */.KR)(''), (0,reactivity_esm_bundler/* ref */.KR)('')];
        const note = (0,reactivity_esm_bundler/* ref */.KR)('');
        const hint = (0,reactivity_esm_bundler/* ref */.KR)('');
        const noQuiz = (0,reactivity_esm_bundler/* ref */.KR)(false);
        const selectedLiebiaos = (0,reactivity_esm_bundler/* ref */.KR)([]);
        const liebiaoTreeData = (0,reactivity_esm_bundler/* ref */.KR)([]);
        (0,runtime_core_esm_bundler/* provide */.Gt)('liebiaoTreeData', liebiaoTreeData);
        (0,runtime_core_esm_bundler/* provide */.Gt)('selectedLiebiaos', selectedLiebiaos);
        const liebiaoPopupDialogClasses = (0,runtime_core_esm_bundler/* computed */.EW)(() => {
            return {
                'list-dialog-desktop': true,
                'full-width': appMode,
                'q-px-md': !appMode,
                'q-py-sm': !appMode
            };
        });
        const tagOptions = (0,reactivity_esm_bundler/* ref */.KR)([{ label: 'hello', value: 4 }, { label: 'hello2', value: 5 }, { label: 'hello3', value: 6 }]);
        const postagOptions = (0,reactivity_esm_bundler/* ref */.KR)([]);
        const statusOptions = (0,reactivity_esm_bundler/* ref */.KR)([
            { label: $i18n.t('Vocabulary.statuses.unfamiliar'), value: enums/* VOCABULARY_STATUSES */.Md.UNFAMILIAR },
            { label: $i18n.t('Vocabulary.statuses.learning'), value: enums/* VOCABULARY_STATUSES */.Md.LEARNING },
            { label: $i18n.t('Vocabulary.statuses.reviewing'), value: enums/* VOCABULARY_STATUSES */.Md.REVIEWING },
            { label: $i18n.t('Vocabulary.statuses.maintaining'), value: enums/* VOCABULARY_STATUSES */.Md.MAINTAINING },
            { label: $i18n.t('Vocabulary.statuses.mastered'), value: enums/* VOCABULARY_STATUSES */.Md.MASTERED }
        ]);
        const selectedTags = (0,reactivity_esm_bundler/* ref */.KR)([]);
        const selectedPostags = (0,reactivity_esm_bundler/* ref */.KR)([]);
        const selectedStatus = (0,reactivity_esm_bundler/* ref */.KR)(statusOptions.value[0]);
        const audioFile = (0,reactivity_esm_bundler/* ref */.KR)(null);
        const liebiaoQueryParams = (0,reactivity_esm_bundler/* ref */.KR)({
            query_tree: {
                type: 'all',
                sort_order: userSettings.value.liebiao_display.sortOrder,
                sort_column: userSettings.value.liebiao_display.sortColumn
            }
        });
        // Tags
        const tagQueryParams = (0,reactivity_esm_bundler/* ref */.KR)({
            sort_column: enums/* TAG_SORT_COLUMN */.Tq.DATE_CREATED,
            sort_order: 'desc',
            page: 0,
            page_size: 20
        });
        const posTagQueryParams = (0,reactivity_esm_bundler/* ref */.KR)({
            sort_column: enums/* POSTAG_SORT_COLUMN */.dH.TITLE,
            sort_order: 'desc'
        });
        const liebiaoLoading = (0,reactivity_esm_bundler/* ref */.KR)(false);
        const tagLoading = (0,reactivity_esm_bundler/* ref */.KR)(false);
        const postagLoading = (0,reactivity_esm_bundler/* ref */.KR)(false);
        const tagSelect = (0,reactivity_esm_bundler/* ref */.KR)(null);
        const liebiaoField = (0,reactivity_esm_bundler/* ref */.KR)(null);
        const liebiaoLock = (0,reactivity_esm_bundler/* ref */.KR)(true);
        const confirm = (0,reactivity_esm_bundler/* ref */.KR)(false);
        const listMenu = (0,reactivity_esm_bundler/* ref */.KR)(false);
        const liebiaoCompRef = (0,reactivity_esm_bundler/* ref */.KR)(null);
        const liebiaoDialogPersistent = (0,runtime_core_esm_bundler/* computed */.EW)(() => {
            var _a;
            if (liebiaoCompRef.value) {
                return (_a = liebiaoCompRef.value) === null || _a === void 0 ? void 0 : _a.keepPersistent;
            }
            else
                return false;
        });
        const inputFieldClasses = (0,runtime_core_esm_bundler/* computed */.EW)(() => {
            return {
                'q-px-lg': $q.screen.gt.xs && !appMode,
                'q-px-md': $q.screen.xs || appMode
            };
        });
        const dropdownVocabSuggComponent = (0,reactivity_esm_bundler/* ref */.KR)(null);
        const dialogVocabSuggComponent = (0,reactivity_esm_bundler/* ref */.KR)(null);
        const dropdownVocabSuggMenu = (0,reactivity_esm_bundler/* ref */.KR)(null);
        const vocabSuggLoadingSub = new ReplaySubject/* ReplaySubject */.m(1);
        vocabSuggLoadingSub.next(false);
        function clearSelectedLiebiaos() {
            selectedLiebiaos.value = [];
            // liebiaoTreeData.value.forEach((topNode) => clearLiebiaoSelection(topNode))
        }
        /* function clearLiebiaoSelection (liebiaoTreeNode: DataTree<LiebiaoListed>) {
          liebiaoTreeNode.selected = false
          if (liebiaoTreeNode.children) {
            liebiaoTreeNode.children.forEach((childNode) => clearLiebiaoSelection(childNode))
          }
        } */
        function toggleLiebiaoLock() {
            console.log('toggleLiebiaoLock');
            liebiaoLock.value = !liebiaoLock.value;
        }
        function openVocabSuggestionsDialog() {
            vocabSuggestionsDropdown.value = false;
            vocabSuggestions.value = vocabSuggestionsBuffer;
            vocabSuggestionsDialog.value = true;
        }
        function addVariant() {
            console.log('addVariant');
            japaneseWords.push((0,helpers/* rxref */.O4)(''));
            readings.push((0,helpers/* rxref */.O4)({ tokens: [{ base: '', furigana: '' }], jpInput: '', readingInput: '', rubyResult: '', category: 'unknown' }));
            readingTokensBuffer.push([{ base: '', furigana: '' }]);
            readingEditToggles.value.push(false);
            readingLoaders.value.push(false);
            japaneseWordCount.value++;
            activateJpInput(japaneseWordCount.value - 1);
        }
        function addExample() {
            console.log('addExample');
            examples.push('');
            exampleReadingTokenStreams.value.push({ tokens: [{ base: '', furigana: '' }], jpInput: '', readingInput: '', rubyResult: '', category: 'unknown' });
            exampleEditToggles.value.push(false);
            exampleLoaders.value.push(false);
            const currentIndex = Number(exampleInputCount.value);
            activateExampleInput(currentIndex);
            exampleInputCount.value++;
        }
        (0,runtime_core_esm_bundler/* watch */.wB)(() => japaneseWords[0].value, () => {
            if (japaneseWords[0].value.length > 0) {
                disableSubmitButton.value = false;
            }
            else {
                disableSubmitButton.value = true;
            }
        }, { immediate: true });
        function preLoadMoreVocabularyDialg() {
            if (!vocabularyServiceAsync)
                throw new Error('vocabularyService is null');
            const vocabSuggestionsRequest = {
                query_params: { page_size: 20, page: 0, search_mode: 'starts_with' },
                jpText: japaneseWords[0].value,
                furiganaType: 'hiragana'
            };
            vocabSuggLoadingSub.next(false);
            vocabularyServiceAsync.then((vocabularyService) => {
                vocabularyService.getVocabularySuggestions(vocabSuggestionsRequest).then((suggestionsResponse) => {
                    vocabSuggLoadingSub.next(true);
                    vocabSuggestionsBuffer = suggestionsResponse.suggestions;
                }).catch((err) => {
                    console.error(err);
                });
            });
        }
        function onReadingFormResize() {
            var _a;
            (_a = dropdownVocabSuggMenu.value) === null || _a === void 0 ? void 0 : _a.updatePosition();
        }
        const anotherSub = japaneseWords[0].pipe((0,debounceTime/* debounceTime */.B)(400), (0,tap/* tap */.M)(() => {
            japaneseChanged(0);
            checkingVocab.value = true;
        }), (0,switchMap/* switchMap */.n)((jpString) => {
            if (!jpString)
                return (0,of.of)(false);
            if (!userSettings.value.new_vocab_form.vocab_suggestions)
                return (0,of.of)(false);
            if (!vocabularyServiceAsync)
                throw new Error('vocabularyService is null');
            if (jpString.length > 0) {
                const vocabSuggestionsRequestData = {
                    query_params: { page_size: suggestionsMax + 1, page: 0, search_mode: 'starts_with' },
                    jpText: japaneseWords[0].value,
                    furiganaType: 'hiragana'
                };
                const furiganaReq = {
                    jpText: japaneseWords[0].value,
                    furiganaType: 'hiragana'
                };
                const vocabSuggestionsReq = (0,from/* from */.H)(vocabularyServiceAsync.then((vocabularyService) => vocabularyService.getVocabularySuggestions(vocabSuggestionsRequestData)));
                const furiganaRequest = (0,from/* from */.H)(vocabularyServiceAsync.then((vocabularyService) => vocabularyService.furiganafy(furiganaReq)));
                return vocabSuggestionsReq.pipe((0,switchMap/* switchMap */.n)((vocabResponse) => {
                    if (vocabResponse.total > 0)
                        return (0,of.of)(vocabResponse);
                    else
                        return furiganaRequest;
                }));
            }
            return (0,of.of)(false);
        }), (0,retry/* retry */.L)({
            delay: (err /*, retryCount: number */) => {
                console.error(err);
                furiganaResult.value = null;
                vocabSuggestions.value = [];
                checkingVocab.value = false;
                return (0,of.of)(true);
            }
        })).subscribe({
            next: (response) => {
                if (response.suggestions) {
                    const suggestionsResponse = response;
                    furiganaResult.value = null;
                    vocabSuggestions.value = suggestionsResponse.suggestions;
                    vocabSuggestionsDropdown.value = true;
                    preLoadMoreVocabularyDialg();
                }
                else if (response.tokenStream) {
                    const furiganaResponse = response;
                    furiganaResult.value = furiganaResponse;
                    vocabSuggestions.value = [];
                    vocabSuggestionsDropdown.value = true;
                }
                checkingVocab.value = false;
            },
            error: (err) => {
                furiganaResult.value = null;
                vocabSuggestions.value = [];
                checkingVocab.value = false;
                console.log(err);
            }
        });
        japaneseWordsSub.push(anotherSub);
        function activateJpInput(refIndex) {
            console.log('activateJpInput');
            const anotherSub = japaneseWords[refIndex].pipe((0,debounceTime/* debounceTime */.B)(400)).subscribe({
                next: () => {
                    japaneseChanged(refIndex);
                },
                error: (err) => {
                    console.log(err);
                }
            });
            japaneseWordsSub.push(anotherSub);
        }
        function selectFuriganaSuggestion() {
            if (furiganaResult.value) {
                readings[0].value.tokens = furiganaResult.value.tokenStream.tokens;
                readings[0].value.category = (0,helpers/* getCJKComposition */.XW)(japaneseWords[0].value);
                readings[0].value.rubyResult = (0,helpers/* tokensToRuby */.GV)(readings[0].value.tokens);
            }
            else {
                console.error('No furiganaResult available');
            }
            furiganaResult.value = null;
            vocabSuggSeleted.value = true;
            vocabSuggestionsDropdown.value = false;
            vocabSuggestionsDialog.value = false;
        }
        function selectSuggestion(suggestion) {
            console.log('selectSuggestion');
            japaneseWords[0].silentUpdate(suggestion.head);
            for (let i = 0; i < englishes.length; i++) {
                if (suggestion.glosses[i] !== undefined) {
                    englishes[i].value = suggestion.glosses[i].binraw;
                }
                else {
                    englishes[i].value = '';
                }
            }
            readings[0].value.category = (0,helpers/* getCJKComposition */.XW)(suggestion.head);
            if (readings[0].value.category === 'kana') {
                readings[0].value.readingInput = suggestion.head;
            }
            else if (readings[0].value.category === 'kanji') {
                if (suggestion.furiganas) {
                    let readingVal = '';
                    suggestion.furiganas[0].forEach((token) => {
                        var _a;
                        readingVal = readingVal.concat((_a = token.furigana) !== null && _a !== void 0 ? _a : token.base);
                    });
                    readings[0].value.readingInput = readingVal;
                }
            }
            else if (readings[0].value.category === 'mixed') {
                if (userSettings.value.new_vocab_form.readingMode === 'simple') {
                    if (suggestion.furiganas) {
                        let readingVal = '';
                        suggestion.furiganas[0].forEach((token) => {
                            var _a;
                            readingVal = readingVal.concat((_a = token.furigana) !== null && _a !== void 0 ? _a : token.base);
                        });
                        readings[0].value.readingInput = readingVal;
                    }
                }
                if (suggestion.furiganas && suggestion.furiganas.length > 0) {
                    readings[0].value.rubyResult = (0,helpers/* tokensToRuby */.GV)(suggestion.furiganas[0]);
                    readings[0].value.tokens = suggestion.furiganas[0];
                }
            }
            furiganaResult.value = null;
            vocabSuggSeleted.value = true;
            vocabSuggestionsDropdown.value = false;
            vocabSuggestionsDialog.value = false;
        }
        function japaneseChanged(index) {
            vocabSuggSeleted.value = false;
            vocabSuggestionsDropdown.value = false;
            if (japaneseWords[index].value.length > 0) {
                forcePersistant.value = true;
                const cjkComp = (0,helpers/* getCJKComposition */.XW)(japaneseWords[index].value);
                readings[index].value.category = cjkComp;
                if (cjkComp === 'kana' || cjkComp === 'notCJK') {
                    readings[index].value.tokens = [];
                    readings[index].value.rubyResult = '';
                }
                else if (cjkComp === 'kanji') {
                    readings[index].value.tokens = [];
                    readings[index].value.rubyResult = '';
                }
                else if (cjkComp === 'mixed') {
                    readings[index].value.tokens = (0,helpers/* tokenizeJPWithoutReadings */.R9)(japaneseWords[index].value);
                    readings[index].value.rubyResult = (0,helpers/* tokensToRuby */.GV)(readings[index].value.tokens);
                }
            }
            else {
                clearJpInput(index);
            }
        }
        function japaneseWordFocused() {
            if (!vocabSuggSeleted.value && (vocabSuggestions.value.length > 0 || furiganaResult.value)) {
                vocabSuggestionsDropdown.value = true;
            }
        }
        function exampleChanged(index, clearTokens = true) {
            console.log('exampleChanged');
            if (examples[index].length !== 0) {
                const cjkComp = (0,helpers/* getCJKComposition */.XW)(examples[index]);
                if (!autogenExampleReadings.value && (cjkComp === 'kana' || cjkComp === 'kanji' || cjkComp === 'notCJK')) {
                    exampleReadingTokenStreams.value[index].tokens = [];
                    exampleReadingTokenStreams.value[index].rubyResult = '';
                    exampleReadingTokenStreams.value[index].category = cjkComp;
                    return;
                }
                if (!autogenExampleReadings.value && cjkComp === 'mixed') {
                    if (clearTokens)
                        exampleReadingTokenStreams.value[index].tokens = (0,helpers/* tokenizeJPWithoutReadings */.R9)(examples[index]);
                    exampleReadingTokenStreams.value[index].rubyResult = '';
                    exampleReadingTokenStreams.value[index].category = cjkComp;
                    return;
                }
                if (!vocabularyServiceAsync)
                    throw new Error('vocabularyService is null');
                const furiganafyProm = new Promise((resolve, reject) => {
                    vocabularyServiceAsync.then((vocabularyService) => vocabularyService.furiganafy({ jpText: examples[index], furiganaType: 'hiragana' })).then((result) => {
                        resolve(result);
                    }).catch(err => reject(err));
                });
                /*       exampleReadingTokenStreams.value[index].tokens = []
                  result.tokenStream.tokens.forEach((token) => {
                    const ltoken: JPToken = {
                      base: token.base
                    }
                    if (token.furigana) {
                      ltoken.furigana = autogenExampleReadings.value ? token.furigana : ''
                    }
                    exampleReadingTokenStreams.value[index].tokens.push(ltoken)
                  })
                  exampleReadingTokenStreams.value[index].rubyResult = result.tokenStream.rubyResult
                  exampleReadingTokenStreams.value[index].category = result.tokenStream.category
                  if (result.tokenStream.kanaResult) {
                    exampleReadingTokenStreams.value[index].kanaResult = result.tokenStream.kanaResult
                    if (autogenExampleReadings.value) exampleReadingTokenStreams.value[index].readingInput = result.tokenStream.kanaResult
                  } */
                const furiganafyLoader = (0,helpers/* gracefulLoad */.ap)(furiganafyProm, 0, 100).subscribe({
                    next: ({ emitted: furiganaResult, loader }) => {
                        if (furiganaResult !== null) {
                            exampleReadingTokenStreams.value[index].tokens = [];
                            furiganaResult.tokenStream.tokens.forEach((token) => {
                                const ltoken = {
                                    base: token.base
                                };
                                if (token.furigana) {
                                    ltoken.furigana = autogenExampleReadings.value ? token.furigana : '';
                                }
                                exampleReadingTokenStreams.value[index].tokens.push(ltoken);
                            });
                            exampleReadingTokenStreams.value[index].rubyResult = furiganaResult.tokenStream.rubyResult;
                            exampleReadingTokenStreams.value[index].category = furiganaResult.tokenStream.category;
                            if (furiganaResult.tokenStream.kanaResult) {
                                exampleReadingTokenStreams.value[index].kanaResult = furiganaResult.tokenStream.kanaResult;
                                if (autogenExampleReadings.value)
                                    exampleReadingTokenStreams.value[index].readingInput = furiganaResult.tokenStream.kanaResult;
                            }
                        }
                        exampleLoaders.value[index] = loader;
                    },
                    complete: () => {
                        exampleLoaders.value[index] = false;
                        furiganafyLoader.unsubscribe();
                    },
                    error: (err) => {
                        console.error(err);
                    }
                });
            }
            else {
                exampleReadingTokenStreams.value[index] = { tokens: [], jpInput: '', readingInput: '', rubyResult: '', category: 'unknown' };
            }
        }
        function activateExampleInput(refIndex) {
            console.log(`activateExampleInput: ${refIndex}`);
            console.log(exampleInputStreams[refIndex]);
            const anotherSub = exampleInputStreams[refIndex].pipe((0,debounceTime/* debounceTime */.B)(400)).subscribe({
                next: (exampleInput) => {
                    console.log(`input stream changed: ${refIndex}`);
                    examples[refIndex] = exampleInput;
                    exampleChanged(refIndex);
                },
                error: (err) => {
                    console.log(err);
                }
            });
            exampleInputStreamSubs.push(anotherSub);
        }
        /* function clearEnglishInput (refIndex: number) {
          if (englishes[refIndex] === undefined) throw new Error('clearEnglishInput english index does not exist')
          englishes[refIndex].value = ''
        } */
        function clearJpInput(refIndex) {
            readings[refIndex].value = { tokens: [{ base: '', furigana: '' }], jpInput: '', readingInput: '', rubyResult: '', category: 'unknown' };
            japaneseWords[refIndex].value = '';
            if (refIndex === 0) {
                forcePersistant.value = true;
                furiganaResult.value = null;
                vocabSuggSeleted.value = false;
                vocabSuggestionsDropdown.value = false;
                vocabSuggestions.value = [];
                checkingVocab.value = false;
            }
        }
        function init() {
            if (isEditMode.value && vocabularyData.value) {
                console.log('edit mode!');
                console.log(vocabularyData.value);
            }
            (0,runtime_core_esm_bundler/* nextTick */.dY)(() => {
                // activateJpInput(0)
                fetchFormData();
                if (liebiaoField.value) {
                    (liebiaoField.value.$el).addEventListener('click', labelFieldSelected);
                }
                else {
                    throw new Error('Liebiao selection field element not found');
                }
            });
        }
        init();
        function openReadingEdit(readingIndex) {
            if (readingEditToggles.value[readingIndex] === undefined)
                throw new Error('readingEditToggles index not defined');
            if (readingTokensBuffer[readingIndex] === undefined)
                throw new Error('readingTokensBuffer index not defined');
            if (readings[readingIndex] === undefined)
                throw new Error('readings index not defined');
            readingTokensBuffer[readingIndex] = (0,helpers/* copyObject */.JH)(readings[readingIndex].value.tokens);
            readingEditToggles.value[readingIndex] = true;
        }
        function saveReadingEdit(readingIndex) {
            if (readingEditToggles.value[readingIndex] === undefined)
                throw new Error('readingEditToggles index not defined');
            if (readingTokensBuffer[readingIndex] === undefined)
                throw new Error('readingTokensBuffer index not defined');
            readingEditToggles.value[readingIndex] = false;
            readings[readingIndex].value.rubyResult = (0,helpers/* tokensToRuby */.GV)(readings[readingIndex].value);
        }
        function cancelReadingEdit(readingIndex) {
            if (readingEditToggles.value[readingIndex] === undefined)
                throw new Error('readingEditToggles index not defined');
            if (readingTokensBuffer[readingIndex] === undefined)
                throw new Error('readingTokensBuffer index not defined');
            if (readings[readingIndex] === undefined)
                throw new Error('readings index not defined');
            readings[readingIndex].value.tokens = (0,helpers/* copyObject */.JH)(readingTokensBuffer[readingIndex]);
            readings[readingIndex].value.rubyResult = (0,helpers/* tokensToRuby */.GV)(readings[readingIndex].value);
            readingEditToggles.value[readingIndex] = false;
        }
        function toggleExampleEdit(readingIndex) {
            if (exampleEditToggles.value[readingIndex] !== undefined) {
                if (exampleEditToggles.value[readingIndex]) {
                    exampleEditToggles.value[readingIndex] = false;
                    // editReadingDialog.value = false
                    if (exampleReadingTokenStreams.value[readingIndex]) {
                        exampleReadingTokenStreams.value[readingIndex].rubyResult = (0,helpers/* tokensToRuby */.GV)(exampleReadingTokenStreams.value[readingIndex]);
                    }
                }
                else {
                    // editReadingDialog.value = true
                    exampleEditToggles.value[readingIndex] = true;
                }
            }
        }
        function toggleTagMenu(opened) {
            if (opened) {
                confirm.value = true;
            }
            else {
                confirm.value = false;
            }
        }
        function addEnglish() {
            englishes.push((0,reactivity_esm_bundler/* ref */.KR)(''));
        }
        function toggleNewVocabForm(open) {
            emit('onToggleForm', open);
        }
        function toggleAdvancedOptions() {
            advancedOptions.value = !advancedOptions.value;
            if (japaneseWords.length <= 1) {
                // addVariant()
            }
            if (exampleInputStreamSubs.length < 1) {
                addExample();
            }
            emit('onAdvancedOptionsToggled', advancedOptions.value);
        }
        function labelFieldSelected() {
            listMenu.value = true;
            console.log('labelFieldSelected');
        }
        function onSubmit(closePopup) {
            console.log('onSubmit!');
            // TODO filter readings (readings can be hiragana or markup), readings are also not required!
            const vocabData = {
                head: 'lol',
                status: selectedStatus.value.value,
                no_quiz: noQuiz.value
            };
            vocabData.variants = [];
            /*
            for (let i = 0; i < readings.value.length; i++) {
              for (let j = 0; j < readings.value[i].length; j++) {
                if (i === 0 && j === 0) {
                  vocabData.head = readings.value[i][j].value
                } else {
                  vocabData.variants?.push(readings.value[i][j].value)
                }
              }
            }
            */
            if (englishes.length > 0) {
                vocabData.translations = [];
                englishes.forEach((english) => {
                    var _a;
                    (_a = vocabData.translations) === null || _a === void 0 ? void 0 : _a.push(english.value);
                });
            }
            if (selectedTags.value.length > 0) {
                vocabData.tags = [];
                selectedTags.value.forEach((tag) => {
                    var _a;
                    (_a = vocabData.tags) === null || _a === void 0 ? void 0 : _a.push(Number(tag.value));
                });
            }
            /*   if (selectedLiebiaos.value.length > 0) {
              vocabData.liebiaos = []
              selectedLiebiaos.value.forEach((liebiao: Optionable) => {
                vocabData.liebiaos?.push(Number(liebiao.value))
              })
            } */
            if (selectedPostags.value.length > 0) {
                vocabData.postags = [];
                selectedPostags.value.forEach((postag) => {
                    var _a;
                    (_a = vocabData.postags) === null || _a === void 0 ? void 0 : _a.push(Number(postag.value));
                });
            }
            if (examples.length > 0) {
                vocabData.examples = [];
                for (let i = 0; i < examples.length; i++) {
                    vocabData.examples.push({
                        example: '',
                        translation: exampleTranslations.value[i]
                    });
                }
            }
            if (note.value) {
                vocabData.note = note.value;
            }
            if (hint.value) {
                vocabData.hint = hint.value;
            }
            if (audioFile.value) {
                vocabData.audio_file = audioFile.value;
            }
            console.log('emitting onFormSubmitted');
            emit('onFormSubmitted', vocabData, closePopup);
        }
        function onReset() {
            console.log('reset');
        }
        function onLiebiaoOkayButton() {
            listMenu.value = false;
        }
        /* function onLiebiaoHide () {
          if (liebiaoTreeData.value) {
            liebiaoTreeData.value.forEach((liebiaoNode) => {
              processLiebiaoUpdates(liebiaoNode)
            })
          }
        } */
        function onLiebiaoCloseButton() {
            listMenu.value = false;
        }
        const liebiaoLoadingSub = new ReplaySubject/* ReplaySubject */.m(1);
        liebiaoLoadingSub.next(false);
        // const tagFetch: Nullable<Promise<TagRequestResult>> = null
        // const tagLoadingStatusSub: Nullable<Subscription> = null
        // const postagFetch: Nullable<Promise<PosTagRequestResult>> = null
        // const postagLoadingStatusSub: Nullable<Subscription> = null
        function fetchFormData() {
            if (!vocabularyServiceAsync)
                throw new Error('vocabularyServiceAsync is null');
            vocabularyServiceAsync.then((vocabularyService) => vocabularyService.getLiebiaos(liebiaoQueryParams.value).then((liebiaoQueryResult) => {
                if (!liebiaoQueryResult.liebiao_tree) {
                    return;
                }
                console.log('liebiaos fetched!');
                liebiaoTreeData.value = liebiaoQueryResult.liebiao_tree;
                if (liebiaoCompRef.value) {
                    liebiaoCompRef.value.listCount = liebiaoQueryResult.query_result.taken;
                }
                liebiaoLoadingSub.next(true);
            }).catch((err) => {
                console.log(err);
            }));
            /*   tagFetch = new Promise((resolve, reject) => {
              vocabularyService?.requestTags(tagRequest.value).then((response) => {
                if (!response.tag_data) {
                  reject('No tags returned')
                  return
                }
                const tagList: Array<Optionable> = []
                response.tag_data.forEach((tag: Tag) => {
                  tagList.push({
                    value: tag.local_id,
                    label: tag.title
                  })
                })
                if (props.mockData) {
                  selectedTags.value.push(tagList[0])
                } else if (isEditMode.value) {
                  vocabularyData.value?.tags?.forEach((tag: Tag) => {
                    selectedTags.value.push({
                      value: tag.tag_id,
                      label: tag.title
                    })
                  })
                }
                tagOptions.value = tagList
                resolve(response)
              }).catch((err) => {
                reject(err)
              })
            })
          
            tagLoadingStatusSub = gracefulLoad(tagFetch, 800, 650).subscribe({
              next: (val: boolean) => {
                tagLoading.value = val
              },
              error: () => {
                tagLoading.value = false
                tagLoadingStatusSub?.unsubscribe()
              },
              complete: () => {
                tagLoading.value = false
                tagLoadingStatusSub?.unsubscribe()
              }
            }) */
            /*   postagFetch = new Promise((resolve, reject) => {
                vocabularyService?.requestPosTags(posTagRequest.value).then((response) => {
                  const postagList: Array<Optionable> = []
                  response.postag_data.forEach((postag: PosTag) => {
                    postagList.push({
                      value: postag.id,
                      label: postag.title
                    })
                  })
                  if (props.mockData) {
                    selectedPostags.value.push(postagList[0])
                  } else if (isEditMode.value) {
                    vocabularyData.value?.postags?.forEach((postag: PosTag) => {
                      selectedPostags.value.push({
                        value: postag.id,
                        label: postag.title
                      })
                    })
                  }
                  postagOptions.value = postagList
                  resolve(response)
                }).catch((err) => {
                  reject(err)
                })
              })
            
              postagLoadingStatusSub = gracefulLoad(postagFetch, 800, 650).subscribe({
                next: (val: boolean) => {
                  postagLoading.value = val
                },
                error: () => {
                  postagLoading.value = false
                  postagLoadingStatusSub?.unsubscribe()
                },
                complete: () => {
                  postagLoading.value = false
                  postagLoadingStatusSub?.unsubscribe()
                }
              }) */
        }
        __expose({
            submitLoader,
            submitAndCloseloading,
            forcePersistant
        });
        (0,runtime_core_esm_bundler/* onBeforeUnmount */.xo)(() => {
            japaneseWordsSub.forEach((jpInputStreamSub) => {
                jpInputStreamSub.unsubscribe();
            });
            exampleInputStreamSubs.forEach((exampleInputStreamSub) => {
                exampleInputStreamSub.unsubscribe();
            });
            vocabSuggLoadingSub.unsubscribe();
            liebiaoLoadingSub.unsubscribe();
            // tagLoadingStatusSub?.unsubscribe()
            // postagLoadingStatusSub?.unsubscribe()
        });
        // preload some components
        (0,runtime_core_esm_bundler/* defineAsyncComponent */.$V)(() => __webpack_require__.e(/* import() */ 996).then(__webpack_require__.bind(__webpack_require__, 90580)));
        (0,runtime_core_esm_bundler/* defineAsyncComponent */.$V)(() => Promise.all(/* import() */[__webpack_require__.e(996), __webpack_require__.e(914)]).then(__webpack_require__.bind(__webpack_require__, 77780)));
        const LiebiaoComponent = (0,runtime_core_esm_bundler/* defineAsyncComponent */.$V)(() => Promise.all(/* import() */[__webpack_require__.e(121), __webpack_require__.e(996), __webpack_require__.e(991)]).then(__webpack_require__.bind(__webpack_require__, 38545)));
        return (_ctx, _cache) => {
            const _component_q_btn = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-btn");
            const _component_q_separator = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-separator");
            const _component_q_spinner_pie = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-spinner-pie");
            const _component_q_icon = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-icon");
            const _component_q_input = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-input");
            const _component_q_resize_observer = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-resize-observer");
            const _component_q_card = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-card");
            const _component_q_chip = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-chip");
            const _component_q_tooltip = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-tooltip");
            const _component_q_file = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-file");
            const _component_q_checkbox = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-checkbox");
            const _component_q_form = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-form");
            const _component_q_avatar = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-avatar");
            const _component_q_card_section = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-card-section");
            const _component_q_card_actions = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-card-actions");
            const _directive_close_popup = (0,runtime_core_esm_bundler/* resolveDirective */.gN)("close-popup");
            return ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", NewVocabularyComponentvue_type_script_setup_true_lang_ts_hoisted_1, [
                (!(0,reactivity_esm_bundler/* unref */.R1)(appMode))
                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", NewVocabularyComponentvue_type_script_setup_true_lang_ts_hoisted_2, [
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
                            class: (0,shared_esm_bundler/* normalizeClass */.C4)(["row justify-between items-center q-mb-sm", { 'q-pl-sm': (0,reactivity_esm_bundler/* unref */.R1)($q).screen.xs, 'q-pl-md': (0,reactivity_esm_bundler/* unref */.R1)($q).screen.gt.xs }])
                        }, [
                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", NewVocabularyComponentvue_type_script_setup_true_lang_ts_hoisted_3, [
                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", {
                                    class: (0,shared_esm_bundler/* normalizeClass */.C4)(["q-my-none", { 'text-h6': (0,reactivity_esm_bundler/* unref */.R1)($q).screen.xs, 'text-h5': (0,reactivity_esm_bundler/* unref */.R1)($q).screen.gt.xs }])
                                }, (0,shared_esm_bundler/* toDisplayString */.v_)(isEditMode.value ? (0,reactivity_esm_bundler/* unref */.R1)($i18n).t('NewVocabularyComponent.titles.edit_mode') : (0,reactivity_esm_bundler/* unref */.R1)($i18n).t('NewVocabularyComponent.titles.new_mode')), 3),
                                (!isEditMode.value)
                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_btn, {
                                        key: 0,
                                        class: "q-ml-sm",
                                        flat: "",
                                        dense: "",
                                        "no-caps": "",
                                        icon: "file_download",
                                        color: "primary",
                                        label: "Import"
                                    }))
                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                            ]),
                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", NewVocabularyComponentvue_type_script_setup_true_lang_ts_hoisted_4, [
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                    flat: "",
                                    round: "",
                                    size: "1em",
                                    icon: "settings",
                                    color: "primary",
                                    onClick: _cache[0] || (_cache[0] = ($event) => ((0,reactivity_esm_bundler/* unref */.R1)(globalStore).openSettingsDialog('new_vocabulary')))
                                }),
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                    flat: "",
                                    round: "",
                                    icon: "help",
                                    color: "primary",
                                    size: "1em",
                                    onClick: _cache[1] || (_cache[1] = ($event) => ((0,reactivity_esm_bundler/* unref */.R1)(globalStore).openHelpDialog('new_vocabulary')))
                                }),
                                (advancedOptions.value && !(0,reactivity_esm_bundler/* unref */.R1)(appMode))
                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_btn, {
                                        key: 0,
                                        flat: "",
                                        round: "",
                                        icon: "cancel",
                                        color: "red",
                                        size: "1em",
                                        onClick: _cache[2] || (_cache[2] = ($event) => (toggleNewVocabForm(false)))
                                    }))
                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                            ])
                        ], 2),
                        (advancedOptions.value)
                            ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_separator, { key: 0 }))
                            : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                    ]))
                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                (0,runtime_core_esm_bundler/* createVNode */.bF)((0,reactivity_esm_bundler/* unref */.R1)(overlayscrollbars_vue/* OverlayScrollbarsComponent */.r), {
                    defer: "",
                    options: (0,reactivity_esm_bundler/* unref */.R1)(scrollbarOptions)
                }, {
                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", null, [
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_form, {
                                onSubmit: _cache[28] || (_cache[28] = ($event) => (onSubmit(false))),
                                onReset: onReset
                            }, {
                                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                    (!advancedOptions.value)
                                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", NewVocabularyComponentvue_type_script_setup_true_lang_ts_hoisted_5, [
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", NewVocabularyComponentvue_type_script_setup_true_lang_ts_hoisted_6, [
                                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
                                                    class: (0,shared_esm_bundler/* normalizeClass */.C4)(["col-12 col-md-6 q-mt-md", inputFieldClasses.value])
                                                }, [
                                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", NewVocabularyComponentvue_type_script_setup_true_lang_ts_hoisted_7, [
                                                        _cache[36] || (_cache[36] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "field-input-label q-my-none" }, "Japanese word/phrase", -1)),
                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_input, {
                                                            outlined: "",
                                                            dense: "",
                                                            onClick: _cache[5] || (_cache[5] = (0,runtime_dom_esm_bundler/* withModifiers */.D$)(($event) => (japaneseWordFocused()), ["stop", "prevent"])),
                                                            class: "jp-font-input",
                                                            modelValue: japaneseWords[0].value,
                                                            "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => ((japaneseWords[0].value) = $event)),
                                                            placeholder: "Enter Japanese words..."
                                                        }, {
                                                            append: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                (checkingVocab.value)
                                                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_spinner_pie, {
                                                                        key: 0,
                                                                        color: "primary"
                                                                    }))
                                                                    : ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, { key: 1 }, [], 64)),
                                                                (japaneseWords[0].value.length > 0)
                                                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_icon, {
                                                                        key: 2,
                                                                        name: "cancel",
                                                                        onClick: _cache[3] || (_cache[3] = (0,runtime_dom_esm_bundler/* withModifiers */.D$)(($event) => (clearJpInput(0)), ["stop", "prevent"])),
                                                                        color: "red",
                                                                        class: "cursor-pointer"
                                                                    }))
                                                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                                                            ]),
                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                ((0,reactivity_esm_bundler/* unref */.R1)(userSettings).new_vocab_form.vocab_suggestions && !checkingVocab.value)
                                                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)((0,reactivity_esm_bundler/* unref */.R1)(QMenu/* default */.A), {
                                                                        key: 0,
                                                                        ref_key: "dropdownVocabSuggMenu",
                                                                        ref: dropdownVocabSuggMenu,
                                                                        "no-parent-event": "",
                                                                        fit: "",
                                                                        "no-focus": "",
                                                                        modelValue: vocabSuggestionsDropdown.value,
                                                                        "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => ((vocabSuggestionsDropdown).value = $event))
                                                                    }, {
                                                                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(VocabSuggestionsComponent, {
                                                                                ref_key: "dropdownVocabSuggComponent",
                                                                                ref: dropdownVocabSuggComponent,
                                                                                "dropdown-mode": "",
                                                                                "dropdown-mode-max-count": suggestionsMax,
                                                                                onOnSuggestionSelected: selectSuggestion,
                                                                                onOnFuriganaSelected: selectFuriganaSuggestion,
                                                                                onOnMoreClicked: openVocabSuggestionsDialog
                                                                            }, null, 512)
                                                                        ]),
                                                                        _: 1
                                                                    }, 8, ["modelValue"]))
                                                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                                                            ]),
                                                            _: 1
                                                        }, 8, ["modelValue"])
                                                    ])
                                                ], 2),
                                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
                                                    class: (0,shared_esm_bundler/* normalizeClass */.C4)(["col-12 col-md-6 column q-mt-md", inputFieldClasses.value]),
                                                    style: { "align-self": "stretch" }
                                                }, [
                                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", NewVocabularyComponentvue_type_script_setup_true_lang_ts_hoisted_8, [
                                                        _cache[37] || (_cache[37] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "field-input-label q-my-none" }, "Reading (kana/romaji)", -1)),
                                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", NewVocabularyComponentvue_type_script_setup_true_lang_ts_hoisted_9, [
                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_resize_observer, { onResize: onReadingFormResize }),
                                                            ((0,reactivity_esm_bundler/* unref */.R1)(userSettings).new_vocab_form.readingMode === 'simple')
                                                                ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", NewVocabularyComponentvue_type_script_setup_true_lang_ts_hoisted_10, [
                                                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_input, {
                                                                        dense: "",
                                                                        modelValue: readings[0].value.readingInput,
                                                                        "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => ((readings[0].value.readingInput) = $event)),
                                                                        outlined: "",
                                                                        style: { "flex-grow": "1" },
                                                                        class: "jp-font-input"
                                                                    }, null, 8, ["modelValue"])
                                                                ]))
                                                                : (readings[0].value.category !== 'mixed')
                                                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", NewVocabularyComponentvue_type_script_setup_true_lang_ts_hoisted_11, [
                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_input, {
                                                                            dense: "",
                                                                            modelValue: readings[0].value.readingInput,
                                                                            "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => ((readings[0].value.readingInput) = $event)),
                                                                            outlined: "",
                                                                            style: { "flex-grow": "1" },
                                                                            class: "jp-font-input",
                                                                            disable: readings[0].value.category === 'kana'
                                                                        }, null, 8, ["modelValue", "disable"])
                                                                    ]))
                                                                    : (readings[0].value.category === 'mixed')
                                                                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", NewVocabularyComponentvue_type_script_setup_true_lang_ts_hoisted_12, [
                                                                            (readingEditToggles.value[0])
                                                                                ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", NewVocabularyComponentvue_type_script_setup_true_lang_ts_hoisted_13, [
                                                                                    ((0,runtime_core_esm_bundler/* openBlock */.uX)(true), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, null, (0,runtime_core_esm_bundler/* renderList */.pI)(readings[0].value.tokens, (token, index) => {
                                                                                        return ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", {
                                                                                            key: `0_${index}`,
                                                                                            class: (0,shared_esm_bundler/* normalizeClass */.C4)([{ reverse: (0,reactivity_esm_bundler/* unref */.R1)(globalStore).userSettings.rubyMode == 'bottom' }, "q-ma-none q-pa-none column items-center justify-end"])
                                                                                        }, [
                                                                                            (token.furigana !== undefined)
                                                                                                ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_14, [
                                                                                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_input, {
                                                                                                        modelValue: token.furigana,
                                                                                                        "onUpdate:modelValue": ($event) => ((token.furigana) = $event),
                                                                                                        "input-class": { 'furigana-input': true },
                                                                                                        "input-style": { textAlign: 'center' },
                                                                                                        outlined: "",
                                                                                                        dense: ""
                                                                                                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                                                                                                ]))
                                                                                                : ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("p", _hoisted_15, " ")),
                                                                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", _hoisted_16, (0,shared_esm_bundler/* toDisplayString */.v_)(token.base), 1)
                                                                                        ], 2));
                                                                                    }), 128)),
                                                                                    (autogenReadings.value)
                                                                                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_17, [
                                                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                                                                                flat: "",
                                                                                                round: "",
                                                                                                icon: "check",
                                                                                                color: "primary",
                                                                                                onClick: _cache[9] || (_cache[9] = ($event) => (saveReadingEdit(0)))
                                                                                            }),
                                                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                                                                                flat: "",
                                                                                                round: "",
                                                                                                icon: "cancel",
                                                                                                color: "red",
                                                                                                onClick: _cache[10] || (_cache[10] = ($event) => (cancelReadingEdit(0)))
                                                                                            })
                                                                                        ]))
                                                                                        : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                                                                                ]))
                                                                                : ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_card, {
                                                                                    key: 1,
                                                                                    class: "q-pa-xs",
                                                                                    flat: "",
                                                                                    bordered: ""
                                                                                }, {
                                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_18, [
                                                                                            (readings[0].value.rubyResult.length > 0)
                                                                                                ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("p", {
                                                                                                    key: 0,
                                                                                                    innerHTML: readings[0].value.rubyResult,
                                                                                                    class: "q-my-none q-ml-sm"
                                                                                                }, null, 8, _hoisted_19))
                                                                                                : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                                                                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", null, [
                                                                                                (!readingLoaders.value[0])
                                                                                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_btn, {
                                                                                                        key: 0,
                                                                                                        flat: "",
                                                                                                        round: "",
                                                                                                        color: "primary",
                                                                                                        icon: "edit",
                                                                                                        padding: "6px",
                                                                                                        class: "q-ml-sm",
                                                                                                        onClick: _cache[11] || (_cache[11] = ($event) => (openReadingEdit(0)))
                                                                                                    }))
                                                                                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                                                                                                (!readingLoaders.value[0])
                                                                                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_btn, {
                                                                                                        key: 1,
                                                                                                        flat: "",
                                                                                                        round: "",
                                                                                                        color: "green",
                                                                                                        icon: "replay",
                                                                                                        padding: "6px"
                                                                                                    }))
                                                                                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                                                                                                (readingLoaders.value[0])
                                                                                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_spinner_pie, {
                                                                                                        key: 2,
                                                                                                        color: "primary",
                                                                                                        padding: "6px"
                                                                                                    }))
                                                                                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                                                                                            ])
                                                                                        ])
                                                                                    ]),
                                                                                    _: 1
                                                                                }))
                                                                        ]))
                                                                        : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                                                        ])
                                                    ])
                                                ], 2)
                                            ]),
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_20, [
                                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
                                                    class: (0,shared_esm_bundler/* normalizeClass */.C4)(["col-12 col-md-6 q-mt-md", inputFieldClasses.value])
                                                }, [
                                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_21, [
                                                        _cache[38] || (_cache[38] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "field-input-label q-my-none" }, "English translation", -1)),
                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_input, {
                                                            dense: "",
                                                            outlined: "",
                                                            modelValue: englishes[0].value,
                                                            "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => ((englishes[0].value) = $event)),
                                                            placeholder: "Enter English translation..."
                                                        }, null, 8, ["modelValue"])
                                                    ])
                                                ], 2),
                                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
                                                    class: (0,shared_esm_bundler/* normalizeClass */.C4)(["col-12 col-md-6 q-mt-md", [{}, inputFieldClasses.value]])
                                                }, [
                                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_22, [
                                                        _cache[39] || (_cache[39] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "field-input-label q-my-none" }, "English translation", -1)),
                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_input, {
                                                            dense: "",
                                                            outlined: "",
                                                            modelValue: englishes[1].value,
                                                            "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => ((englishes[1].value) = $event)),
                                                            placeholder: "Enter English translation..."
                                                        }, null, 8, ["modelValue"])
                                                    ])
                                                ], 2)
                                            ]),
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_23, [
                                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
                                                    class: (0,shared_esm_bundler/* normalizeClass */.C4)(["col-12 col-md-6 q-mt-md", inputFieldClasses.value])
                                                }, [
                                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_24, [
                                                        _cache[41] || (_cache[41] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "field-input-label q-my-none" }, "Tags", -1)),
                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)((0,reactivity_esm_bundler/* unref */.R1)(QSelect/* default */.A), {
                                                            dense: "",
                                                            outlined: "",
                                                            modelValue: selectedTags.value,
                                                            "onUpdate:modelValue": _cache[16] || (_cache[16] = ($event) => ((selectedTags).value = $event)),
                                                            multiple: "",
                                                            options: tagOptions.value
                                                        }, (0,runtime_core_esm_bundler/* createSlots */.eX)({
                                                            "selected-item": (0,runtime_core_esm_bundler/* withCtx */.k6)((scope) => [
                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_chip, {
                                                                    removable: "",
                                                                    onRemove: ($event) => (scope.removeAtIndex(scope.index)),
                                                                    tabindex: scope.tabindex,
                                                                    color: "secondary",
                                                                    "text-color": "white",
                                                                    icon: "sell"
                                                                }, {
                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                        (0,runtime_core_esm_bundler/* createTextVNode */.eW)((0,shared_esm_bundler/* toDisplayString */.v_)(scope.opt.label), 1)
                                                                    ]),
                                                                    _: 2
                                                                }, 1032, ["onRemove", "tabindex"])
                                                            ]),
                                                            append: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                                                    flat: "",
                                                                    round: "",
                                                                    color: "primary",
                                                                    icon: "add",
                                                                    onClick: [
                                                                        _cache[14] || (_cache[14] = ($event) => (toggleTagMenu(true))),
                                                                        _cache[15] || (_cache[15] = (0,runtime_dom_esm_bundler/* withModifiers */.D$)(() => { }, ["stop", "prevent"]))
                                                                    ]
                                                                }, {
                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_tooltip, { class: "bg-purple text-body2" }, {
                                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => _cache[40] || (_cache[40] = [
                                                                                (0,runtime_core_esm_bundler/* createTextVNode */.eW)(" Add new tag ")
                                                                            ])),
                                                                            _: 1
                                                                        })
                                                                    ]),
                                                                    _: 1
                                                                })
                                                            ]),
                                                            _: 2
                                                        }, [
                                                            (selectedTags.value.length < 1)
                                                                ? {
                                                                    name: "prepend",
                                                                    fn: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, { name: "sell" })
                                                                    ]),
                                                                    key: "0"
                                                                }
                                                                : undefined
                                                        ]), 1032, ["modelValue", "options"])
                                                    ])
                                                ], 2),
                                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
                                                    class: (0,shared_esm_bundler/* normalizeClass */.C4)(["col-12 col-md-6 q-mt-md", inputFieldClasses.value])
                                                }, [
                                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_25, [
                                                        _cache[43] || (_cache[43] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "field-input-label q-my-none" }, "Lists", -1)),
                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)((0,reactivity_esm_bundler/* unref */.R1)(QField/* default */.A), {
                                                            ref_key: "liebiaoField",
                                                            ref: liebiaoField,
                                                            outlined: "",
                                                            dense: "",
                                                            onClick: labelFieldSelected,
                                                            class: "cursor-pointer",
                                                            clearable: ""
                                                        }, (0,runtime_core_esm_bundler/* createSlots */.eX)({
                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_26, [
                                                                    ((0,runtime_core_esm_bundler/* openBlock */.uX)(true), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, null, (0,runtime_core_esm_bundler/* renderList */.pI)(selectedLiebiaos.value, (selectedLiebiao, index) => {
                                                                        return ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_chip, {
                                                                            key: index,
                                                                            color: "primary",
                                                                            "text-color": "white",
                                                                            icon: "ballot"
                                                                        }, {
                                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", _hoisted_27, [
                                                                                    ((0,runtime_core_esm_bundler/* openBlock */.uX)(true), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, null, (0,runtime_core_esm_bundler/* renderList */.pI)((0,reactivity_esm_bundler/* unref */.R1)(helpers/* getLiebiaoTitlePath */.XS)(selectedLiebiao), (liebiaoTitle, index) => {
                                                                                        return ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, {
                                                                                            key: `titles${index}`
                                                                                        }, [
                                                                                            (0,runtime_core_esm_bundler/* createTextVNode */.eW)((0,shared_esm_bundler/* toDisplayString */.v_)(liebiaoTitle) + " ", 1),
                                                                                            (index < (0,reactivity_esm_bundler/* unref */.R1)(helpers/* getLiebiaoTitlePath */.XS)(selectedLiebiao).length - 1)
                                                                                                ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_icon, {
                                                                                                    key: 0,
                                                                                                    class: "",
                                                                                                    size: "1.5em",
                                                                                                    name: "chevron_right"
                                                                                                }))
                                                                                                : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                                                                                        ], 64));
                                                                                    }), 128))
                                                                                ])
                                                                            ]),
                                                                            _: 2
                                                                        }, 1024));
                                                                    }), 128)),
                                                                    (selectedLiebiaos.value.length > 0)
                                                                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_btn, {
                                                                            key: 0,
                                                                            flat: "",
                                                                            round: "",
                                                                            color: liebiaoLock.value ? 'primary' : 'white',
                                                                            icon: liebiaoLock.value ? 'lock' : 'lock_open',
                                                                            onClick: (0,runtime_dom_esm_bundler/* withModifiers */.D$)(toggleLiebiaoLock, ["stop", "prevent"])
                                                                        }, {
                                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_tooltip, null, {
                                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => _cache[42] || (_cache[42] = [
                                                                                        (0,runtime_core_esm_bundler/* createTextVNode */.eW)(" When enabled (icon is blue), your list selection is not cleared after submitting a vocabulary. ")
                                                                                    ])),
                                                                                    _: 1
                                                                                })
                                                                            ]),
                                                                            _: 1
                                                                        }, 8, ["color", "icon"]))
                                                                        : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                                                                    (selectedLiebiaos.value.length > 0)
                                                                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_btn, {
                                                                            key: 1,
                                                                            flat: "",
                                                                            round: "",
                                                                            color: "red",
                                                                            icon: "close",
                                                                            onClick: (0,runtime_dom_esm_bundler/* withModifiers */.D$)(clearSelectedLiebiaos, ["stop", "prevent"])
                                                                        }))
                                                                        : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                                                                ])
                                                            ]),
                                                            _: 2
                                                        }, [
                                                            (selectedLiebiaos.value.length === 0)
                                                                ? {
                                                                    name: "prepend",
                                                                    fn: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, { name: "ballot" })
                                                                    ]),
                                                                    key: "0"
                                                                }
                                                                : undefined,
                                                            (selectedLiebiaos.value.length === 0)
                                                                ? {
                                                                    name: "append",
                                                                    fn: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, { name: "arrow_drop_down" })
                                                                    ]),
                                                                    key: "1"
                                                                }
                                                                : undefined
                                                        ]), 1536)
                                                    ])
                                                ], 2)
                                            ])
                                        ]))
                                        : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                                    (advancedOptions.value)
                                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_28, [
                                            ((0,runtime_core_esm_bundler/* openBlock */.uX)(true), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, null, (0,runtime_core_esm_bundler/* renderList */.pI)(japaneseWordCount.value, (index) => {
                                                return ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", {
                                                    key: index,
                                                    class: "row"
                                                }, [
                                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
                                                        class: (0,shared_esm_bundler/* normalizeClass */.C4)(["col-12 col-md-6 column", [{ 'q-mt-sm': index === 2, 'q-mt-md': index !== 2 }, inputFieldClasses.value]])
                                                    }, [
                                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_29, [
                                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", _hoisted_30, (0,shared_esm_bundler/* toDisplayString */.v_)(index == 1 ? 'Japanese word/phrase' : `Variant ${index - 1}`), 1),
                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_input, {
                                                                outlined: "",
                                                                dense: "",
                                                                onClick: _cache[18] || (_cache[18] = (0,runtime_dom_esm_bundler/* withModifiers */.D$)(($event) => (japaneseWordFocused()), ["stop", "prevent"])),
                                                                class: "jp-font-input",
                                                                modelValue: japaneseWords[index - 1].value,
                                                                "onUpdate:modelValue": ($event) => ((japaneseWords[index - 1].value) = $event),
                                                                placeholder: "Enter Japanese words..."
                                                            }, {
                                                                append: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                    (index === 1 && checkingVocab.value)
                                                                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_spinner_pie, {
                                                                            key: 0,
                                                                            color: "primary"
                                                                        }))
                                                                        : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                                                                    (japaneseWords[index - 1].value.length > 0)
                                                                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_icon, {
                                                                            key: 1,
                                                                            name: "cancel",
                                                                            onClick: (0,runtime_dom_esm_bundler/* withModifiers */.D$)(($event) => (clearJpInput(index - 1)), ["stop", "prevent"]),
                                                                            color: "red",
                                                                            class: "cursor-pointer"
                                                                        }, null, 8, ["onClick"]))
                                                                        : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                                                                ]),
                                                                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                    (index === 1 && (0,reactivity_esm_bundler/* unref */.R1)(userSettings).new_vocab_form.vocab_suggestions && !checkingVocab.value)
                                                                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)((0,reactivity_esm_bundler/* unref */.R1)(QMenu/* default */.A), {
                                                                            key: 0,
                                                                            ref_for: true,
                                                                            ref_key: "dropdownVocabSuggMenu",
                                                                            ref: dropdownVocabSuggMenu,
                                                                            "no-parent-event": "",
                                                                            fit: "",
                                                                            "no-focus": "",
                                                                            modelValue: vocabSuggestionsDropdown.value,
                                                                            "onUpdate:modelValue": _cache[17] || (_cache[17] = ($event) => ((vocabSuggestionsDropdown).value = $event))
                                                                        }, {
                                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(VocabSuggestionsComponent, {
                                                                                    ref_for: true,
                                                                                    ref_key: "dropdownVocabSuggComponent",
                                                                                    ref: dropdownVocabSuggComponent,
                                                                                    "dropdown-mode": "",
                                                                                    "dropdown-mode-max-count": suggestionsMax,
                                                                                    onOnSuggestionSelected: selectSuggestion,
                                                                                    onOnFuriganaSelected: selectFuriganaSuggestion,
                                                                                    onOnMoreClicked: openVocabSuggestionsDialog
                                                                                }, null, 512)
                                                                            ]),
                                                                            _: 1
                                                                        }, 8, ["modelValue"]))
                                                                        : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                                                                ]),
                                                                _: 2
                                                            }, 1032, ["modelValue", "onUpdate:modelValue"])
                                                        ])
                                                    ], 2),
                                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
                                                        class: (0,shared_esm_bundler/* normalizeClass */.C4)(["col-12 col-md-6 column", [{ 'q-mt-sm': (0,reactivity_esm_bundler/* unref */.R1)($q).screen.gt.sm && index === 2, 'q-mt-md': (0,reactivity_esm_bundler/* unref */.R1)($q).screen.lt.md || ((0,reactivity_esm_bundler/* unref */.R1)($q).screen.gt.sm && index !== 2) }, inputFieldClasses.value]]),
                                                        style: { "align-self": "stretch" }
                                                    }, [
                                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_31, [
                                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", _hoisted_32, (0,shared_esm_bundler/* toDisplayString */.v_)(index == 1 ? 'Reading' : `Reading for variant ${index - 1}`), 1),
                                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_33, [
                                                                ((0,reactivity_esm_bundler/* unref */.R1)(userSettings).new_vocab_form.readingMode === 'simple')
                                                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_34, [
                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_input, {
                                                                            dense: "",
                                                                            modelValue: readings[index - 1].value.readingInput,
                                                                            "onUpdate:modelValue": ($event) => ((readings[index - 1].value.readingInput) = $event),
                                                                            outlined: "",
                                                                            style: { "flex-grow": "1" },
                                                                            class: "jp-font-input"
                                                                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                                                                    ]))
                                                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                                                                (readings[index - 1].value.category !== 'mixed')
                                                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_35, [
                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_input, {
                                                                            dense: "",
                                                                            modelValue: readings[index - 1].value.readingInput,
                                                                            "onUpdate:modelValue": ($event) => ((readings[index - 1].value.readingInput) = $event),
                                                                            disable: readingLoaders.value[index - 1] && autogenReadings.value,
                                                                            outlined: "",
                                                                            style: { "flex-grow": "1" },
                                                                            class: "jp-font-input"
                                                                        }, (0,runtime_core_esm_bundler/* createSlots */.eX)({ _: 2 }, [
                                                                            (readingLoaders.value[index - 1] && autogenReadings.value)
                                                                                ? {
                                                                                    name: "prepend",
                                                                                    fn: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_spinner_pie, { color: "primary" })
                                                                                    ]),
                                                                                    key: "0"
                                                                                }
                                                                                : undefined,
                                                                            (readingLoaders.value[index - 1] && !autogenReadings.value)
                                                                                ? {
                                                                                    name: "append",
                                                                                    fn: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_spinner_pie, { color: "primary" })
                                                                                    ]),
                                                                                    key: "1"
                                                                                }
                                                                                : undefined
                                                                        ]), 1032, ["modelValue", "onUpdate:modelValue", "disable"])
                                                                    ]))
                                                                    : (readings[index - 1].value.category === 'mixed')
                                                                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_36, [
                                                                            (readingEditToggles.value[index - 1] || !autogenReadings.value)
                                                                                ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_37, [
                                                                                    ((0,runtime_core_esm_bundler/* openBlock */.uX)(true), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, null, (0,runtime_core_esm_bundler/* renderList */.pI)(readings[index - 1].value.tokens, (token, rstreamIndex) => {
                                                                                        return ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", {
                                                                                            key: `0_${rstreamIndex}`,
                                                                                            class: (0,shared_esm_bundler/* normalizeClass */.C4)([{ reverse: (0,reactivity_esm_bundler/* unref */.R1)(globalStore).userSettings.rubyMode == 'bottom' }, "q-ma-none q-pa-none column items-center justify-end"])
                                                                                        }, [
                                                                                            (token.furigana !== undefined)
                                                                                                ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_38, [
                                                                                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_input, {
                                                                                                        modelValue: token.furigana,
                                                                                                        "onUpdate:modelValue": ($event) => ((token.furigana) = $event),
                                                                                                        "input-class": { 'furigana-input': true },
                                                                                                        "input-style": { textAlign: 'center' },
                                                                                                        outlined: "",
                                                                                                        dense: ""
                                                                                                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                                                                                                ]))
                                                                                                : ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("p", _hoisted_39, " ")),
                                                                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", _hoisted_40, (0,shared_esm_bundler/* toDisplayString */.v_)(token.base), 1)
                                                                                        ], 2));
                                                                                    }), 128)),
                                                                                    (autogenReadings.value)
                                                                                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_41, [
                                                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                                                                                flat: "",
                                                                                                round: "",
                                                                                                icon: "check",
                                                                                                color: "primary",
                                                                                                onClick: ($event) => (saveReadingEdit(index - 1))
                                                                                            }, null, 8, ["onClick"]),
                                                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                                                                                flat: "",
                                                                                                round: "",
                                                                                                icon: "cancel",
                                                                                                color: "red",
                                                                                                onClick: ($event) => (cancelReadingEdit(index - 1))
                                                                                            }, null, 8, ["onClick"])
                                                                                        ]))
                                                                                        : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                                                                                ]))
                                                                                : ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_card, {
                                                                                    key: 1,
                                                                                    class: "q-pa-xs",
                                                                                    flat: "",
                                                                                    bordered: ""
                                                                                }, {
                                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_42, [
                                                                                            (readings[index - 1].value.rubyResult.length > 0)
                                                                                                ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("p", {
                                                                                                    key: 0,
                                                                                                    innerHTML: readings[index - 1].value.rubyResult,
                                                                                                    class: "q-my-none q-ml-sm"
                                                                                                }, null, 8, _hoisted_43))
                                                                                                : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                                                                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", null, [
                                                                                                (!readingLoaders.value[index - 1])
                                                                                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_btn, {
                                                                                                        key: 0,
                                                                                                        flat: "",
                                                                                                        round: "",
                                                                                                        color: "primary",
                                                                                                        icon: "edit",
                                                                                                        padding: "6px",
                                                                                                        class: "q-ml-sm",
                                                                                                        onClick: ($event) => (openReadingEdit(index - 1))
                                                                                                    }, null, 8, ["onClick"]))
                                                                                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                                                                                                (!readingLoaders.value[index - 1])
                                                                                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_btn, {
                                                                                                        key: 1,
                                                                                                        flat: "",
                                                                                                        round: "",
                                                                                                        color: "green",
                                                                                                        icon: "replay",
                                                                                                        padding: "6px"
                                                                                                    }))
                                                                                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                                                                                                (readingLoaders.value[index - 1])
                                                                                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_spinner_pie, {
                                                                                                        key: 2,
                                                                                                        color: "primary",
                                                                                                        padding: "6px"
                                                                                                    }))
                                                                                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                                                                                            ])
                                                                                        ])
                                                                                    ]),
                                                                                    _: 2
                                                                                }, 1024))
                                                                        ]))
                                                                        : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                                                            ])
                                                        ])
                                                    ], 2)
                                                ]));
                                            }), 128)),
                                            (japaneseWordCount.value <= (0,reactivity_esm_bundler/* unref */.R1)(applicationSettings/* VOCABULARY_MAX_VARIANTS */.rC))
                                                ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_44, [
                                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
                                                        class: (0,shared_esm_bundler/* normalizeClass */.C4)(["col-12 col-md-6 q-mt-md", inputFieldClasses.value])
                                                    }, [
                                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_45, [
                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                                                class: "",
                                                                color: "primary",
                                                                icon: "add",
                                                                size: "sm",
                                                                label: "Variant",
                                                                onClick: addVariant
                                                            })
                                                        ])
                                                    ], 2),
                                                    _cache[44] || (_cache[44] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", { class: "col-12 col-md-6 q-px-lg q-mt-md" }, [
                                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", { class: "field-wrapper" })
                                                    ], -1))
                                                ]))
                                                : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_separator, {
                                                inset: "",
                                                class: "q-mt-lg"
                                            }),
                                            ((0,runtime_core_esm_bundler/* openBlock */.uX)(true), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, null, (0,runtime_core_esm_bundler/* renderList */.pI)(Math.ceil(englishes.length / 2), (index) => {
                                                return ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", {
                                                    key: index,
                                                    class: "row"
                                                }, [
                                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
                                                        class: (0,shared_esm_bundler/* normalizeClass */.C4)(["col-12 col-md-6 q-mt-md", inputFieldClasses.value])
                                                    }, [
                                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_46, [
                                                            (englishes[((index * 2) - 1) - 1] !== undefined)
                                                                ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, { key: 0 }, [
                                                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", _hoisted_47, "English " + (0,shared_esm_bundler/* toDisplayString */.v_)(((index * 2) - 1)), 1),
                                                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_input, {
                                                                        modelValue: englishes[((index * 2) - 1) - 1].value,
                                                                        "onUpdate:modelValue": ($event) => ((englishes[((index * 2) - 1) - 1].value) = $event),
                                                                        dense: "",
                                                                        outlined: "",
                                                                        placeholder: "Enter English translation..."
                                                                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                                                                ], 64))
                                                                : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                                                        ])
                                                    ], 2),
                                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
                                                        class: (0,shared_esm_bundler/* normalizeClass */.C4)(["col-12 col-md-6 q-mt-md", inputFieldClasses.value])
                                                    }, [
                                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_48, [
                                                            (englishes[(index * 2) - 1] !== undefined)
                                                                ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, { key: 0 }, [
                                                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", _hoisted_49, "English " + (0,shared_esm_bundler/* toDisplayString */.v_)(index * 2), 1),
                                                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_input, {
                                                                        modelValue: englishes[(index * 2) - 1].value,
                                                                        "onUpdate:modelValue": ($event) => ((englishes[(index * 2) - 1].value) = $event),
                                                                        dense: "",
                                                                        outlined: "",
                                                                        placeholder: "Enter English translation..."
                                                                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                                                                ], 64))
                                                                : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                                                        ])
                                                    ], 2)
                                                ]));
                                            }), 128)),
                                            (englishes.length < (0,reactivity_esm_bundler/* unref */.R1)(applicationSettings/* VOCABULARY_MAX_ENGLISHES */.jc))
                                                ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_50, [
                                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
                                                        class: (0,shared_esm_bundler/* normalizeClass */.C4)(["col-12 col-md-6 q-mt-md row justify-start items-center", inputFieldClasses.value])
                                                    }, [
                                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_51, [
                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                                                color: "primary",
                                                                icon: "add",
                                                                size: "sm",
                                                                label: "English",
                                                                onClick: addEnglish
                                                            })
                                                        ])
                                                    ], 2),
                                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
                                                        class: (0,shared_esm_bundler/* normalizeClass */.C4)(["col-12 col-md-6 q-mt-md", inputFieldClasses.value])
                                                    }, _cache[45] || (_cache[45] = [
                                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", { class: "field-wrapper" }, null, -1)
                                                    ]), 2)
                                                ]))
                                                : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_separator, {
                                                inset: "",
                                                class: "q-mt-lg"
                                            }),
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_52, [
                                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
                                                    class: (0,shared_esm_bundler/* normalizeClass */.C4)(["col-12 col-md-6 q-mt-md", inputFieldClasses.value])
                                                }, [
                                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_53, [
                                                        _cache[47] || (_cache[47] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "field-input-label q-my-none" }, "Tags", -1)),
                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)((0,reactivity_esm_bundler/* unref */.R1)(QSelect/* default */.A), {
                                                            dense: "",
                                                            outlined: "",
                                                            modelValue: selectedTags.value,
                                                            "onUpdate:modelValue": _cache[21] || (_cache[21] = ($event) => ((selectedTags).value = $event)),
                                                            multiple: "",
                                                            options: tagOptions.value
                                                        }, (0,runtime_core_esm_bundler/* createSlots */.eX)({
                                                            "selected-item": (0,runtime_core_esm_bundler/* withCtx */.k6)((scope) => [
                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_chip, {
                                                                    removable: "",
                                                                    onRemove: ($event) => (scope.removeAtIndex(scope.index)),
                                                                    tabindex: scope.tabindex,
                                                                    color: "secondary",
                                                                    "text-color": "white",
                                                                    icon: "sell"
                                                                }, {
                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                        (0,runtime_core_esm_bundler/* createTextVNode */.eW)((0,shared_esm_bundler/* toDisplayString */.v_)(scope.opt.label), 1)
                                                                    ]),
                                                                    _: 2
                                                                }, 1032, ["onRemove", "tabindex"])
                                                            ]),
                                                            append: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                                                    flat: "",
                                                                    round: "",
                                                                    color: "primary",
                                                                    icon: "add",
                                                                    onClick: [
                                                                        _cache[19] || (_cache[19] = ($event) => (toggleTagMenu(true))),
                                                                        _cache[20] || (_cache[20] = (0,runtime_dom_esm_bundler/* withModifiers */.D$)(() => { }, ["stop", "prevent"]))
                                                                    ]
                                                                }, {
                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_tooltip, { class: "bg-purple text-body2" }, {
                                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => _cache[46] || (_cache[46] = [
                                                                                (0,runtime_core_esm_bundler/* createTextVNode */.eW)(" Add new tag ")
                                                                            ])),
                                                                            _: 1
                                                                        })
                                                                    ]),
                                                                    _: 1
                                                                })
                                                            ]),
                                                            _: 2
                                                        }, [
                                                            (selectedTags.value.length < 1)
                                                                ? {
                                                                    name: "prepend",
                                                                    fn: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, { name: "sell" })
                                                                    ]),
                                                                    key: "0"
                                                                }
                                                                : undefined
                                                        ]), 1032, ["modelValue", "options"])
                                                    ])
                                                ], 2),
                                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
                                                    class: (0,shared_esm_bundler/* normalizeClass */.C4)(["col-12 col-md-6 q-mt-md", inputFieldClasses.value])
                                                }, [
                                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_54, [
                                                        _cache[49] || (_cache[49] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "field-input-label q-my-none" }, "Lists", -1)),
                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)((0,reactivity_esm_bundler/* unref */.R1)(QField/* default */.A), {
                                                            ref_key: "liebiaoField",
                                                            ref: liebiaoField,
                                                            outlined: "",
                                                            dense: "",
                                                            onClick: labelFieldSelected,
                                                            class: "cursor-pointer",
                                                            clearable: ""
                                                        }, (0,runtime_core_esm_bundler/* createSlots */.eX)({
                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_55, [
                                                                    ((0,runtime_core_esm_bundler/* openBlock */.uX)(true), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, null, (0,runtime_core_esm_bundler/* renderList */.pI)(selectedLiebiaos.value, (selectedLiebiao, index) => {
                                                                        return ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_chip, {
                                                                            key: index,
                                                                            color: "primary",
                                                                            "text-color": "white",
                                                                            icon: "ballot"
                                                                        }, {
                                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", _hoisted_56, [
                                                                                    ((0,runtime_core_esm_bundler/* openBlock */.uX)(true), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, null, (0,runtime_core_esm_bundler/* renderList */.pI)((0,reactivity_esm_bundler/* unref */.R1)(helpers/* getLiebiaoTitlePath */.XS)(selectedLiebiao), (liebiaoTitle, index) => {
                                                                                        return ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, {
                                                                                            key: `titles${index}`
                                                                                        }, [
                                                                                            (0,runtime_core_esm_bundler/* createTextVNode */.eW)((0,shared_esm_bundler/* toDisplayString */.v_)(liebiaoTitle) + " ", 1),
                                                                                            (index < (0,reactivity_esm_bundler/* unref */.R1)(helpers/* getLiebiaoTitlePath */.XS)(selectedLiebiao).length - 1)
                                                                                                ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_icon, {
                                                                                                    key: 0,
                                                                                                    class: "",
                                                                                                    size: "1.5em",
                                                                                                    name: "chevron_right"
                                                                                                }))
                                                                                                : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                                                                                        ], 64));
                                                                                    }), 128))
                                                                                ])
                                                                            ]),
                                                                            _: 2
                                                                        }, 1024));
                                                                    }), 128)),
                                                                    (selectedLiebiaos.value.length > 0)
                                                                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_btn, {
                                                                            key: 0,
                                                                            flat: "",
                                                                            round: "",
                                                                            color: liebiaoLock.value ? 'primary' : 'white',
                                                                            icon: liebiaoLock.value ? 'lock' : 'lock_open',
                                                                            onClick: (0,runtime_dom_esm_bundler/* withModifiers */.D$)(toggleLiebiaoLock, ["stop", "prevent"])
                                                                        }, {
                                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_tooltip, null, {
                                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => _cache[48] || (_cache[48] = [
                                                                                        (0,runtime_core_esm_bundler/* createTextVNode */.eW)(" When enabled (icon is blue), your list selection is not cleared after submitting a vocabulary. ")
                                                                                    ])),
                                                                                    _: 1
                                                                                })
                                                                            ]),
                                                                            _: 1
                                                                        }, 8, ["color", "icon"]))
                                                                        : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                                                                    (selectedLiebiaos.value.length > 0)
                                                                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_btn, {
                                                                            key: 1,
                                                                            flat: "",
                                                                            round: "",
                                                                            color: "red",
                                                                            icon: "close",
                                                                            onClick: (0,runtime_dom_esm_bundler/* withModifiers */.D$)(clearSelectedLiebiaos, ["stop", "prevent"])
                                                                        }))
                                                                        : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                                                                ])
                                                            ]),
                                                            _: 2
                                                        }, [
                                                            (selectedLiebiaos.value.length === 0)
                                                                ? {
                                                                    name: "prepend",
                                                                    fn: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, { name: "ballot" })
                                                                    ]),
                                                                    key: "0"
                                                                }
                                                                : undefined,
                                                            (selectedLiebiaos.value.length === 0)
                                                                ? {
                                                                    name: "append",
                                                                    fn: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, { name: "arrow_drop_down" })
                                                                    ]),
                                                                    key: "1"
                                                                }
                                                                : undefined
                                                        ]), 1536)
                                                    ])
                                                ], 2)
                                            ]),
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_57, [
                                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
                                                    class: (0,shared_esm_bundler/* normalizeClass */.C4)(["col-12 col-md-6 q-mt-md", inputFieldClasses.value])
                                                }, [
                                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_58, [
                                                        _cache[50] || (_cache[50] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "field-input-label q-my-none" }, "Part-of-Speech", -1)),
                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)((0,reactivity_esm_bundler/* unref */.R1)(QSelect/* default */.A), {
                                                            color: "purple-12",
                                                            modelValue: selectedPostags.value,
                                                            "onUpdate:modelValue": _cache[22] || (_cache[22] = ($event) => ((selectedPostags).value = $event)),
                                                            multiple: "",
                                                            options: postagOptions.value,
                                                            loading: postagLoading.value,
                                                            dense: "",
                                                            outlined: ""
                                                        }, (0,runtime_core_esm_bundler/* createSlots */.eX)({
                                                            "selected-item": (0,runtime_core_esm_bundler/* withCtx */.k6)((scope) => [
                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_chip, {
                                                                    removable: "",
                                                                    onRemove: ($event) => (scope.removeAtIndex(scope.index)),
                                                                    tabindex: scope.tabindex,
                                                                    color: "secondary",
                                                                    "text-color": "white",
                                                                    icon: "label"
                                                                }, {
                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                        (0,runtime_core_esm_bundler/* createTextVNode */.eW)((0,shared_esm_bundler/* toDisplayString */.v_)(scope.opt.label), 1)
                                                                    ]),
                                                                    _: 2
                                                                }, 1032, ["onRemove", "tabindex"])
                                                            ]),
                                                            _: 2
                                                        }, [
                                                            (selectedPostags.value.length < 1)
                                                                ? {
                                                                    name: "prepend",
                                                                    fn: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, { name: "label" })
                                                                    ]),
                                                                    key: "0"
                                                                }
                                                                : undefined
                                                        ]), 1032, ["modelValue", "options", "loading"])
                                                    ])
                                                ], 2),
                                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
                                                    class: (0,shared_esm_bundler/* normalizeClass */.C4)(["col-12 col-md-6 q-mt-md", inputFieldClasses.value])
                                                }, _cache[51] || (_cache[51] = [
                                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", { class: "field-wrapper" }, null, -1)
                                                ]), 2)
                                            ]),
                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_separator, {
                                                inset: "",
                                                class: "q-mt-lg"
                                            }),
                                            ((0,runtime_core_esm_bundler/* openBlock */.uX)(true), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, null, (0,runtime_core_esm_bundler/* renderList */.pI)(exampleInputCount.value, (index) => {
                                                return ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, {
                                                    key: `examples_${index}`
                                                }, [
                                                    (index > 1)
                                                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_separator, {
                                                            key: 0,
                                                            inset: "",
                                                            class: "q-mt-lg"
                                                        }))
                                                        : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", _hoisted_59, (0,shared_esm_bundler/* toDisplayString */.v_)(`Example Sentence ${index}`), 1),
                                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_60, [
                                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
                                                            class: (0,shared_esm_bundler/* normalizeClass */.C4)(["col-12 col-md-6 q-mt-sm", inputFieldClasses.value])
                                                        }, [
                                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_61, [
                                                                _cache[52] || (_cache[52] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", { class: "row justify-between items-center" }, [
                                                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "field-input-label q-my-none" }, "Sentence")
                                                                ], -1)),
                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_input, {
                                                                    color: "purple-12",
                                                                    modelValue: examplesInputsRaw.value[index - 1],
                                                                    "onUpdate:modelValue": ($event) => ((examplesInputsRaw.value[index - 1]) = $event),
                                                                    dense: "",
                                                                    outlined: "",
                                                                    placeholder: "Enter Japanese example sentence..."
                                                                }, null, 8, ["modelValue", "onUpdate:modelValue"])
                                                            ])
                                                        ], 2),
                                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
                                                            class: (0,shared_esm_bundler/* normalizeClass */.C4)(["col-12 col-md-6 q-mt-sm", inputFieldClasses.value])
                                                        }, [
                                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_62, [
                                                                _cache[53] || (_cache[53] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "field-input-label q-my-none" }, "Reading", -1)),
                                                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
                                                                    style: { "flex-grow": "1" },
                                                                    class: (0,shared_esm_bundler/* normalizeClass */.C4)([(0,reactivity_esm_bundler/* unref */.R1)(globalStore).rubyUnderCSSClass])
                                                                }, [
                                                                    (exampleReadingTokenStreams.value[index - 1].category !== 'mixed')
                                                                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_63, [
                                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_input, {
                                                                                dense: "",
                                                                                modelValue: exampleReadingTokenStreams.value[index - 1].readingInput,
                                                                                "onUpdate:modelValue": ($event) => ((exampleReadingTokenStreams.value[index - 1].readingInput) = $event),
                                                                                disable: exampleLoaders.value[index - 1] && autogenExampleReadings.value,
                                                                                outlined: "",
                                                                                style: { "flex-grow": "1" },
                                                                                class: "jp-font-input"
                                                                            }, (0,runtime_core_esm_bundler/* createSlots */.eX)({ _: 2 }, [
                                                                                (exampleLoaders.value[index - 1] && autogenExampleReadings.value)
                                                                                    ? {
                                                                                        name: "prepend",
                                                                                        fn: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_spinner_pie, { color: "primary" })
                                                                                        ]),
                                                                                        key: "0"
                                                                                    }
                                                                                    : undefined,
                                                                                (exampleLoaders.value[index - 1] && !autogenExampleReadings.value)
                                                                                    ? {
                                                                                        name: "append",
                                                                                        fn: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_spinner_pie, { color: "primary" })
                                                                                        ]),
                                                                                        key: "1"
                                                                                    }
                                                                                    : undefined
                                                                            ]), 1032, ["modelValue", "onUpdate:modelValue", "disable"])
                                                                        ]))
                                                                        : (exampleReadingTokenStreams.value[index - 1].category === 'mixed')
                                                                            ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_64, [
                                                                                (exampleEditToggles.value[index - 1] || !autogenExampleReadings.value)
                                                                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_65, [
                                                                                        ((0,runtime_core_esm_bundler/* openBlock */.uX)(true), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, null, (0,runtime_core_esm_bundler/* renderList */.pI)(exampleReadingTokenStreams.value[index - 1].tokens, (token, rstreamIndex) => {
                                                                                            return ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", {
                                                                                                key: `ex_tk_${rstreamIndex}`,
                                                                                                class: (0,shared_esm_bundler/* normalizeClass */.C4)([{ reverse: (0,reactivity_esm_bundler/* unref */.R1)(globalStore).userSettings.rubyMode == 'bottom' }, "q-ma-none q-pa-none column items-center justify-end"])
                                                                                            }, [
                                                                                                (token.furigana !== undefined)
                                                                                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_66, [
                                                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_input, {
                                                                                                            modelValue: token.furigana,
                                                                                                            "onUpdate:modelValue": ($event) => ((token.furigana) = $event),
                                                                                                            "input-class": "furigana-input",
                                                                                                            outlined: "",
                                                                                                            dense: ""
                                                                                                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                                                                                                    ]))
                                                                                                    : ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("p", _hoisted_67, " ")),
                                                                                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", _hoisted_68, (0,shared_esm_bundler/* toDisplayString */.v_)(token.base), 1)
                                                                                            ], 2));
                                                                                        }), 128)),
                                                                                        (autogenExampleReadings.value)
                                                                                            ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_69, [
                                                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                                                                                    flat: "",
                                                                                                    round: "",
                                                                                                    icon: "check",
                                                                                                    color: "primary",
                                                                                                    onClick: ($event) => (toggleExampleEdit(index - 1))
                                                                                                }, null, 8, ["onClick"]),
                                                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                                                                                    flat: "",
                                                                                                    round: "",
                                                                                                    icon: "cancel",
                                                                                                    color: "red",
                                                                                                    onClick: ($event) => (toggleExampleEdit(index - 1))
                                                                                                }, null, 8, ["onClick"])
                                                                                            ]))
                                                                                            : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                                                                                    ]))
                                                                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                                                                            ]))
                                                                            : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                                                                ], 2)
                                                            ])
                                                        ], 2)
                                                    ]),
                                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_70, [
                                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
                                                            class: (0,shared_esm_bundler/* normalizeClass */.C4)(["col-12 col-md-6 q-mt-md", inputFieldClasses.value])
                                                        }, [
                                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_71, [
                                                                _cache[54] || (_cache[54] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", { class: "row justify-between items-center" }, [
                                                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "field-input-label q-my-none" }, "Translation")
                                                                ], -1)),
                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_input, {
                                                                    color: "purple-12",
                                                                    modelValue: exampleTranslations.value[index],
                                                                    "onUpdate:modelValue": ($event) => ((exampleTranslations.value[index]) = $event),
                                                                    dense: "",
                                                                    outlined: "",
                                                                    placeholder: "Enter English translation..."
                                                                }, null, 8, ["modelValue", "onUpdate:modelValue"])
                                                            ])
                                                        ], 2),
                                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
                                                            class: (0,shared_esm_bundler/* normalizeClass */.C4)(["col-12 col-md-6", inputFieldClasses.value])
                                                        }, _cache[55] || (_cache[55] = [
                                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", { class: "field-wrapper" }, null, -1)
                                                        ]), 2)
                                                    ])
                                                ], 64));
                                            }), 128)),
                                            (exampleInputCount.value < (0,reactivity_esm_bundler/* unref */.R1)(applicationSettings/* VOCABULARY_MAX_EXAMPLES */.Mq))
                                                ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_72, [
                                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                                        color: "primary",
                                                        icon: "add",
                                                        size: "sm",
                                                        label: "Sentence",
                                                        onClick: addExample
                                                    })
                                                ]))
                                                : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_separator, {
                                                inset: "",
                                                class: "q-mt-lg"
                                            }),
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_73, [
                                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
                                                    class: (0,shared_esm_bundler/* normalizeClass */.C4)(["col-12 col-md-6 q-mt-md", inputFieldClasses.value])
                                                }, [
                                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_74, [
                                                        _cache[56] || (_cache[56] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", { class: "row justify-between items-center" }, [
                                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "field-input-label q-my-none" }, "Audio File")
                                                        ], -1)),
                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_file, {
                                                            color: "purple-12",
                                                            modelValue: audioFile.value,
                                                            "onUpdate:modelValue": _cache[23] || (_cache[23] = ($event) => ((audioFile).value = $event)),
                                                            dense: "",
                                                            outlined: "",
                                                            placeholder: "Select audio file..."
                                                        }, {
                                                            prepend: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, { name: "audio_file" })
                                                            ]),
                                                            _: 1
                                                        }, 8, ["modelValue"])
                                                    ])
                                                ], 2),
                                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
                                                    class: (0,shared_esm_bundler/* normalizeClass */.C4)(["col-12 col-md-6 q-mt-md", inputFieldClasses.value])
                                                }, [
                                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_75, [
                                                        _cache[57] || (_cache[57] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", { class: "row justify-between items-center" }, [
                                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "field-input-label q-my-none" }, "Learning Status")
                                                        ], -1)),
                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)((0,reactivity_esm_bundler/* unref */.R1)(QSelect/* default */.A), {
                                                            color: "purple-12",
                                                            modelValue: selectedStatus.value,
                                                            "onUpdate:modelValue": _cache[24] || (_cache[24] = ($event) => ((selectedStatus).value = $event)),
                                                            options: statusOptions.value,
                                                            dense: "",
                                                            outlined: ""
                                                        }, null, 8, ["modelValue", "options"])
                                                    ])
                                                ], 2)
                                            ]),
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_76, [
                                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
                                                    class: (0,shared_esm_bundler/* normalizeClass */.C4)(["col-12 col-md-6 q-mt-md", inputFieldClasses.value])
                                                }, [
                                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_77, [
                                                        _cache[58] || (_cache[58] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", { class: "row justify-between items-center" }, [
                                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "field-input-label q-my-none" }, "Note")
                                                        ], -1)),
                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_input, {
                                                            color: "purple-12",
                                                            modelValue: note.value,
                                                            "onUpdate:modelValue": _cache[25] || (_cache[25] = ($event) => ((note).value = $event)),
                                                            dense: "",
                                                            outlined: "",
                                                            placeholder: "Enter note..."
                                                        }, (0,runtime_core_esm_bundler/* createSlots */.eX)({ _: 2 }, [
                                                            (note.value.length < 1)
                                                                ? {
                                                                    name: "prepend",
                                                                    fn: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, { name: "text_snippet" })
                                                                    ]),
                                                                    key: "0"
                                                                }
                                                                : undefined
                                                        ]), 1032, ["modelValue"])
                                                    ])
                                                ], 2),
                                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
                                                    class: (0,shared_esm_bundler/* normalizeClass */.C4)(["col-12 col-md-6 q-mt-md", inputFieldClasses.value])
                                                }, [
                                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_78, [
                                                        _cache[59] || (_cache[59] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", { class: "row justify-between items-center" }, [
                                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "field-input-label q-my-none" }, "Quiz Hint")
                                                        ], -1)),
                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_input, {
                                                            color: "purple-12",
                                                            modelValue: hint.value,
                                                            "onUpdate:modelValue": _cache[26] || (_cache[26] = ($event) => ((hint).value = $event)),
                                                            dense: "",
                                                            outlined: "",
                                                            placeholder: "Enter quiz hint..."
                                                        }, (0,runtime_core_esm_bundler/* createSlots */.eX)({ _: 2 }, [
                                                            (hint.value.length < 1)
                                                                ? {
                                                                    name: "prepend",
                                                                    fn: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, { name: "live_help" })
                                                                    ]),
                                                                    key: "0"
                                                                }
                                                                : undefined
                                                        ]), 1032, ["modelValue"])
                                                    ])
                                                ], 2)
                                            ]),
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_79, [
                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_checkbox, {
                                                    modelValue: noQuiz.value,
                                                    "onUpdate:modelValue": _cache[27] || (_cache[27] = ($event) => ((noQuiz).value = $event)),
                                                    label: "Exclude from quizes"
                                                }, null, 8, ["modelValue"])
                                            ])
                                        ]))
                                        : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                                ]),
                                _: 1
                            })
                        ]),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_80, [
                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_81, [
                                (!advancedOptions.value)
                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_btn, {
                                        key: 0,
                                        flat: "",
                                        color: "primary",
                                        size: "12px",
                                        icon: "expand_more",
                                        label: "More Fields",
                                        onClick: toggleAdvancedOptions
                                    }))
                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                            ]),
                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_82, [
                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", null, [
                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                        label: "Add",
                                        color: "primary",
                                        disabled: disableSubmitButton.value,
                                        onClick: _cache[29] || (_cache[29] = ($event) => (onSubmit(false))),
                                        loading: submitLoader.value
                                    }, null, 8, ["disabled", "loading"]),
                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_checkbox, {
                                        modelValue: addingKeepOpen.value,
                                        "onUpdate:modelValue": _cache[30] || (_cache[30] = ($event) => ((addingKeepOpen).value = $event)),
                                        class: "q-ml-sm",
                                        label: "Keep window open"
                                    }, null, 8, ["modelValue"])
                                ]),
                                (!((0,reactivity_esm_bundler/* unref */.R1)(appMode)))
                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_btn, {
                                        key: 0,
                                        label: "Cancel",
                                        color: "red",
                                        onClick: _cache[31] || (_cache[31] = ($event) => (toggleNewVocabForm(false)))
                                    }))
                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                            ])
                        ])
                    ]),
                    _: 1
                }, 8, ["options"]),
                (0,runtime_core_esm_bundler/* createVNode */.bF)(MKDialog/* default */.A, {
                    cardClasses: liebiaoPopupDialogClasses.value,
                    square: "",
                    bordered: "",
                    flat: "",
                    modelValue: listMenu.value,
                    "onUpdate:modelValue": _cache[32] || (_cache[32] = ($event) => ((listMenu).value = $event)),
                    "no-refocus": "",
                    persistent: liebiaoDialogPersistent.value
                }, {
                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                        (0,runtime_core_esm_bundler/* createVNode */.bF)((0,reactivity_esm_bundler/* unref */.R1)(LiebiaoComponent), {
                            ref_key: "liebiaoCompRef",
                            ref: liebiaoCompRef,
                            "pop-up-mode": "",
                            "tree-data-is-injected": "",
                            "selection-mode": "",
                            onOkayButton: onLiebiaoOkayButton,
                            onCloseButton: onLiebiaoCloseButton,
                            "liebiao-loading-sub": (0,reactivity_esm_bundler/* unref */.R1)(liebiaoLoadingSub)
                        }, null, 8, ["liebiao-loading-sub"])
                    ]),
                    _: 1
                }, 8, ["cardClasses", "modelValue", "persistent"]),
                (0,runtime_core_esm_bundler/* createVNode */.bF)(MKDialog/* default */.A, {
                    modelValue: vocabSuggestionsDialog.value,
                    "onUpdate:modelValue": _cache[33] || (_cache[33] = ($event) => ((vocabSuggestionsDialog).value = $event)),
                    "no-refocus": "",
                    persistent: liebiaoDialogPersistent.value
                }, {
                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_card, {
                            class: (0,shared_esm_bundler/* normalizeClass */.C4)(["list-dialog-desktop", { 'full-width': (0,reactivity_esm_bundler/* unref */.R1)(appMode), 'q-px-md': !(0,reactivity_esm_bundler/* unref */.R1)(appMode), 'q-py-md': !(0,reactivity_esm_bundler/* unref */.R1)(appMode) }])
                        }, {
                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(VocabSuggestionsComponent, {
                                    ref_key: "dialogVocabSuggComponent",
                                    ref: dialogVocabSuggComponent,
                                    "init-loading-sub": (0,reactivity_esm_bundler/* unref */.R1)(vocabSuggLoadingSub),
                                    onOnSuggestionSelected: selectSuggestion,
                                    onOnFuriganaSelected: selectFuriganaSuggestion
                                }, null, 8, ["init-loading-sub"])
                            ]),
                            _: 1
                        }, 8, ["class"])
                    ]),
                    _: 1
                }, 8, ["modelValue", "persistent"]),
                (0,runtime_core_esm_bundler/* createVNode */.bF)(MKDialog/* default */.A, {
                    modelValue: confirm.value,
                    "onUpdate:modelValue": _cache[35] || (_cache[35] = ($event) => ((confirm).value = $event)),
                    persistent: ""
                }, {
                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_card, null, {
                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_card_section, { class: "row items-center" }, {
                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_avatar, {
                                            icon: "signal_wifi_off",
                                            color: "primary",
                                            "text-color": "white"
                                        }),
                                        _cache[60] || (_cache[60] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("span", { class: "q-ml-sm" }, "Create new tag", -1))
                                    ]),
                                    _: 1
                                }),
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_card_actions, { align: "center" }, {
                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                        (0,runtime_core_esm_bundler/* withDirectives */.bo)((0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                            flat: "",
                                            label: "Cancel",
                                            color: "primary",
                                            onClick: _cache[34] || (_cache[34] = ($event) => (toggleTagMenu(false)))
                                        }, null, 512), [
                                            [_directive_close_popup]
                                        ])
                                    ]),
                                    _: 1
                                })
                            ]),
                            _: 1
                        })
                    ]),
                    _: 1
                }, 8, ["modelValue"])
            ]));
        };
    }
}));

;// ./src/components/vocabulary/NewVocabularyComponent.vue?vue&type=script&setup=true&lang=ts
 
// EXTERNAL MODULE: ./node_modules/quasar/src/components/form/QForm.js
var QForm = __webpack_require__(49200);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/input/QInput.js + 1 modules
var QInput = __webpack_require__(67837);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/spinner/QSpinnerPie.js
var QSpinnerPie = __webpack_require__(40594);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/tooltip/QTooltip.js
var QTooltip = __webpack_require__(97410);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/icon/QIcon.js
var QIcon = __webpack_require__(50492);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/resize-observer/QResizeObserver.js + 1 modules
var QResizeObserver = __webpack_require__(1096);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/card/QCard.js
var QCard = __webpack_require__(23316);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/toggle/QToggle.js
var QToggle = __webpack_require__(66908);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/file/QFile.js + 1 modules
var QFile = __webpack_require__(99980);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/checkbox/QCheckbox.js
var QCheckbox = __webpack_require__(80460);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/card/QCardSection.js
var QCardSection = __webpack_require__(44189);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/avatar/QAvatar.js
var QAvatar = __webpack_require__(3952);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/card/QCardActions.js
var QCardActions = __webpack_require__(62669);
// EXTERNAL MODULE: ./node_modules/quasar/src/directives/close-popup/ClosePopup.js
var ClosePopup = __webpack_require__(88672);
;// ./src/components/vocabulary/NewVocabularyComponent.vue



;



const NewVocabularyComponent_exports_ = /*#__PURE__*/(0,exportHelper/* default */.A)(NewVocabularyComponentvue_type_script_setup_true_lang_ts, [['__scopeId',"data-v-4524eb36"]])

/* harmony default export */ const NewVocabularyComponent = (NewVocabularyComponent_exports_);
;



















runtime_auto_import_default()(NewVocabularyComponentvue_type_script_setup_true_lang_ts, 'components', {QBtn: QBtn/* default */.A,QSeparator: QSeparator/* default */.A,QForm: QForm/* default */.A,QInput: QInput/* default */.A,QSpinnerPie: QSpinnerPie/* default */.A,QTooltip: QTooltip/* default */.A,QIcon: QIcon/* default */.A,QMenu: QMenu/* default */.A,QResizeObserver: QResizeObserver/* default */.A,QCard: QCard/* default */.A,QSelect: QSelect/* default */.A,QChip: QChip/* default */.A,QField: QField/* default */.A,QToggle: QToggle/* default */.A,QFile: QFile/* default */.A,QCheckbox: QCheckbox/* default */.A,QCardSection: QCardSection/* default */.A,QAvatar: QAvatar/* default */.A,QCardActions: QCardActions/* default */.A});runtime_auto_import_default()(NewVocabularyComponentvue_type_script_setup_true_lang_ts, 'directives', {ClosePopup: ClosePopup/* default */.A});


/***/ })

}]);
//# sourceMappingURL=510.js.map