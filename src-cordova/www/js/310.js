"use strict";
(globalThis["webpackChunkv2_manakyun_webpack"] = globalThis["webpackChunkv2_manakyun_webpack"] || []).push([[310,991],{

/***/ 25838:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ ListsPage)
});

// EXTERNAL MODULE: ./node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
var runtime_core_esm_bundler = __webpack_require__(61758);
// EXTERNAL MODULE: ./node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
var reactivity_esm_bundler = __webpack_require__(38734);
// EXTERNAL MODULE: ./node_modules/@vue/shared/dist/shared.esm-bundler.js
var shared_esm_bundler = __webpack_require__(58790);
// EXTERNAL MODULE: ./node_modules/quasar/src/composables/use-quasar/use-quasar.js
var use_quasar = __webpack_require__(14907);
// EXTERNAL MODULE: ./src/components/vocabulary/LiebiaoComponent.vue + 2 modules
var LiebiaoComponent = __webpack_require__(38545);
// EXTERNAL MODULE: ./src/components/vocabulary/VocabularyTableComponent.vue + 5 modules
var VocabularyTableComponent = __webpack_require__(89912);
// EXTERNAL MODULE: ./src/services/keys.ts
var keys = __webpack_require__(19462);
// EXTERNAL MODULE: ./node_modules/overlayscrollbars/styles/overlayscrollbars.css
var overlayscrollbars = __webpack_require__(50327);
// EXTERNAL MODULE: ./node_modules/overlayscrollbars-vue/overlayscrollbars-vue.mjs + 1 modules
var overlayscrollbars_vue = __webpack_require__(87742);
// EXTERNAL MODULE: ./node_modules/process/browser.js
var browser = __webpack_require__(2177);
// EXTERNAL MODULE: ./node_modules/rxjs/dist/esm5/internal/observable/fromEvent.js
var fromEvent = __webpack_require__(64573);
// EXTERNAL MODULE: ./node_modules/rxjs/dist/esm5/internal/operators/timeInterval.js
var timeInterval = __webpack_require__(90069);
// EXTERNAL MODULE: ./node_modules/rxjs/dist/esm5/internal/operators/pluck.js
var pluck = __webpack_require__(81108);
// EXTERNAL MODULE: ./node_modules/rxjs/dist/esm5/internal/operators/filter.js
var filter = __webpack_require__(93563);
;// ./node_modules/@quasar/app-webpack/lib/webpack/loader.js.transform-quasar-imports.js!./node_modules/ts-loader/index.js??clonedRuleSet-3.use[0]!./node_modules/@quasar/app-webpack/lib/webpack/loader.vue.auto-import-quasar.js??ruleSet[0].use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[1]!./src/pages/vocabulary/ListsPage.vue?vue&type=script&setup=true&lang=ts


const _hoisted_1 = {
    key: 0,
    class: "fit q-px-md"
};
const _hoisted_2 = {
    key: 0,
    class: "full-width row justify-start items-end q-pl-md"
};
const _hoisted_3 = { class: "row justify-center fit q-px-sm" };
const _hoisted_4 = {
    class: "fit q-px-sm",
    style: { "align-items": "stretch", "flex-grow": "1" }
};
const _hoisted_5 = { class: "row justify-center fit q-px-sm" };
const _hoisted_6 = {
    class: "fit",
    style: { "align-items": "stretch", "flex-grow": "1" }
};
const _hoisted_7 = { id: "vocab-header" };
const _hoisted_8 = { class: "row items-center justify-start" };

// import { useGlobalStore } from '@/stores/global-store'
// import { storeToRefs } from 'pinia'

// import { useI18n } from 'vue-i18n'







