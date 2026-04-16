"use strict";
(globalThis["webpackChunkv2_manakyun_webpack"] = globalThis["webpackChunkv2_manakyun_webpack"] || []).push([[886],{

/***/ 17886:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ OfflineSettingsPage)
});

// EXTERNAL MODULE: ./node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
var runtime_core_esm_bundler = __webpack_require__(61758);
// EXTERNAL MODULE: ./node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
var reactivity_esm_bundler = __webpack_require__(38734);
// EXTERNAL MODULE: ./node_modules/@vue/shared/dist/shared.esm-bundler.js
var shared_esm_bundler = __webpack_require__(58790);
// EXTERNAL MODULE: ./node_modules/pinia/dist/pinia.mjs + 1 modules
var pinia = __webpack_require__(15679);
// EXTERNAL MODULE: ./src/stores/global-store.ts
var global_store = __webpack_require__(42335);
// EXTERNAL MODULE: ./src/services/keys.ts
var keys = __webpack_require__(19462);
// EXTERNAL MODULE: ./node_modules/quasar/src/plugins/platform/Platform.js
var Platform = __webpack_require__(41597);
// EXTERNAL MODULE: ./node_modules/quasar/src/composables/use-quasar/use-quasar.js
var use_quasar = __webpack_require__(14907);
// EXTERNAL MODULE: ./src/helpers/helpers.ts
var helpers = __webpack_require__(96436);
// EXTERNAL MODULE: ./node_modules/vue-i18n/dist/vue-i18n.mjs + 3 modules
var vue_i18n = __webpack_require__(23537);
// EXTERNAL MODULE: ./src/applicationSettings.ts
var applicationSettings = __webpack_require__(83128);
;// ./node_modules/@quasar/app-webpack/lib/webpack/loader.js.transform-quasar-imports.js!./node_modules/ts-loader/index.js??clonedRuleSet-3.use[0]!./node_modules/@quasar/app-webpack/lib/webpack/loader.vue.auto-import-quasar.js??ruleSet[0].use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[1]!./src/pages/settings/OfflineSettingsPage.vue?vue&type=script&setup=true&lang=ts


const _hoisted_1 = { class: "column items-start justify-center full-width q-mx-md" };
const _hoisted_2 = {
    key: 0,
    class: "column items-start"
};
const _hoisted_3 = { class: "column full-width justify-center items-start" };
const _hoisted_4 = {
    class: "row full-width justify-between q-mb-sm",
    style: { "max-width": "500px" }
};
const _hoisted_5 = { class: "q-mb-none text-body1" };
const _hoisted_6 = { class: "row justify-start items-center" };
const _hoisted_7 = { class: "text-body1 q-my-none q-ml-sm" };
const _hoisted_8 = { key: 0 };
const _hoisted_9 = { class: "column full-width justify-center items-start q-mt-lg" };
const _hoisted_10 = {
    class: "row full-width justify-between q-mb-sm",
    style: { "max-width": "500px" }
};
const _hoisted_11 = { class: "q-mb-none text-body1" };
const _hoisted_12 = { class: "row justify-start items-center" };
const _hoisted_13 = { class: "text-body1 q-my-none q-ml-sm" };
const _hoisted_14 = { key: 0 };
const _hoisted_15 = { class: "column q-mt-lg" };
const _hoisted_16 = { class: "q-mt-sm q-mb-none text-body2 text-grey-6" };
const _hoisted_17 = { class: "q-pa-md full-width" };
const _hoisted_18 = { key: 1 };




// import type { HttpService } from '@/services/http/HttpService'

// import OfflineModeOptions from '@/components/settings/offline/OfflineModeOptions.vue'



