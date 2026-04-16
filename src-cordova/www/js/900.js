"use strict";
(globalThis["webpackChunkv2_manakyun_webpack"] = globalThis["webpackChunkv2_manakyun_webpack"] || []).push([[900],{

/***/ 64015:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ VocabularyPage)
});

// EXTERNAL MODULE: ./node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
var runtime_core_esm_bundler = __webpack_require__(61758);
// EXTERNAL MODULE: ./node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
var reactivity_esm_bundler = __webpack_require__(38734);
// EXTERNAL MODULE: ./node_modules/@vue/shared/dist/shared.esm-bundler.js
var shared_esm_bundler = __webpack_require__(58790);
// EXTERNAL MODULE: ./src/components/vocabulary/VocabularyTableComponent.vue + 5 modules
var VocabularyTableComponent = __webpack_require__(89912);
// EXTERNAL MODULE: ./src/services/keys.ts
var keys = __webpack_require__(19462);
;// ./node_modules/@quasar/app-webpack/lib/webpack/loader.js.transform-quasar-imports.js!./node_modules/ts-loader/index.js??clonedRuleSet-3.use[0]!./node_modules/@quasar/app-webpack/lib/webpack/loader.vue.auto-import-quasar.js??ruleSet[0].use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[1]!./src/pages/vocabulary/VocabularyTablePage.vue?vue&type=script&setup=true&lang=ts


const _hoisted_1 = { class: "fit column items-center justify-start q-pa-md" };
const _hoisted_2 = {
    key: 0,
    class: "full-width row justify-between items-center"
};
const _hoisted_3 = {
    class: "full-width column justify-start items-center",
    style: { "flex-grow": "1" }
};
const _hoisted_4 = { class: "full-width row items-center justify-between q-mb-md" };
const _hoisted_5 = { class: "flex-grow row justify-start items-center" };
const _hoisted_6 = { class: "row justify-end items-center" };