var LIEBIAO_SPLITTER_SIZE;
(function (LIEBIAO_SPLITTER_SIZE) {
    LIEBIAO_SPLITTER_SIZE[LIEBIAO_SPLITTER_SIZE["SM"] = 36] = "SM";
    LIEBIAO_SPLITTER_SIZE[LIEBIAO_SPLITTER_SIZE["MD"] = 34] = "MD";
    LIEBIAO_SPLITTER_SIZE[LIEBIAO_SPLITTER_SIZE["LG"] = 26] = "LG";
    LIEBIAO_SPLITTER_SIZE[LIEBIAO_SPLITTER_SIZE["XL"] = 24] = "XL";
})(LIEBIAO_SPLITTER_SIZE || (LIEBIAO_SPLITTER_SIZE = {}));
/* harmony default export */ const ListsPagevue_type_script_setup_true_lang_ts = (/*@__PURE__*/(0,runtime_core_esm_bundler/* defineComponent */.pM)({
    __name: 'ListsPage',
    setup(__props, { expose: __expose }) {
        const scrollbarOptions = (0,runtime_core_esm_bundler/* inject */.WQ)(keys/* UI_SETTING_OVERLAY_SCROLLBARS */.b8);
        const appMode = (0,runtime_core_esm_bundler/* inject */.WQ)(keys/* PLATFORM_APP_MODE */.GG);
        if (appMode === undefined) {
            throw new Error('appMode injected var is missing');
        }
        if (scrollbarOptions === undefined) {
            throw new Error('scrollbarOptions not found');
        }
        const $q = (0,use_quasar/* default */.A)();
        // const globalStore = useGlobalStore()
        // const { appState } = storeToRefs(globalStore)
        // const $i18n = useI18n()
        const liebiaoCompRef = (0,reactivity_esm_bundler/* ref */.KR)(null);
        const splitterModel = (0,reactivity_esm_bundler/* ref */.KR)(0);
        const splitterDisabled = (0,runtime_core_esm_bundler/* computed */.EW)(() => {
            return false; // $q.screen.lt.lg
        });
        let liebiaoSplitterElm = null;
        (0,browser.nextTick)(() => {
            liebiaoSplitterElm = document.getElementById('liebiao-vocab-splitter');
            if (liebiaoSplitterElm) {
                // https://stackblitz.com/edit/rxjs-mouse-double-click?file=index.ts
                (0,fromEvent/* fromEvent */.R)(liebiaoSplitterElm, 'click').pipe((0,timeInterval/* timeInterval */.f)(), (0,pluck/* pluck */.E)('interval'), (0,filter/* filter */.p)(t => t < 250)).subscribe(() => {
                    setSplitterSize();
                });
            }
        });
        function setSplitterSize() {
            if ($q.screen.sm)
                splitterModel.value = LIEBIAO_SPLITTER_SIZE.SM;
            if ($q.screen.md)
                splitterModel.value = LIEBIAO_SPLITTER_SIZE.MD;
            if ($q.screen.lg)
                splitterModel.value = LIEBIAO_SPLITTER_SIZE.LG;
            if ($q.screen.xl)
                splitterModel.value = LIEBIAO_SPLITTER_SIZE.XL;
        }
        setSplitterSize();
        (0,runtime_core_esm_bundler/* watch */.wB)(() => $q.screen.name, () => {
            if (appMode)
                return;
            (0,browser.nextTick)(() => {
                setTimeout(() => {
                    setSplitterSize();
                }, 260);
            });
        });
        /* const pageSubtitle = computed(() => {
          switch (tabs.value) {
            case 'premade':
              return $i18n.t('liebiao.pages.subtitle.premade')
            case 'shared':
              return $i18n.t('liebiao.pages.subtitle.shared')
            case 'personal':
            default:
              return $i18n.t('liebiao.pages.subtitle.personal')
          }
        }) */
        /* const thumbStyle = ref({
          opacity: '0.5',
          width: '8px'
        }) */
        function onBackButton() {
            return false;
        }
        /* // const vocabWrapper = document.getElementById('vocab-header')
        let vocabScrollContainer: Nullable<HTMLElement> = null
        const holdVocabScrollerHeight = 0
        nextTick(() => {
          vocabScrollContainer = document.getElementById('vocab-scroll-container')
        }) */
        /* function onVocabHeaderResize (newSize: {height: number, width: number}) {
          if (holdVocabScrollerHeight !== newSize.height && vocabScrollContainer) {
            if (newSize.height > 122) {
              holdVocabScrollerHeight = newSize.height
              vocabScrollContainer.classList.remove('default-vocab-container-height')
              vocabScrollContainer.classList.add('modified-vocab-container-height')
              vocabScrollContainer.style.height = `calc(100% - ${newSize.height}px)`
              console.log('modifying size')
            } else if (newSize.height < 122 && vocabScrollContainer.classList.contains('modified-vocab-container-height')) {
              // vocabScrollContainer.style.height = 'auto'
              holdVocabScrollerHeight = newSize.height
              vocabScrollContainer.classList.add('default-vocab-container-height')
              vocabScrollContainer.classList.remove('modified-vocab-container-height')
              console.log('resetting size')
            }
          }
        } */
        __expose({
            onBackButton
        });
        return (_ctx, _cache) => {
            const _component_q_btn = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-btn");
            const _component_q_separator = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-separator");
            const _component_q_avatar = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-avatar");
            const _component_q_splitter = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-splitter");
            return ((0,reactivity_esm_bundler/* unref */.R1)(appMode))
                ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_1, [
                    (0,runtime_core_esm_bundler/* createVNode */.bF)(LiebiaoComponent["default"], {
                        ref_key: "liebiaoCompRef",
                        ref: liebiaoCompRef
                    }, null, 512)
                ]))
                : ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", {
                    key: 1,
                    class: (0,shared_esm_bundler/* normalizeClass */.C4)(["fit q-pt-sm", { 'q-px-md': (0,reactivity_esm_bundler/* unref */.R1)($q).screen.gt.sm, 'q-px-sm': (0,reactivity_esm_bundler/* unref */.R1)($q).screen.lt.md }])
                }, [
                    (!(0,reactivity_esm_bundler/* unref */.R1)(appMode))
                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_2, _cache[1] || (_cache[1] = [
                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-h5 text-left q-my-none" }, "Your vocabulary lists", -1)
                        ])))
                        : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                    (!(0,reactivity_esm_bundler/* unref */.R1)(appMode))
                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_splitter, {
                            key: 1,
                            modelValue: splitterModel.value,
                            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => ((splitterModel).value = $event)),
                            id: "liebiao-vocab-splitter",
                            class: "split-container q-mt-sm",
                            unit: "%",
                            disable: splitterDisabled.value,
                            "separator-style": "width: 2px;",
                            limits: [25, 60]
                        }, (0,runtime_core_esm_bundler/* createSlots */.eX)({
                            before: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_3, [
                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_4, [
                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(LiebiaoComponent["default"], {
                                            ref_key: "liebiaoCompRef",
                                            ref: liebiaoCompRef
                                        }, null, 512)
                                    ])
                                ])
                            ]),
                            after: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_5, [
                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_6, [
                                        (0,runtime_core_esm_bundler/* createVNode */.bF)((0,reactivity_esm_bundler/* unref */.R1)(overlayscrollbars_vue/* OverlayScrollbarsComponent */.r), {
                                            options: (0,reactivity_esm_bundler/* unref */.R1)(scrollbarOptions),
                                            class: "default-vocab-container-height q-pb-sm q-px-md"
                                        }, {
                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_7, [
                                                    _cache[3] || (_cache[3] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", { class: "row justify-start items-center" }, [
                                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "q-my-none text-h4" }, "ユニオンの異常についての研究")
                                                    ], -1)),
                                                    _cache[4] || (_cache[4] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "q-my-none text-body1" }, "Vocabulary from researching anomolies in Union city in the game Evil Within 2", -1)),
                                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_8, [
                                                        _cache[2] || (_cache[2] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "q-my-none text-h6" }, [
                                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("span", { style: { "font-size": "1.2em" } }, "25"),
                                                            (0,runtime_core_esm_bundler/* createTextVNode */.eW)(" vocabulary")
                                                        ], -1)),
                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                                            dense: "",
                                                            flat: "",
                                                            color: "blue",
                                                            "no-caps": "",
                                                            icon: "edit",
                                                            label: "Edit",
                                                            class: "q-mx-sm"
                                                        }),
                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                                            dense: "",
                                                            flat: "",
                                                            color: "blue",
                                                            "no-caps": "",
                                                            icon: "add",
                                                            label: "Vocabulary",
                                                            class: "q-mx-sm"
                                                        }),
                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                                            dense: "",
                                                            flat: "",
                                                            color: "blue",
                                                            "no-caps": "",
                                                            icon: "analytics",
                                                            label: "Statistics",
                                                            class: "q-mx-sm"
                                                        }),
                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                                            dense: "",
                                                            flat: "",
                                                            color: "blue",
                                                            "no-caps": "",
                                                            icon: "search",
                                                            label: "Search",
                                                            class: "q-mx-sm"
                                                        }),
                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                                            dense: "",
                                                            flat: "",
                                                            color: "blue",
                                                            "no-caps": "",
                                                            icon: "sort",
                                                            label: "Sort",
                                                            class: "q-mx-sm"
                                                        }),
                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                                            dense: "",
                                                            flat: "",
                                                            color: "blue",
                                                            "no-caps": "",
                                                            icon: "expand_more",
                                                            label: "More",
                                                            class: "q-mx-sm"
                                                        })
                                                    ])
                                                ]),
                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_separator, { class: "q-mb-md q-mt-sm" }),
                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(VocabularyTableComponent/* default */.A)
                                            ]),
                                            _: 1
                                        }, 8, ["options"])
                                    ])
                                ])
                            ]),
                            _: 2
                        }, [
                            (!splitterDisabled.value)
                                ? {
                                    name: "separator",
                                    fn: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_avatar, {
                                            icon: "more_vert",
                                            class: (0,shared_esm_bundler/* normalizeClass */.C4)(["q-ml-sm", { 'sep-icon-dark': (0,reactivity_esm_bundler/* unref */.R1)($q).dark.isActive, 'sep-icon-light': !(0,reactivity_esm_bundler/* unref */.R1)($q).dark.isActive }])
                                        }, null, 8, ["class"])
                                    ]),
                                    key: "0"
                                }
                                : undefined
                        ]), 1032, ["modelValue", "disable"]))
                        : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                ], 2));
        };
    }
}));