/* harmony default export */ const OfflineSettingsPagevue_type_script_setup_true_lang_ts = (/*@__PURE__*/(0,runtime_core_esm_bundler/* defineComponent */.pM)({
    __name: 'OfflineSettingsPage',
    setup(__props, { expose: __expose }) {
        const offlineService = (0,runtime_core_esm_bundler/* inject */.WQ)(keys/* OFFLINE_SERVICE_KEY */.au, null);
        if (!offlineService) {
            throw new Error('Service [OfflineService] is missing');
        }
        // const httpService = inject<HttpService>(HTTP_SERVICE_KEY)
        const globalStore = (0,global_store/* useGlobalStore */.o)();
        const { offlineState, offlineServiceStatus } = (0,pinia/* storeToRefs */.bP)(globalStore);
        const $i18n = (0,vue_i18n/* useI18n */.s9)();
        const $q = (0,use_quasar/* default */.A)();
        const offlineDictionaryToggle = (0,helpers/* rxref */.O4)(offlineState.value.offlineServices.dictionary.enabled);
        const mobileMode = (0,reactivity_esm_bundler/* ref */.KR)(false);
        // const audioId = ref(1)
        const selectedLessons = (0,reactivity_esm_bundler/* ref */.KR)([]);
        // const vocabularyJobStatus = ref('none' as JobStatus)
        // const vocabularyDLSize = ref(0)
        let serviceErrorNotif = null;
        const vocabSuggestionsDownloadStatus = (0,runtime_core_esm_bundler/* computed */.EW)(() => {
            if (offlineState.value.offlineServices.vocabulary_suggestions.status === 'downloaded')
                return $i18n.t('OfflineSettingsPage.settings.offlineDataStatus.downloaded');
            if (offlineState.value.offlineServices.vocabulary_suggestions.status === 'downloading')
                return $i18n.t('OfflineSettingsPage.settings.offlineDataStatus.downloading');
            if (offlineState.value.offlineServices.vocabulary_suggestions.status === 'pending')
                return $i18n.t('OfflineSettingsPage.settings.offlineDataStatus.pending');
            if (offlineState.value.offlineServices.vocabulary_suggestions.status === 'error')
                return $i18n.t('OfflineSettingsPage.settings.offlineDataStatus.error');
            if (offlineState.value.offlineServices.vocabulary_suggestions.status === 'deleting')
                return $i18n.t('OfflineSettingsPage.settings.offlineDataStatus.deleting');
            if (offlineState.value.offlineServices.vocabulary_suggestions.status === 'paused')
                return $i18n.t('OfflineSettingsPage.settings.offlineDataStatus.paused');
            return $i18n.t('OfflineSettingsPage.settings.offlineDataStatus.none');
        });
        const dictionaryDownloadStatus = (0,runtime_core_esm_bundler/* computed */.EW)(() => {
            if (offlineState.value.offlineServices.dictionary.status === 'downloaded')
                return $i18n.t('OfflineSettingsPage.settings.offlineDataStatus.downloaded');
            if (offlineState.value.offlineServices.dictionary.status === 'downloading')
                return $i18n.t('OfflineSettingsPage.settings.offlineDataStatus.downloading');
            if (offlineState.value.offlineServices.dictionary.status === 'pending')
                return $i18n.t('OfflineSettingsPage.settings.offlineDataStatus.pending');
            if (offlineState.value.offlineServices.dictionary.status === 'error')
                return $i18n.t('OfflineSettingsPage.settings.offlineDataStatus.error');
            if (offlineState.value.offlineServices.dictionary.status === 'deleting')
                return $i18n.t('OfflineSettingsPage.settings.offlineDataStatus.deleting');
            if (offlineState.value.offlineServices.dictionary.status === 'paused')
                return $i18n.t('OfflineSettingsPage.settings.offlineDataStatus.paused');
            return $i18n.t('OfflineSettingsPage.settings.offlineDataStatus.none');
        });
        const percentFormatter = new Intl.NumberFormat('en', {
            style: 'percent'
        });
        const vocabSuggestionsDownloadProgress = (0,runtime_core_esm_bundler/* computed */.EW)(() => {
            const progress = offlineState.value.offlineServices.vocabulary_suggestions.download_progress;
            return percentFormatter.format(progress);
        });
        const dictionaryDownloadProgress = (0,runtime_core_esm_bundler/* computed */.EW)(() => {
            const progress = offlineState.value.offlineServices.dictionary.download_progress;
            return percentFormatter.format(progress);
        });
        const dictionaryToggleDisable = (0,runtime_core_esm_bundler/* computed */.EW)(() => {
            return offlineState.value.offlineServices.dictionary.status === 'deleting' || (offlineState.value.offlineServices.dictionary.status === 'pending' && !offlineState.value.offlineServices.dictionary.enabled);
        });
        const vocabularySuggToggleDisable = (0,runtime_core_esm_bundler/* computed */.EW)(() => {
            return offlineState.value.offlineServices.vocabulary_suggestions.status === 'deleting' || (offlineState.value.offlineServices.vocabulary_suggestions.status === 'pending' && !offlineState.value.offlineServices.vocabulary_suggestions.enabled);
        });
        // const exportJobSub: Nullable<Subscription> = null
        // const reCheckDownloadSizes = false
        // if (offlineService && !offlineVocabularyToggle.value) getDownloadSizes()
        const lessonColHeaders = [
            { name: 'lesson', label: 'Lesson', field: 'lesson', align: 'left', sortable: true },
            { name: 'size', label: 'Size', field: 'size', align: 'left', sortable: true },
            { name: 'action', label: 'Action', field: 'action', align: 'left' }
        ];
        const lessonRows = [
            { lesson: 'Going to the market', size: '700  KB', action: 'lots' },
            { lesson: 'Buying fruit', size: '700  KB', action: 'lots' },
            { lesson: 'Meeting friends', size: '700  KB', action: 'lots' }
        ];
        (0,runtime_core_esm_bundler/* watch */.wB)(() => offlineState.value.offlineServices.vocabulary_suggestions.enabled, () => {
            if (!offlineService)
                throw new Error('OfflineService missing');
            if (offlineState.value.offlineServices.vocabulary_suggestions.enabled)
                offlineService.activateService('vocabulary_suggestions');
            else
                offlineService.deactivateService('vocabulary_suggestions');
        });
        (0,runtime_core_esm_bundler/* watch */.wB)(() => offlineState.value.offlineServices.dictionary.enabled, () => {
            if (!offlineService)
                throw new Error('OfflineService missing');
            if (offlineState.value.offlineServices.dictionary.enabled)
                offlineService.activateService('dictionary');
            else
                offlineService.deactivateService('dictionary');
        });
        (0,runtime_core_esm_bundler/* watch */.wB)(offlineServiceStatus, () => {
            console.log(`offlineServiceStatus: ${offlineServiceStatus.value}`);
            if (offlineServiceStatus.value === 'error') {
                if (serviceErrorNotif === null) {
                    (0,runtime_core_esm_bundler/* nextTick */.dY)(() => {
                        serviceErrorNotif = $q.notify({
                            timeout: 0,
                            type: 'negative',
                            position: 'bottom',
                            message: $i18n.t('OfflineSettingsPage.notifications.service.status.error'),
                            actions: [
                                {
                                    label: $i18n.t('OfflineSettingsPage.actions.restart_downloads'),
                                    color: 'white',
                                    handler: () => {
                                        if (!offlineService)
                                            throw new Error('OfflineService missing');
                                        offlineService === null || offlineService === void 0 ? void 0 : offlineService.restartQueueProcessing();
                                    }
                                },
                                {
                                    label: $i18n.t('OfflineSettingsPage.actions.close'),
                                    color: 'white',
                                    handler: () => {
                                        if (!offlineService)
                                            throw new Error('OfflineService missing');
                                        if (serviceErrorNotif)
                                            serviceErrorNotif();
                                    }
                                }
                            ]
                        });
                    });
                }
            }
            else if (offlineServiceStatus.value === 'okay') {
                if (serviceErrorNotif !== null) {
                    serviceErrorNotif();
                    serviceErrorNotif = null;
                }
            }
        });
        function onBackButton() {
            return false;
        }
        /* function onOfflineVocabularyToggle (): void {
          if (!offlineService) {
            throw new Error('Offline service not available')
          }
          if (offlineVocabularyToggle.value) {
            offlineService.enableVocabularyService().catch(() => {
              offlineVocabularyToggle.value = false
              vocabularyJobStatus.value = 'error'
            })
          } else {
            if (offlineState.value.offlineServices.vocabulary.status === 'unsycned' || offlineState.value.offlineServices.vocabulary.status === 'syncing') {
              confirmVocabularyDisable.value = true
              offlineVocabularyToggle.value = true
            } else {
              offlineService.disableVocabularyService()
            }
          }
        }
        
        function disableOfflineVocabulary (): void {
          if (!offlineService) {
            throw new Error('Service offlineService is missing')
          }
          offlineVocabularyToggle.value = false
          confirmVocabularyDisable.value = false
          reCheckDownloadSizes = true
          offlineService.disableVocabularyService()
        }
        
        // TODO check if any offline service is activating/deactivating, then continue activating/deactivation (this needs to be done in App.vue)
        function getDownloadSizes (refresh = false): void {
          if (!offlineService) {
            throw new Error('Service offlineService is missing')
          }
          vocabularyJobStatus.value = 'none'
          vocabularyDLSize.value = 0
          console.log('getDownloadSizes')
          exportJobSub = offlineService.exportVocabularyJob().subscribe({
            next: (vocabJobStatus: ExportVocabularyJobMeta) => {
              vocabularyDLSize.value = vocabJobStatus.size
              console.log(vocabJobStatus)
            },
            complete: () => {
              const delayTime = refresh ? 6000 : 0
              setTimeout(() => {
                console.log('finished')
                vocabularyJobStatus.value = 'finished'
                exportJobSub?.unsubscribe()
              }, delayTime)
            },
            error: () => {
              vocabularyJobStatus.value = 'none'
              exportJobSub?.unsubscribe()
            }
          })
        }
        
        onUnmounted(() => {
          if (exportJobSub) {
            exportJobSub.unsubscribe()
            if (!offlineService) {
              throw new Error('Service offlineService is missing')
            }
            offlineService.abortExportVocabularyJob()
          }
        })
        
        function disableOfflineMode (): void {
          if (!offlineService) {
            throw new Error('Service offlineService is missing')
          }
          offlineToggle.value = false
          offlineState.value.offlineMode = false
          reCheckDownloadSizes = true
          offlineService.disableOfflineMode().then(() => {
            offlineVocabularyToggle.value = false
            offlineDictionaryToggle.value = false
          })
        }
        
        function onOfflineToggle (): void {
          if (offlineService == null) throw new Error('OfflineModeSettings.vue::offlineModeToggled() offlineService not found')
          if (offlineToggle.value) {
            offlineState.value.offlineMode = offlineToggle.value
            if (offlineService) {
              offlineService.enableOfflineMode()
              if (reCheckDownloadSizes) getDownloadSizes()
            }
          } else {
            offlineToggle.value = true // we're intercepting the disabling of this toggle, so turn it back to true
            confirmOfflineDisable.value = true
          }
        } */
        __expose({
            onBackButton
        });
        return (_ctx, _cache) => {
            const _component_q_toggle = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-toggle");
            const _component_q_spinner_pie = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-spinner-pie");
            const _component_q_icon = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-icon");
            const _component_q_btn = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-btn");
            const _component_q_td = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-td");
            const _component_q_table = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-table");
            return ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_1, [
                _cache[17] || (_cache[17] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-h4" }, "Offline Data", -1)),
                ((0,reactivity_esm_bundler/* unref */.R1)(Platform/* default */.Ay).is.nativeMobile || mobileMode.value)
                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_2, [
                        _cache[14] || (_cache[14] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-body1" }, "Manakyun features that use offline data can be used without a network connection. Enable the features below you want to use offline.", -1)),
                        _cache[15] || (_cache[15] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-body1" }, "Ensure your device has a stable network connection and sufficient power before downloading offline data.", -1)),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_3, [
                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_4, [
                                _cache[5] || (_cache[5] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-h5 q-my-none" }, "Offline dictionary", -1)),
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_toggle, {
                                    class: "q-ml-xl",
                                    dense: "",
                                    modelValue: (0,reactivity_esm_bundler/* unref */.R1)(offlineState).offlineServices.dictionary.enabled,
                                    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => (((0,reactivity_esm_bundler/* unref */.R1)(offlineState).offlineServices.dictionary.enabled) = $event)),
                                    disable: dictionaryToggleDisable.value,
                                    color: "primary"
                                }, null, 8, ["modelValue", "disable"])
                            ]),
                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", _hoisted_5, (0,shared_esm_bundler/* toDisplayString */.v_)(`Space required: ${(0,reactivity_esm_bundler/* unref */.R1)(applicationSettings/* DATABASE_SIZE_DICTIONARY */.nv)}`), 1),
                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_6, [
                                _cache[6] || (_cache[6] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-body1 q-my-none" }, "Download status: ", -1)),
                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", _hoisted_7, [
                                    (0,runtime_core_esm_bundler/* createTextVNode */.eW)((0,shared_esm_bundler/* toDisplayString */.v_)(dictionaryDownloadStatus.value) + " ", 1),
                                    ((0,reactivity_esm_bundler/* unref */.R1)(offlineState).offlineServices.dictionary.status === 'downloading' || (0,reactivity_esm_bundler/* unref */.R1)(offlineState).offlineServices.dictionary.status === 'paused')
                                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("span", _hoisted_8, "(" + (0,shared_esm_bundler/* toDisplayString */.v_)(dictionaryDownloadProgress.value) + ")", 1))
                                        : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                                ]),
                                ((0,reactivity_esm_bundler/* unref */.R1)(offlineState).offlineServices.dictionary.status === 'downloading' || (0,reactivity_esm_bundler/* unref */.R1)(offlineState).offlineServices.dictionary.status === 'deleting')
                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_spinner_pie, {
                                        key: 0,
                                        color: "primary",
                                        size: "1.7em",
                                        class: "q-ml-sm"
                                    }))
                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                                ((0,reactivity_esm_bundler/* unref */.R1)(offlineState).offlineServices.dictionary.status === 'downloaded')
                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_icon, {
                                        key: 1,
                                        color: "green",
                                        size: "1.7em",
                                        name: "download_done",
                                        class: "q-ml-sm"
                                    }))
                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                                ((0,reactivity_esm_bundler/* unref */.R1)(offlineState).offlineServices.dictionary.status === 'error')
                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_icon, {
                                        key: 2,
                                        color: "red",
                                        size: "1.7em",
                                        name: "error",
                                        class: "q-ml-sm"
                                    }))
                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                                ((0,reactivity_esm_bundler/* unref */.R1)(offlineState).offlineServices.dictionary.status === 'error')
                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_btn, {
                                        key: 3,
                                        color: "primary",
                                        flat: "",
                                        round: "",
                                        icon: "refresh",
                                        class: "q-ml-sm",
                                        onClick: _cache[1] || (_cache[1] = ($event) => { var _a; return ((_a = (0,reactivity_esm_bundler/* unref */.R1)(offlineService)) === null || _a === void 0 ? void 0 : _a.reactivateService('vocabulary_suggestions')); })
                                    }))
                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                                ((0,reactivity_esm_bundler/* unref */.R1)(offlineState).offlineServices.dictionary.status === 'paused' && !(0,reactivity_esm_bundler/* unref */.R1)(globalStore).hasLocalOrInternetConnection)
                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_icon, {
                                        key: 4,
                                        color: "red",
                                        size: "1.7em",
                                        name: "wifi_off",
                                        class: "q-ml-sm"
                                    }))
                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                    class: "invisible",
                                    disable: "",
                                    color: "primary",
                                    flat: "",
                                    round: "",
                                    icon: "refresh"
                                })
                            ])
                        ]),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_9, [
                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_10, [
                                _cache[7] || (_cache[7] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-h5 q-my-none" }, "Offline vocabulary suggestions", -1)),
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_toggle, {
                                    class: "q-ml-xl",
                                    dense: "",
                                    modelValue: (0,reactivity_esm_bundler/* unref */.R1)(offlineState).offlineServices.vocabulary_suggestions.enabled,
                                    "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => (((0,reactivity_esm_bundler/* unref */.R1)(offlineState).offlineServices.vocabulary_suggestions.enabled) = $event)),
                                    disable: vocabularySuggToggleDisable.value,
                                    color: "primary"
                                }, null, 8, ["modelValue", "disable"])
                            ]),
                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", _hoisted_11, (0,shared_esm_bundler/* toDisplayString */.v_)(`Space required: ${(0,reactivity_esm_bundler/* unref */.R1)(applicationSettings/* DATABASE_SIZE_VOCABULARY_SUGGESTIONS */.ZT)}`), 1),
                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_12, [
                                _cache[8] || (_cache[8] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-body1 q-my-none" }, "Download status: ", -1)),
                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", _hoisted_13, [
                                    (0,runtime_core_esm_bundler/* createTextVNode */.eW)((0,shared_esm_bundler/* toDisplayString */.v_)(vocabSuggestionsDownloadStatus.value) + " ", 1),
                                    ((0,reactivity_esm_bundler/* unref */.R1)(offlineState).offlineServices.vocabulary_suggestions.status === 'downloading' || (0,reactivity_esm_bundler/* unref */.R1)(offlineState).offlineServices.vocabulary_suggestions.status === 'paused')
                                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("span", _hoisted_14, "(" + (0,shared_esm_bundler/* toDisplayString */.v_)(vocabSuggestionsDownloadProgress.value) + ")", 1))
                                        : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                                ]),
                                ((0,reactivity_esm_bundler/* unref */.R1)(offlineState).offlineServices.vocabulary_suggestions.status === 'downloading' || (0,reactivity_esm_bundler/* unref */.R1)(offlineState).offlineServices.vocabulary_suggestions.status === 'deleting')
                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_spinner_pie, {
                                        key: 0,
                                        color: "primary",
                                        size: "1.7em",
                                        class: "q-ml-sm"
                                    }))
                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                                ((0,reactivity_esm_bundler/* unref */.R1)(offlineState).offlineServices.vocabulary_suggestions.status === 'downloaded')
                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_icon, {
                                        key: 1,
                                        color: "green",
                                        size: "1.7em",
                                        name: "download_done",
                                        class: "q-ml-sm"
                                    }))
                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                                ((0,reactivity_esm_bundler/* unref */.R1)(offlineState).offlineServices.vocabulary_suggestions.status === 'error')
                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_icon, {
                                        key: 2,
                                        color: "red",
                                        size: "1.7em",
                                        name: "error",
                                        class: "q-ml-sm"
                                    }))
                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                                ((0,reactivity_esm_bundler/* unref */.R1)(offlineState).offlineServices.vocabulary_suggestions.status === 'error')
                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_btn, {
                                        key: 3,
                                        color: "primary",
                                        flat: "",
                                        round: "",
                                        icon: "refresh",
                                        class: "q-ml-sm",
                                        onClick: _cache[3] || (_cache[3] = ($event) => { var _a; return ((_a = (0,reactivity_esm_bundler/* unref */.R1)(offlineService)) === null || _a === void 0 ? void 0 : _a.reactivateService('vocabulary_suggestions')); })
                                    }))
                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                                ((0,reactivity_esm_bundler/* unref */.R1)(offlineState).offlineServices.vocabulary_suggestions.status === 'paused' && !(0,reactivity_esm_bundler/* unref */.R1)(globalStore).hasLocalOrInternetConnection)
                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_icon, {
                                        key: 4,
                                        color: "red",
                                        size: "1.7em",
                                        name: "wifi_off",
                                        class: "q-ml-sm"
                                    }))
                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                    class: "invisible",
                                    disable: "",
                                    color: "primary",
                                    flat: "",
                                    round: "",
                                    icon: "refresh"
                                })
                            ]),
                            _cache[9] || (_cache[9] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "q-mt-md text-body1" }, "When entering new vocabulary, vocabulary suggestions are shown and can be selected. Vocabulary suggestions allow you to enter new vocabulary quickly.", -1)),
                            _cache[10] || (_cache[10] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", { style: { "flex-shrink": "1" } }, [
                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("img", { src: "images/ui/vocabulary_suggestions_small.png" })
                            ], -1))
                        ]),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_15, [
                            _cache[13] || (_cache[13] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-h5" }, "Offline lessons", -1)),
                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", _hoisted_16, [
                                _cache[11] || (_cache[11] = (0,runtime_core_esm_bundler/* createTextVNode */.eW)("Lessons can also be downloaded individually using the ")),
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, {
                                    name: "download_for_offline",
                                    size: "sm",
                                    color: "green",
                                    class: "q-mx-none"
                                }),
                                _cache[12] || (_cache[12] = (0,runtime_core_esm_bundler/* createTextVNode */.eW)(" button at the top of each lesson page. "))
                            ]),
                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_17, [
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_table, {
                                    flat: "",
                                    bordered: "",
                                    rows: lessonRows,
                                    columns: lessonColHeaders,
                                    "row-key": "lesson",
                                    selection: "multiple",
                                    selected: selectedLessons.value,
                                    "onUpdate:selected": _cache[4] || (_cache[4] = ($event) => ((selectedLessons).value = $event))
                                }, {
                                    "body-cell-action": (0,runtime_core_esm_bundler/* withCtx */.k6)((props) => [
                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_td, {
                                            key: "action",
                                            props: props
                                        }, {
                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                                    round: "",
                                                    color: "red",
                                                    size: "md",
                                                    icon: "delete",
                                                    class: "q-mx-sm"
                                                }),
                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                                    flat: "",
                                                    round: "",
                                                    color: "green",
                                                    size: "1.5em",
                                                    icon: "download_for_offline",
                                                    class: "q-mx-sm"
                                                })
                                            ]),
                                            _: 2
                                        }, 1032, ["props"])
                                    ]),
                                    _: 1
                                }, 8, ["selected"])
                            ])
                        ])
                    ]))
                    : ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_18, _cache[16] || (_cache[16] = [
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", null, "To use Manakyun offline, download the Manakyun app on your iOS or Android.", -1),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", null, "A premium account is required.", -1)
                    ])))
            ]));
        };
    }
}));