/* harmony default export */ const VocabularyTablePagevue_type_script_setup_true_lang_ts = (/*@__PURE__*/(0,runtime_core_esm_bundler/* defineComponent */.pM)({
    __name: 'VocabularyTablePage',
    emits: ["onNewVocabForm", "onEditVocabForm"],
    setup(__props, { expose: __expose, emit: __emit }) {
        const searchMode = (0,reactivity_esm_bundler/* ref */.KR)('');
        const vocabTableComp = (0,reactivity_esm_bundler/* ref */.KR)(null);
        const appMode = (0,runtime_core_esm_bundler/* inject */.WQ)(keys/* PLATFORM_APP_MODE */.GG);
        const emit = __emit;
        function openNewVocabForm() {
            emit('onNewVocabForm');
        }
        function openEditVocabForm(vocab) {
            emit('onEditVocabForm', vocab);
        }
        __expose({
            vocabTableComp
        });
        return (_ctx, _cache) => {
            const _component_q_btn = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-btn");
            const _component_q_btn_group = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-btn-group");
            const _component_q_icon = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-icon");
            const _component_q_input = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-input");
            const _component_q_item_section = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-item-section");
            const _component_q_item = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-item");
            const _component_q_list = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-list");
            const _component_q_btn_dropdown = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-btn-dropdown");
            const _directive_close_popup = (0,runtime_core_esm_bundler/* resolveDirective */.gN)("close-popup");
            return ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_1, [
                (!(0,reactivity_esm_bundler/* unref */.R1)(appMode))
                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_2, _cache[1] || (_cache[1] = [
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-h4 text-left q-pb-sm q-my-none" }, "Your vocabulary", -1),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "q-my-none text-h5 self-end q-pb-sm" }, "20 Vocabulary", -1)
                    ])))
                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_3, [
                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_4, [
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_5, [
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn_group, { color: "primary q-mx-sm" }, {
                                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                        color: "primary",
                                        icon: "table_rows"
                                    }),
                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                        color: "primary",
                                        icon: "dashboard"
                                    }),
                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                        color: "primary",
                                        icon: "quiz"
                                    })
                                ]),
                                _: 1
                            }),
                            (_ctx.$q.screen.gt.sm)
                                ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_input, {
                                    key: 0,
                                    class: "q-mx-sm flex-grow",
                                    outlined: "",
                                    dense: "",
                                    clearable: "",
                                    placeholder: "Search vocabulary...",
                                    modelValue: searchMode.value,
                                    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => ((searchMode).value = $event)),
                                    square: "",
                                    style: { "max-width": "400px" }
                                }, {
                                    prepend: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, { name: "search" })
                                    ]),
                                    append: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                            flat: "",
                                            round: "",
                                            icon: "tune"
                                        })
                                    ]),
                                    _: 1
                                }, 8, ["modelValue"]))
                                : ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_btn, {
                                    key: 1,
                                    color: "primary",
                                    icon: "search",
                                    class: "q-mx-sm"
                                }))
                        ]),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_6, [
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                icon: "refresh",
                                flat: "",
                                round: "",
                                color: "primary",
                                class: "q-mx-sm"
                            }),
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                color: "primary",
                                icon: "add",
                                label: "Vocabulary",
                                class: "q-mx-sm",
                                onClick: openNewVocabForm
                            }),
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn_dropdown, {
                                color: "primary",
                                "no-caps": "",
                                label: "Vocabulary Actions",
                                class: "q-mx-sm"
                            }, {
                                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_list, null, {
                                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                            (0,runtime_core_esm_bundler/* withDirectives */.bo)(((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_item, { clickable: "" }, {
                                                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, { avatar: "" }, {
                                                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, { name: "file_download" })
                                                        ]),
                                                        _: 1
                                                    }),
                                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, null, {
                                                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => _cache[2] || (_cache[2] = [
                                                            (0,runtime_core_esm_bundler/* createTextVNode */.eW)("Import Vocabulary")
                                                        ])),
                                                        _: 1
                                                    })
                                                ]),
                                                _: 1
                                            })), [
                                                [_directive_close_popup]
                                            ]),
                                            (0,runtime_core_esm_bundler/* withDirectives */.bo)(((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_item, { clickable: "" }, {
                                                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, { avatar: "" }, {
                                                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, { name: "file_upload" })
                                                        ]),
                                                        _: 1
                                                    }),
                                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, null, {
                                                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => _cache[3] || (_cache[3] = [
                                                            (0,runtime_core_esm_bundler/* createTextVNode */.eW)("Export Vocabulary")
                                                        ])),
                                                        _: 1
                                                    })
                                                ]),
                                                _: 1
                                            })), [
                                                [_directive_close_popup]
                                            ])
                                        ]),
                                        _: 1
                                    })
                                ]),
                                _: 1
                            })
                        ])
                    ]),
                    (0,runtime_core_esm_bundler/* createVNode */.bF)(VocabularyTableComponent/* default */.A, {
                        ref_key: "vocabTableComp",
                        ref: vocabTableComp,
                        onOnEditVocabForm: openEditVocabForm
                    }, null, 512)
                ])
            ]));
        };
    }
}));

;// ./src/pages/vocabulary/VocabularyTablePage.vue?vue&type=script&setup=true&lang=ts
 
// EXTERNAL MODULE: ./node_modules/quasar/src/components/btn-group/QBtnGroup.js
var QBtnGroup = __webpack_require__(76031);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/btn/QBtn.js
var QBtn = __webpack_require__(56384);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/input/QInput.js + 1 modules
var QInput = __webpack_require__(67837);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/icon/QIcon.js
var QIcon = __webpack_require__(50492);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/btn-dropdown/QBtnDropdown.js
var QBtnDropdown = __webpack_require__(18301);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/item/QList.js
var QList = __webpack_require__(53999);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/item/QItem.js
var QItem = __webpack_require__(90124);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/item/QItemSection.js
var QItemSection = __webpack_require__(25173);
// EXTERNAL MODULE: ./node_modules/quasar/src/directives/close-popup/ClosePopup.js
var ClosePopup = __webpack_require__(88672);
// EXTERNAL MODULE: ./node_modules/@quasar/app-webpack/lib/webpack/runtime.auto-import.js
var runtime_auto_import = __webpack_require__(98582);
var runtime_auto_import_default = /*#__PURE__*/__webpack_require__.n(runtime_auto_import);
;// ./src/pages/vocabulary/VocabularyTablePage.vue