;// ./src/pages/vocabulary/ListsPage.vue?vue&type=script&setup=true&lang=ts
 
// EXTERNAL MODULE: ./node_modules/vue-loader/dist/exportHelper.js
var exportHelper = __webpack_require__(12807);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/splitter/QSplitter.js
var QSplitter = __webpack_require__(98072);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/separator/QSeparator.js
var QSeparator = __webpack_require__(10386);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/resize-observer/QResizeObserver.js + 1 modules
var QResizeObserver = __webpack_require__(1096);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/btn/QBtn.js
var QBtn = __webpack_require__(56384);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/avatar/QAvatar.js
var QAvatar = __webpack_require__(3952);
// EXTERNAL MODULE: ./node_modules/@quasar/app-webpack/lib/webpack/runtime.auto-import.js
var runtime_auto_import = __webpack_require__(98582);
var runtime_auto_import_default = /*#__PURE__*/__webpack_require__.n(runtime_auto_import);
;// ./src/pages/vocabulary/ListsPage.vue



;



const __exports__ = /*#__PURE__*/(0,exportHelper/* default */.A)(ListsPagevue_type_script_setup_true_lang_ts, [['__scopeId',"data-v-4e423c99"]])

/* harmony default export */ const ListsPage = (__exports__);
;





runtime_auto_import_default()(ListsPagevue_type_script_setup_true_lang_ts, 'components', {QSplitter: QSplitter/* default */.A,QSeparator: QSeparator/* default */.A,QResizeObserver: QResizeObserver/* default */.A,QBtn: QBtn/* default */.A,QAvatar: QAvatar/* default */.A});


/***/ })

}]);
//# sourceMappingURL=310.js.map