;// ./src/pages/settings/OfflineSettingsPage.vue?vue&type=script&setup=true&lang=ts
 
// EXTERNAL MODULE: ./node_modules/quasar/src/components/btn/QBtn.js
var QBtn = __webpack_require__(56384);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/toggle/QToggle.js
var QToggle = __webpack_require__(66908);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/spinner/QSpinnerPie.js
var QSpinnerPie = __webpack_require__(40594);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/icon/QIcon.js
var QIcon = __webpack_require__(50492);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/table/QTable.js + 11 modules
var QTable = __webpack_require__(46254);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/table/QTd.js
var QTd = __webpack_require__(45262);
// EXTERNAL MODULE: ./node_modules/@quasar/app-webpack/lib/webpack/runtime.auto-import.js
var runtime_auto_import = __webpack_require__(98582);
var runtime_auto_import_default = /*#__PURE__*/__webpack_require__.n(runtime_auto_import);
;// ./src/pages/settings/OfflineSettingsPage.vue



const __exports__ = OfflineSettingsPagevue_type_script_setup_true_lang_ts;

/* harmony default export */ const OfflineSettingsPage = (__exports__);
;






runtime_auto_import_default()(OfflineSettingsPagevue_type_script_setup_true_lang_ts, 'components', {QBtn: QBtn/* default */.A,QToggle: QToggle/* default */.A,QSpinnerPie: QSpinnerPie/* default */.A,QIcon: QIcon/* default */.A,QTable: QTable/* default */.A,QTd: QTd/* default */.A});


/***/ })

}]);
//# sourceMappingURL=886.js.map