const __exports__ = VocabularyTablePagevue_type_script_setup_true_lang_ts;

/* harmony default export */ const VocabularyTablePage = (__exports__);
;








runtime_auto_import_default()(VocabularyTablePagevue_type_script_setup_true_lang_ts, 'components', {QBtnGroup: QBtnGroup/* default */.A,QBtn: QBtn/* default */.A,QInput: QInput/* default */.A,QIcon: QIcon/* default */.A,QBtnDropdown: QBtnDropdown/* default */.A,QList: QList/* default */.A,QItem: QItem/* default */.A,QItemSection: QItemSection/* default */.A});runtime_auto_import_default()(VocabularyTablePagevue_type_script_setup_true_lang_ts, 'directives', {ClosePopup: ClosePopup/* default */.A});

// EXTERNAL MODULE: ./node_modules/vue-router/dist/vue-router.mjs
var vue_router = __webpack_require__(60455);
// EXTERNAL MODULE: ./node_modules/quasar/src/composables/use-quasar/use-quasar.js
var use_quasar = __webpack_require__(14907);
// EXTERNAL MODULE: ./src/stores/global-store.ts
var global_store = __webpack_require__(42335);
// EXTERNAL MODULE: ./node_modules/pinia/dist/pinia.mjs + 1 modules
var pinia = __webpack_require__(15679);
// EXTERNAL MODULE: ./node_modules/vue-i18n/dist/vue-i18n.mjs + 3 modules
var vue_i18n = __webpack_require__(23537);
// EXTERNAL MODULE: ./src/components/dialogs/MKDialog.vue + 2 modules
var MKDialog = __webpack_require__(64452);
;// ./node_modules/@quasar/app-webpack/lib/webpack/loader.js.transform-quasar-imports.js!./node_modules/ts-loader/index.js??clonedRuleSet-3.use[0]!./node_modules/@quasar/app-webpack/lib/webpack/loader.vue.auto-import-quasar.js??ruleSet[0].use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[1]!./src/pages/vocabulary/VocabularyPage.vue?vue&type=script&setup=true&lang=ts


const VocabularyPagevue_type_script_setup_true_lang_ts_hoisted_1 = {
    key: 0,
    class: "fit"
};
const VocabularyPagevue_type_script_setup_true_lang_ts_hoisted_2 = {
    key: 1,
    class: "fit row justify-center items-start"
};
const VocabularyPagevue_type_script_setup_true_lang_ts_hoisted_3 = { class: "flex-grow self-stretch" };









/* harmony default export */ const VocabularyPagevue_type_script_setup_true_lang_ts = (/*@__PURE__*/(0,runtime_core_esm_bundler/* defineComponent */.pM)({
    __name: 'VocabularyPage',
    setup(__props, { expose: __expose }) {
        const offlineService = (0,runtime_core_esm_bundler/* inject */.WQ)(keys/* OFFLINE_SERVICE_KEY */.au, null);
        const vocabularyServiceAsync = (0,runtime_core_esm_bundler/* inject */.WQ)(keys/* VOCABULARY_SERVICE_KEY */.r$);
        /* const platformCordova = inject<boolean>(PLATFORM_CORDOVA)
        const platformMobileBrowser = inject<boolean>(PLATFORM_MOBILE_BROWSER)
        const platformDesktop = inject<boolean>(PLATFORM_DESKTOP) */
        const appMode = (0,runtime_core_esm_bundler/* inject */.WQ)(keys/* PLATFORM_APP_MODE */.GG);
        if (vocabularyServiceAsync === undefined) {
            throw new Error('vocabularyServiceAsync not found');
        }
        /* if (platformCordova === undefined) {
          throw new Error('platformCordova injected var is missing')
        }
        if (platformMobileBrowser === undefined) {
          throw new Error('platformMobileBrowser injected var is missing')
        }
        if (platformDesktop === undefined) {
          throw new Error('platformDesktop injected var is missing')
        } */
        if (appMode === undefined) {
            throw new Error('appMode injected var is missing');
        }
        const newVocabWrapperClasses = (0,runtime_core_esm_bundler/* computed */.EW)(() => {
            return {
                'new-vocab-wrapper': true
            };
        });
        const router = (0,vue_router/* useRouter */.rd)();
        const $q = (0,use_quasar/* default */.A)();
        const $i18n = (0,vue_i18n/* useI18n */.s9)();
        const globalStore = (0,global_store/* useGlobalStore */.o)();
        const { userSettings } = (0,pinia/* storeToRefs */.bP)(globalStore);
        const vocabTablePage = (0,reactivity_esm_bundler/* ref */.KR)(null);
        const newVocabComp = (0,reactivity_esm_bundler/* ref */.KR)(null);
        const newVocabDialog = (0,reactivity_esm_bundler/* ref */.KR)(null);
        const newVocabFormOpen = (0,reactivity_esm_bundler/* ref */.KR)(false);
        const advancedOptionsOpen = (0,reactivity_esm_bundler/* ref */.KR)(false);
        let vocabReceiver = null;
        const keepOpen = (0,reactivity_esm_bundler/* ref */.KR)(false);
        const pageToolbarConfig = {
            title: $i18n.t('VocabularyPage.title.app_mode'),
            icon: 'menu',
            mode: 'menu',
            iconLabel: $i18n.t('MainPage.toolbar.icon_label'),
            btnCallback: globalStore.toggleLeftDrawer
        };
        const newVocabToolbarConfig = {
            title: 'New Vocabulary',
            icon: 'arrow_back',
            iconLabel: 'Back',
            mode: 'back',
            btnCallback: onBackButton
        };
        if (appMode) {
            globalStore.setToolbarConfig(pageToolbarConfig);
        }
        if (navigator.storage && navigator.storage.persist) {
            navigator.storage.persist().then((persistent) => {
                if (persistent) {
                    console.log('Storage is persistent.');
                }
                else {
                    console.log('Storage is not persistent.');
                }
            });
        }
        function onBackButton() {
            if (appMode) {
                if (newVocabFormOpen.value) {
                    toggleNewVocabForm(false);
                    globalStore.setToolbarConfig(pageToolbarConfig);
                    return true;
                }
            }
            return false;
        }
        if (offlineService) {
            vocabReceiver = offlineService.vocabularyServiceCaster.subscribe({
                next: (vocabServiceEvent) => {
                    var _a, _b;
                    console.log('vocab state changed!');
                    console.log(vocabServiceEvent);
                    if (vocabServiceEvent.previous_status === 'syncing' && vocabServiceEvent.current_status === 'ready') {
                        console.log('synced! refresh vocab page...');
                        if (!vocabTablePage.value || !vocabTablePage.value.vocabTableComp)
                            throw new Error('vocabTablePage not found');
                        (_b = (_a = vocabTablePage.value) === null || _a === void 0 ? void 0 : _a.vocabTableComp) === null || _b === void 0 ? void 0 : _b.refreshVocabPage();
                    }
                }
            });
        }
        (0,runtime_core_esm_bundler/* watch */.wB)(() => { var _a; return (_a = newVocabComp === null || newVocabComp === void 0 ? void 0 : newVocabComp.value) === null || _a === void 0 ? void 0 : _a.forcePersistant; }, () => {
            if (newVocabComp === null || newVocabComp === void 0 ? void 0 : newVocabComp.value)
                keepOpen.value = newVocabComp.value.forcePersistant;
            // console.log(`hello: ${newVocabComp?.value?.forcePersistant}`)
        });
        setTimeout(() => {
            const currentInst = (0,runtime_core_esm_bundler/* getCurrentInstance */.nI)();
            if (currentInst) {
                console.log(currentInst.refs);
            }
        }, 2400);
        function onVocabFromSubmitted(newVocabData, closeWindow) {
            if (vocabularyServiceAsync === undefined) {
                throw new Error('VocabularyService not found');
            }
            /*   if (vocabTablePage.value?.vocabTableComp?.vocabPageRequest && vocabTablePage.value?.vocabTableComp && newVocabComp.value) {
                const vocabPageRequest: VocabularyRequestData = copyObject<VocabularyRequestData>(vocabTablePage.value?.vocabTableComp?.vocabPageRequest)
                vocabPageRequest.new_vocab_data = [newVocabData]
            
                const vocabRequest = vocabularyServiceAsync.then(vocabularyService => {
                  vocabularyService.requestVocabulary(vocabPageRequest).then((result: VocabularyRequestResult) => {
                    if (!vocabTablePage.value?.vocabTableComp) {
                      console.log('vocabTableComp not found!')
                    }
                    vocabTablePage.value?.vocabTableComp?.refreshVocabPage(result)
                    if (closeWindow) {
                      toggleNewVocabForm(false)
                    }
                    $q.notify({
                      type: 'positive',
                      message: $i18n.t('VocabularyPage.notifications.vocabulary.created.success')
                    })
                  }).catch((err: Error) => {
                    console.error(err)
                    $q.notify({
                      type: 'negative',
                      message: $i18n.t('VocabularyPage.notifications.vocabulary.created.failed')
                    })
                  })
                })
            
                const newVocabSub: Subscription = gracefulLoad(vocabRequest).subscribe({
                  next: ({ loader }) => {
                    if (newVocabComp.value) {
                      if (closeWindow) {
                        newVocabComp.value.submitAndCloseloading = loader
                      } else {
                        newVocabComp.value.submitLoader = loader
                      }
                    }
                  },
                  error: () => {
                    if (newVocabComp.value) {
                      newVocabComp.value.submitAndCloseloading = false
                      newVocabComp.value.submitLoader = false
                    }
                    newVocabSub.unsubscribe()
                  },
                  complete: () => {
                    if (newVocabComp.value) {
                      newVocabComp.value.submitAndCloseloading = false
                      newVocabComp.value.submitLoader = false
                    }
                    newVocabSub.unsubscribe()
                  }
                })
              } else {
                throw new Error('Vocabulary table page error')
              } */
        }
        function toggleNewVocabForm(isOpen) {
            newVocabFormOpen.value = isOpen;
            if (appMode) {
                if (isOpen) {
                    globalStore.setToolbarConfig(newVocabToolbarConfig);
                }
            }
            if (userSettings.value.new_vocab_form.alwaysShowMore) {
                advancedOptionsOpen.value = true;
            }
        }
        function openEditVocabForm(vocab) {
            /*   if (appMode) {
                const { routerCache } = storeToRefs(globalStore)
                routerCache.value = vocab
                router.push({ name: 'vocabulary.edit', params: { id: vocab.vocab_id } })
              } */
        }
        function advancedOptionsToggled(opened) {
            advancedOptionsOpen.value = opened;
            // keepOpen.value = advancedOptionsOpen.value
        }
        function onNewVocabDialogHide() {
            advancedOptionsOpen.value = false;
        }
        const NewVocabularyComponent = (0,runtime_core_esm_bundler/* defineAsyncComponent */.$V)(() => {
            return Promise.all(/* import() */[__webpack_require__.e(121), __webpack_require__.e(510)]).then(__webpack_require__.bind(__webpack_require__, 31510));
        });
        __expose({
            onBackButton
        });
        (0,runtime_core_esm_bundler/* onUnmounted */.hi)(() => {
            vocabReceiver === null || vocabReceiver === void 0 ? void 0 : vocabReceiver.unsubscribe();
        });
        /*
        const newVocabCompLoader = ref(false)
        const loadIndicator = ref(false)
        const loader: Nullable<Subscription> = null
        const newVocabLoader: Nullable<Subscription> = null
        const NewVocabularyComponent = defineAsyncComponent(() => {
          const compImport = new Promise<ImportedComponent>(resolve => {
            import(webpackPrefetch: true '@/components/vocabulary/NewVocabularyComponent.vue').then((val) => resolve((val as unknown) as ImportedComponent))
          })
          newVocabCompLoader.value = false
          newVocabLoader?.unsubscribe()
          newVocabLoader = gracefulLoad(compImport).subscribe({
            next: (val) => {
              newVocabCompLoader.value = val
            },
            complete: () => {
              newVocabLoader?.unsubscribe()
            }
          })
          return compImport
        })
        */
        return (_ctx, _cache) => {
            return ((0,reactivity_esm_bundler/* unref */.R1)(appMode))
                ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", VocabularyPagevue_type_script_setup_true_lang_ts_hoisted_1, [
                    (!newVocabFormOpen.value)
                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(VocabularyTablePage, {
                            key: 0,
                            ref_key: "vocabTablePage",
                            ref: vocabTablePage,
                            onOnNewVocabForm: _cache[0] || (_cache[0] = ($event) => (toggleNewVocabForm(true))),
                            onOnEditVocabForm: openEditVocabForm
                        }, null, 512))
                        : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                    (newVocabFormOpen.value)
                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)((0,reactivity_esm_bundler/* unref */.R1)(NewVocabularyComponent), {
                            key: 1,
                            onOnFormSubmitted: onVocabFromSubmitted,
                            ref_key: "newVocabComp",
                            ref: newVocabComp,
                            onOnAdvancedOptionsToggled: advancedOptionsToggled,
                            onOnToggleForm: toggleNewVocabForm
                        }, null, 512))
                        : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                ]))
                : ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", VocabularyPagevue_type_script_setup_true_lang_ts_hoisted_2, [
                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", VocabularyPagevue_type_script_setup_true_lang_ts_hoisted_3, [
                        (0,runtime_core_esm_bundler/* createVNode */.bF)(VocabularyTablePage, {
                            ref_key: "vocabTablePage",
                            ref: vocabTablePage,
                            onOnNewVocabForm: _cache[1] || (_cache[1] = ($event) => (toggleNewVocabForm(true))),
                            onOnEditVocabForm: openEditVocabForm
                        }, null, 512),
                        (!(0,reactivity_esm_bundler/* unref */.R1)(appMode))
                            ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(MKDialog/* default */.A, {
                                key: 0,
                                "card-classes": newVocabWrapperClasses.value,
                                modelValue: newVocabFormOpen.value,
                                "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => ((newVocabFormOpen).value = $event)),
                                persistent: keepOpen.value,
                                "full-height": advancedOptionsOpen.value,
                                onHide: onNewVocabDialogHide
                            }, {
                                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                    (0,runtime_core_esm_bundler/* createVNode */.bF)((0,reactivity_esm_bundler/* unref */.R1)(NewVocabularyComponent), {
                                        onOnFormSubmitted: onVocabFromSubmitted,
                                        ref_key: "newVocabComp",
                                        ref: newVocabComp,
                                        onOnAdvancedOptionsToggled: advancedOptionsToggled,
                                        onOnToggleForm: toggleNewVocabForm
                                    }, null, 512)
                                ]),
                                _: 1
                            }, 8, ["card-classes", "modelValue", "persistent", "full-height"]))
                            : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                    ]),
                    ((0,reactivity_esm_bundler/* unref */.R1)($q).screen.gt.md)
                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", {
                            key: 0,
                            class: (0,shared_esm_bundler/* normalizeClass */.C4)([{ 'q-px-lg': (0,reactivity_esm_bundler/* unref */.R1)($q).screen.lt.xl }, "skyscraper-container self-stretch row justify-center items-center"])
                        }, _cache[3] || (_cache[3] = [
                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", { class: "google-ads-skyscraper row justify-center items-center" }, [
                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", null, "Google Ads")
                            ], -1)
                        ]), 2))
                        : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                ]));
        };
    }
}));

;// ./src/pages/vocabulary/VocabularyPage.vue?vue&type=script&setup=true&lang=ts
 
// EXTERNAL MODULE: ./node_modules/vue-loader/dist/exportHelper.js
var exportHelper = __webpack_require__(12807);
;// ./src/pages/vocabulary/VocabularyPage.vue



;



const VocabularyPage_exports_ = /*#__PURE__*/(0,exportHelper/* default */.A)(VocabularyPagevue_type_script_setup_true_lang_ts, [['__scopeId',"data-v-59e3e75c"]])

/* harmony default export */ const VocabularyPage = (VocabularyPage_exports_);

/***/ })

}]);
//# sourceMappingURL=900.js.map