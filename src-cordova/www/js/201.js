"use strict";
(globalThis["webpackChunkv2_manakyun_webpack"] = globalThis["webpackChunkv2_manakyun_webpack"] || []).push([[201],{

/***/ 18201:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ AppearanceSettingsPage)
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
// EXTERNAL MODULE: ./src/helpers/helpers.ts
var helpers = __webpack_require__(96436);
;// ./src/css/fonts/MkFonts.ts
const mkFonts = [
    {
        label: 'Roboto',
        value: 'Roboto'
    },
    {
        label: 'Noto Sans Japanese',
        value: 'NotoSansJP-Regular'
    },
    {
        label: 'Noto Serif Japanese',
        value: 'NotoSerifJP-Regular'
    },
    {
        label: 'Zen Kurenaido',
        value: 'ZenKurenaido-Regular'
    }
];
Object.freeze(mkFonts);
/* harmony default export */ const MkFonts = (mkFonts);

// EXTERNAL MODULE: ./node_modules/vue-i18n/dist/vue-i18n.mjs + 3 modules
var vue_i18n = __webpack_require__(23537);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/field/QField.js
var QField = __webpack_require__(67156);
// EXTERNAL MODULE: ./node_modules/rxjs/dist/esm5/internal/Subject.js + 1 modules
var Subject = __webpack_require__(7166);
// EXTERNAL MODULE: ./src/applicationSettings.ts
var applicationSettings = __webpack_require__(83128);
;// ./node_modules/@quasar/app-webpack/lib/webpack/loader.js.transform-quasar-imports.js!./node_modules/ts-loader/index.js??clonedRuleSet-3.use[0]!./node_modules/@quasar/app-webpack/lib/webpack/loader.vue.auto-import-quasar.js??ruleSet[0].use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[1]!./src/pages/settings/AppearanceSettingsPage.vue?vue&type=script&setup=true&lang=ts


const _hoisted_1 = { class: "full-width q-mx-md q-mb-xl" };
const _hoisted_2 = { class: "row" };
const _hoisted_3 = { class: "col-8" };
const _hoisted_4 = { class: "row" };
const _hoisted_5 = { class: "col-8 row items-start justify-start" };
const _hoisted_6 = { class: "row" };
const _hoisted_7 = { class: "col-8 row justify-start items-center" };
const _hoisted_8 = { style: { "flex-grow": "1" } };
const _hoisted_9 = { class: "row" };
const _hoisted_10 = { class: "col-8 row justify-start items-center" };
const _hoisted_11 = { style: { "flex-grow": "1" } };
const _hoisted_12 = { class: "row" };
const _hoisted_13 = { class: "col-8 row justify-start items-center" };
const _hoisted_14 = { style: { "flex-grow": "1" } };
const _hoisted_15 = { class: "row" };
const _hoisted_16 = { class: "col-8 row justify-start items-center" };
const _hoisted_17 = { class: "ruby-color row justify-between items-center full-width" };
const _hoisted_18 = { class: "q-my-none" };
const _hoisted_19 = { class: "row" };
const _hoisted_20 = { class: "col-8" };
const _hoisted_21 = { class: "row q-mt-md" };
const _hoisted_22 = {
    class: "fit row justify-center items-center no-pointer-events",
    style: { "grid-row": "1", "grid-column": "1" }
};









/* harmony default export */ const AppearanceSettingsPagevue_type_script_setup_true_lang_ts = (/*@__PURE__*/(0,runtime_core_esm_bundler/* defineComponent */.pM)({
    __name: 'AppearanceSettingsPage',
    setup(__props, { expose: __expose }) {
        const $i18n = (0,vue_i18n/* useI18n */.s9)();
        const colorPickerPopup = (0,reactivity_esm_bundler/* ref */.KR)(false);
        const colorPickerField = (0,reactivity_esm_bundler/* ref */.KR)(null);
        const globalStore = (0,global_store/* useGlobalStore */.o)();
        const { userSettings } = (0,pinia/* storeToRefs */.bP)(globalStore);
        const fontLoading = (0,reactivity_esm_bundler/* ref */.KR)(false);
        let fontLoadingSub = new Subject/* Subject */.B();
        document.fonts.onloading = () => {
            fontLoadingSub = new Subject/* Subject */.B();
            (0,helpers/* gracefulLoad */.ap)(fontLoadingSub).subscribe({
                next: ({ loader }) => {
                    fontLoading.value = loader;
                }
            });
        };
        document.fonts.onloadingdone = () => {
            if (fontLoadingSub)
                fontLoadingSub.next(true);
        };
        /** ruby options */
        const rubyOption = (0,reactivity_esm_bundler/* ref */.KR)({
            label: $i18n.t(`AppearanceSettingsPage.settings.ruby_mode.${userSettings.value.rubyMode}`),
            value: userSettings.value.rubyMode
        });
        (0,runtime_core_esm_bundler/* watch */.wB)(rubyOption, () => {
            userSettings.value.rubyMode = rubyOption.value.value;
        });
        const rubyModeOptions = [
            {
                label: $i18n.t('AppearanceSettingsPage.settings.ruby_mode.bottom'),
                value: 'bottom'
            },
            {
                label: $i18n.t('AppearanceSettingsPage.settings.ruby_mode.top'),
                value: 'top'
            },
            {
                label: $i18n.t('AppearanceSettingsPage.settings.ruby_mode.none'),
                value: 'none'
            }
        ];
        Object.freeze(rubyModeOptions);
        const currentFont = MkFonts.find((font) => font.value === userSettings.value.jpFontFamily);
        if (currentFont === undefined)
            throw new Error('userSettings.value.jpFontFamily is not recognized');
        const jpFontOption = (0,reactivity_esm_bundler/* ref */.KR)({
            label: currentFont.label,
            value: userSettings.value.jpFontFamily
        });
        (0,runtime_core_esm_bundler/* watch */.wB)(jpFontOption, () => {
            userSettings.value.jpFontFamily = jpFontOption.value.value;
        });
        (0,runtime_core_esm_bundler/* nextTick */.dY)(() => {
            if (colorPickerField.value) {
                (colorPickerField.value.$el).addEventListener('click', toggleColorPicker);
            }
            else {
                throw new Error('colorPickerField element not found');
            }
        });
        function toggleColorPicker() {
            console.log('toggleColorPicker');
            colorPickerPopup.value = !colorPickerPopup.value;
        }
        /* const settingsService = inject<SettingsService>(SETTINGS_SERVICE_KEY)
        
        if (!settingsService) {
          throw new Error('Service [SettingsService] is missing')
        } */
        /* const rubyModeCurrent = rubyModeOptions.find((rubyOption: RubyModeOption) => {
          return rubyOption.value === userSettings.value.rubyMode
        })
        const jpFontCurrent = fontFamilyOptions.find((fontOption: MkFont) => {
          return fontOption.value === userSettings.value.jpFontFamily
        })
        const jpFontSizeCurrent = japFontSizeOptions.find((fontSizeOption: MkFontSizeOption) => {
          return fontSizeOption.value === userSettings.value.jpFontSize
        })
        
        if (!rubyModeCurrent) {
          throw new Error('rubyModeDefault has no default value')
        }
        if (!jpFontCurrent) {
          throw new Error('jpFontCurrent has no default value')
        }
        if (!jpFontSizeCurrent) {
          throw new Error('jpFontSizeCurrent has no default value')
        } */
        /* const syncModeSpinner = ref(false)
        const syncModeRef = rxref<boolean>(userSettings.value.syncMode)
        const syncModeRefSub = settingsService.optionableSetting(syncModeRef, 'syncMode', syncModeSpinner)
        watch(() => userSettings.value.syncMode, () => {
          syncModeRef.silentUpdate(userSettings.value.syncMode)
        })
        
        const darkModeSpinner = ref(false)
        const darkModeRef = rxref<boolean>(userSettings.value.darkMode)
        const darkModeRefSub = settingsService.optionableSetting(darkModeRef, 'darkMode', darkModeSpinner)
        watch(() => userSettings.value.darkMode, () => {
          darkModeRef.silentUpdate(userSettings.value.darkMode)
        })
        
        const fontSizeSpinner = ref(false)
        const jpFontSizeRef = rxref<MkFontSize>(jpFontSizeCurrent.value)
        const jpFontSizeRefSub = settingsService.optionableSetting(jpFontSizeRef, 'jpFontSize', fontSizeSpinner)
        watch(() => userSettings.value.jpFontSize, () => {
          jpFontSizeRef.silentUpdate(userSettings.value.jpFontSize)
        })
        
        const jpFontFamilySpinner = ref(false)
        const jpFontRef = rxref<MkFont>(jpFontCurrent)
        const jpFontFamilyRefSub = settingsService.optionableSetting(jpFontRef, 'jpFontFamily', jpFontFamilySpinner)
        watch(() => userSettings.value.jpFontFamily, () => {
          const daFont = fontFamilyOptions.find((fontOption: MkFont) => {
            return fontOption.value === userSettings.value.jpFontFamily
          })
          if (daFont) jpFontRef.silentUpdate(daFont)
        })
        
        const rubyModeSpinner = ref(false)
        const rubyModeRef = rxref<RubyModeOption>(rubyModeCurrent)
        const rubyModeRefSub = settingsService.optionableSetting(rubyModeRef, 'rubyMode', rubyModeSpinner)
        watch(() => userSettings.value.rubyMode, () => {
          const daRubyMode = rubyModeOptions.find((rubyOption: RubyModeOption) => {
            return rubyOption.value === userSettings.value.rubyMode
          })
          if (daRubyMode) rubyModeRef.silentUpdate(daRubyMode)
        }) */
        (0,runtime_core_esm_bundler/* onBeforeUnmount */.xo)(() => {
            /*   jpFontSizeRefSub.unsubscribe()
              jpFontFamilyRefSub.unsubscribe()
              rubyModeRefSub.unsubscribe()
              darkModeRefSub.unsubscribe()
              syncModeRefSub.unsubscribe() */
        });
        const darkModeLabel = (0,runtime_core_esm_bundler/* computed */.EW)(() => userSettings.value.darkMode ? 'Dark theme' : 'Light theme');
        // const fontExample = 'すべての{人間:にんげん}は、{生:う}まれながらにして{自由:じゆう}であり、かつ、{尊厳:そんげん}と{権利:けんり}とについて{平等:びょうどう}である。{人間:にんげん}は、{理性:りせい}と{良心:りょうしん}とを{授:さず}けられており、{互:たが}いに{同胞:どうほう}の{精神:せいしん}をもって{行動:こうどう}しなければならない。'
        function onBackButton() {
            return false;
        }
        __expose({
            onBackButton
        });
        return (_ctx, _cache) => {
            const _component_q_separator = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-separator");
            const _component_q_toggle = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-toggle");
            const _component_q_select = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-select");
            const _component_q_slider = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-slider");
            const _component_q_tooltip = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-tooltip");
            const _component_q_btn = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-btn");
            const _component_q_color = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-color");
            const _component_q_popup_proxy = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-popup-proxy");
            const _component_q_icon = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-icon");
            const _component_q_spinner_pie = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-spinner-pie");
            const _component_q_card = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-card");
            return ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, null, [
                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_1, [
                    _cache[22] || (_cache[22] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", { class: "col" }, [
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-h5" }, "Appearance Settings"),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-body1 text-grey-6" }, "Configure settings related to Manakyun's appearance.")
                    ], -1)),
                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", null, [
                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_separator),
                        _cache[20] || (_cache[20] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-h6 q-mt-sm q-mb-md" }, "General", -1)),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_2, [
                            _cache[12] || (_cache[12] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", { class: "col-4" }, [
                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-body1 q-mb-none" }, "Theme")
                            ], -1)),
                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_3, [
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_toggle, {
                                    modelValue: (0,reactivity_esm_bundler/* unref */.R1)(userSettings).darkMode,
                                    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => (((0,reactivity_esm_bundler/* unref */.R1)(userSettings).darkMode) = $event)),
                                    label: darkModeLabel.value,
                                    color: "primary"
                                }, null, 8, ["modelValue", "label"])
                            ])
                        ]),
                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_separator),
                        _cache[21] || (_cache[21] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-h6 q-mt-sm q-mb-md" }, "Japanese Text", -1)),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_4, [
                            _cache[13] || (_cache[13] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", { class: "col-4" }, [
                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-body1 q-mb-none" }, "Font")
                            ], -1)),
                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_5, [
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_select, {
                                    class: "q-selection",
                                    square: "",
                                    outlined: "",
                                    dense: "",
                                    modelValue: jpFontOption.value,
                                    "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => ((jpFontOption).value = $event)),
                                    options: (0,reactivity_esm_bundler/* unref */.R1)(MkFonts)
                                }, null, 8, ["modelValue", "options"])
                            ])
                        ]),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_6, [
                            _cache[14] || (_cache[14] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", { class: "col-4" }, [
                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-body1 q-mb-none" }, "Font Size")
                            ], -1)),
                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_7, [
                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_8, [
                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_slider, {
                                        modelValue: (0,reactivity_esm_bundler/* unref */.R1)(userSettings).jpFontSizeMultiplier,
                                        "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => (((0,reactivity_esm_bundler/* unref */.R1)(userSettings).jpFontSizeMultiplier) = $event)),
                                        min: 0.5,
                                        max: 3,
                                        step: 0.1,
                                        snap: "",
                                        label: ""
                                    }, null, 8, ["modelValue"])
                                ]),
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                    class: (0,shared_esm_bundler/* normalizeClass */.C4)({ invisible: (0,reactivity_esm_bundler/* unref */.R1)(userSettings).jpFontSizeMultiplier === (0,reactivity_esm_bundler/* unref */.R1)(global_store/* userSettingsDefaults */.h).jpFontSizeMultiplier }),
                                    onClick: _cache[3] || (_cache[3] = ($event) => ((0,reactivity_esm_bundler/* unref */.R1)(userSettings).jpFontSizeMultiplier = (0,reactivity_esm_bundler/* unref */.R1)(global_store/* userSettingsDefaults */.h).jpFontSizeMultiplier)),
                                    flat: "",
                                    round: "",
                                    icon: "restart_alt",
                                    color: "primary"
                                }, {
                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_tooltip, { delay: (0,reactivity_esm_bundler/* unref */.R1)(applicationSettings/* TOOLTIP_DELAY */.w3) }, {
                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                (0,runtime_core_esm_bundler/* createTextVNode */.eW)((0,shared_esm_bundler/* toDisplayString */.v_)((0,reactivity_esm_bundler/* unref */.R1)($i18n).t('AppearanceSettingsPage.settings.tooltips.reset')), 1)
                                            ]),
                                            _: 1
                                        }, 8, ["delay"])
                                    ]),
                                    _: 1
                                }, 8, ["class"])
                            ])
                        ]),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_9, [
                            _cache[15] || (_cache[15] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", { class: "col-4" }, [
                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-body1 q-mb-none" }, "Line spacing")
                            ], -1)),
                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_10, [
                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_11, [
                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_slider, {
                                        modelValue: (0,reactivity_esm_bundler/* unref */.R1)(userSettings).jpLineSpacingMultiplier,
                                        "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => (((0,reactivity_esm_bundler/* unref */.R1)(userSettings).jpLineSpacingMultiplier) = $event)),
                                        min: 0.8,
                                        max: 2,
                                        step: 0.05,
                                        snap: "",
                                        label: ""
                                    }, null, 8, ["modelValue"])
                                ]),
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                    class: (0,shared_esm_bundler/* normalizeClass */.C4)({ invisible: (0,reactivity_esm_bundler/* unref */.R1)(userSettings).jpLineSpacingMultiplier === (0,reactivity_esm_bundler/* unref */.R1)(global_store/* userSettingsDefaults */.h).jpLineSpacingMultiplier }),
                                    onClick: _cache[5] || (_cache[5] = ($event) => ((0,reactivity_esm_bundler/* unref */.R1)(userSettings).jpLineSpacingMultiplier = (0,reactivity_esm_bundler/* unref */.R1)(global_store/* userSettingsDefaults */.h).jpLineSpacingMultiplier)),
                                    flat: "",
                                    round: "",
                                    icon: "restart_alt",
                                    color: "primary"
                                }, {
                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_tooltip, { delay: (0,reactivity_esm_bundler/* unref */.R1)(applicationSettings/* TOOLTIP_DELAY */.w3) }, {
                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                (0,runtime_core_esm_bundler/* createTextVNode */.eW)((0,shared_esm_bundler/* toDisplayString */.v_)((0,reactivity_esm_bundler/* unref */.R1)($i18n).t('AppearanceSettingsPage.settings.tooltips.reset')), 1)
                                            ]),
                                            _: 1
                                        }, 8, ["delay"])
                                    ]),
                                    _: 1
                                }, 8, ["class"])
                            ])
                        ]),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_12, [
                            _cache[16] || (_cache[16] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", { class: "col-4" }, [
                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-body1 q-mb-none" }, "Furigana size")
                            ], -1)),
                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_13, [
                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_14, [
                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_slider, {
                                        modelValue: (0,reactivity_esm_bundler/* unref */.R1)(userSettings).rubyFontSizeMultiplier,
                                        "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => (((0,reactivity_esm_bundler/* unref */.R1)(userSettings).rubyFontSizeMultiplier) = $event)),
                                        min: 0.5,
                                        max: 3,
                                        step: 0.1,
                                        snap: "",
                                        label: ""
                                    }, null, 8, ["modelValue"])
                                ]),
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                    class: (0,shared_esm_bundler/* normalizeClass */.C4)({ invisible: (0,reactivity_esm_bundler/* unref */.R1)(userSettings).rubyFontSizeMultiplier === (0,reactivity_esm_bundler/* unref */.R1)(global_store/* userSettingsDefaults */.h).rubyFontSizeMultiplier }),
                                    onClick: _cache[7] || (_cache[7] = ($event) => ((0,reactivity_esm_bundler/* unref */.R1)(userSettings).rubyFontSizeMultiplier = (0,reactivity_esm_bundler/* unref */.R1)(global_store/* userSettingsDefaults */.h).rubyFontSizeMultiplier)),
                                    flat: "",
                                    round: "",
                                    icon: "restart_alt",
                                    color: "primary"
                                }, {
                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_tooltip, { delay: (0,reactivity_esm_bundler/* unref */.R1)(applicationSettings/* TOOLTIP_DELAY */.w3) }, {
                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                (0,runtime_core_esm_bundler/* createTextVNode */.eW)((0,shared_esm_bundler/* toDisplayString */.v_)((0,reactivity_esm_bundler/* unref */.R1)($i18n).t('AppearanceSettingsPage.settings.tooltips.reset')), 1)
                                            ]),
                                            _: 1
                                        }, 8, ["delay"])
                                    ]),
                                    _: 1
                                }, 8, ["class"])
                            ])
                        ]),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_15, [
                            _cache[17] || (_cache[17] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", { class: "col-4" }, [
                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-body1 q-mb-none" }, "Furigana color")
                            ], -1)),
                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_16, [
                                (0,runtime_core_esm_bundler/* createVNode */.bF)((0,reactivity_esm_bundler/* unref */.R1)(QField/* default */.A), {
                                    ref_key: "colorPickerField",
                                    ref: colorPickerField,
                                    outlined: "",
                                    dense: "",
                                    class: "cursor-pointer",
                                    style: { "flex-grow": "1", "max-width": "120px" },
                                    clearable: ""
                                }, {
                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_17, [
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", _hoisted_18, (0,shared_esm_bundler/* toDisplayString */.v_)((0,reactivity_esm_bundler/* unref */.R1)(userSettings).rubyFontColor), 1),
                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, { name: "colorize" }, {
                                                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_popup_proxy, {
                                                        modelValue: colorPickerPopup.value,
                                                        "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => ((colorPickerPopup).value = $event)),
                                                        cover: "",
                                                        "transition-show": "scale",
                                                        "transition-hide": "scale"
                                                    }, {
                                                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_color, {
                                                                modelValue: (0,reactivity_esm_bundler/* unref */.R1)(userSettings).rubyFontColor,
                                                                "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => (((0,reactivity_esm_bundler/* unref */.R1)(userSettings).rubyFontColor) = $event))
                                                            }, null, 8, ["modelValue"])
                                                        ]),
                                                        _: 1
                                                    }, 8, ["modelValue"])
                                                ]),
                                                _: 1
                                            })
                                        ])
                                    ]),
                                    _: 1
                                }, 512),
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                    class: (0,shared_esm_bundler/* normalizeClass */.C4)({ invisible: (0,reactivity_esm_bundler/* unref */.R1)(userSettings).rubyFontColor === (0,reactivity_esm_bundler/* unref */.R1)(global_store/* userSettingsDefaults */.h).rubyFontColor }),
                                    onClick: _cache[10] || (_cache[10] = ($event) => ((0,reactivity_esm_bundler/* unref */.R1)(userSettings).rubyFontColor = (0,reactivity_esm_bundler/* unref */.R1)(global_store/* userSettingsDefaults */.h).rubyFontColor)),
                                    flat: "",
                                    round: "",
                                    icon: "restart_alt",
                                    color: "primary"
                                }, {
                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_tooltip, { delay: (0,reactivity_esm_bundler/* unref */.R1)(applicationSettings/* TOOLTIP_DELAY */.w3) }, {
                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                (0,runtime_core_esm_bundler/* createTextVNode */.eW)((0,shared_esm_bundler/* toDisplayString */.v_)((0,reactivity_esm_bundler/* unref */.R1)($i18n).t('AppearanceSettingsPage.settings.tooltips.reset')), 1)
                                            ]),
                                            _: 1
                                        }, 8, ["delay"])
                                    ]),
                                    _: 1
                                }, 8, ["class"])
                            ])
                        ]),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_19, [
                            _cache[18] || (_cache[18] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", { class: "col-4" }, [
                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-body1 q-mb-none" }, "Furigana")
                            ], -1)),
                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_20, [
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_select, {
                                    dense: "",
                                    class: "q-selection",
                                    square: "",
                                    outlined: "",
                                    modelValue: rubyOption.value,
                                    "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => ((rubyOption).value = $event)),
                                    options: rubyModeOptions
                                }, null, 8, ["modelValue"])
                            ])
                        ]),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_21, [
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_card, {
                                flat: "",
                                bordered: "",
                                class: "q-pa-sm",
                                style: { "display": "grid", "justify-content": "center", "align-content": "center" }
                            }, {
                                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", {
                                        class: (0,shared_esm_bundler/* normalizeClass */.C4)(["q-my-none jp-font-normal ruby-font-normal", [(0,reactivity_esm_bundler/* unref */.R1)(globalStore).rubyUnderCSSClass]]),
                                        style: { "grid-row": "1", "grid-column": "1" }
                                    }, _cache[19] || (_cache[19] = [
                                        (0,runtime_core_esm_bundler/* createTextVNode */.eW)("すべての"),
                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("ruby", null, [
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("rb", null, "人間"),
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("rt", null, "にんげん")
                                        ], -1),
                                        (0,runtime_core_esm_bundler/* createTextVNode */.eW)("は"),
                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("ruby", null, [
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("rb", null, "生"),
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("rt", null, "う")
                                        ], -1),
                                        (0,runtime_core_esm_bundler/* createTextVNode */.eW)("まれながらにして"),
                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("ruby", null, [
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("rb", null, "自由"),
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("rt", null, "じゆう")
                                        ], -1),
                                        (0,runtime_core_esm_bundler/* createTextVNode */.eW)("であり、かつ、"),
                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("ruby", null, [
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("rb", null, "尊厳"),
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("rt", null, "そんげん")
                                        ], -1),
                                        (0,runtime_core_esm_bundler/* createTextVNode */.eW)("と"),
                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("ruby", null, [
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("rb", null, "権利"),
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("rt", null, "けんり")
                                        ], -1),
                                        (0,runtime_core_esm_bundler/* createTextVNode */.eW)("とについて"),
                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("ruby", null, [
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("rb", null, "平等"),
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("rt", null, "びょうどう")
                                        ], -1),
                                        (0,runtime_core_esm_bundler/* createTextVNode */.eW)("である。"),
                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("ruby", null, [
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("rb", null, "人間"),
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("rt", null, "にんげん")
                                        ], -1),
                                        (0,runtime_core_esm_bundler/* createTextVNode */.eW)("は、"),
                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("ruby", null, [
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("rb", null, "理性"),
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("rt", null, "りせい")
                                        ], -1),
                                        (0,runtime_core_esm_bundler/* createTextVNode */.eW)("と"),
                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("ruby", null, [
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("rb", null, "良心"),
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("rt", null, "りょうしん")
                                        ], -1),
                                        (0,runtime_core_esm_bundler/* createTextVNode */.eW)("とを"),
                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("ruby", null, [
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("rb", null, "授"),
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("rt", null, "さず")
                                        ], -1),
                                        (0,runtime_core_esm_bundler/* createTextVNode */.eW)("けられており、"),
                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("ruby", null, [
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("rb", null, "互"),
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("rt", null, "たが")
                                        ], -1),
                                        (0,runtime_core_esm_bundler/* createTextVNode */.eW)("いに"),
                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("ruby", null, [
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("rb", null, "同胞"),
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("rt", null, "どうほう")
                                        ], -1),
                                        (0,runtime_core_esm_bundler/* createTextVNode */.eW)("の"),
                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("ruby", null, [
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("rb", null, "精神"),
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("rt", null, "せいしん")
                                        ], -1),
                                        (0,runtime_core_esm_bundler/* createTextVNode */.eW)("をもって"),
                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("ruby", null, [
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("rb", null, "行動"),
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("rt", null, "こうどう")
                                        ], -1),
                                        (0,runtime_core_esm_bundler/* createTextVNode */.eW)("しなければならない。")
                                    ]), 2),
                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_22, [
                                        (0,runtime_core_esm_bundler/* withDirectives */.bo)((0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_spinner_pie, {
                                            color: "primary",
                                            size: "4em"
                                        }, null, 512), [
                                            [runtime_dom_esm_bundler/* vShow */.aG, fontLoading.value]
                                        ])
                                    ])
                                ]),
                                _: 1
                            })
                        ])
                    ])
                ]),
                _cache[23] || (_cache[23] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("link", {
                    rel: "preconnect",
                    href: "https://fonts.googleapis.com"
                }, null, -1)),
                _cache[24] || (_cache[24] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("link", {
                    rel: "preconnect",
                    href: "https://fonts.gstatic.com",
                    crossorigin: "true"
                }, null, -1))
            ], 64));
        };
    }
}));

;// ./src/pages/settings/AppearanceSettingsPage.vue?vue&type=script&setup=true&lang=ts
 
// EXTERNAL MODULE: ./node_modules/vue-loader/dist/exportHelper.js
var exportHelper = __webpack_require__(12807);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/separator/QSeparator.js
var QSeparator = __webpack_require__(10386);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/toggle/QToggle.js
var QToggle = __webpack_require__(66908);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/banner/QBanner.js
var QBanner = __webpack_require__(46868);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/icon/QIcon.js
var QIcon = __webpack_require__(50492);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/select/QSelect.js
var QSelect = __webpack_require__(94940);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/slider/QSlider.js + 1 modules
var QSlider = __webpack_require__(1444);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/btn/QBtn.js
var QBtn = __webpack_require__(56384);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/tooltip/QTooltip.js
var QTooltip = __webpack_require__(97410);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/popup-proxy/QPopupProxy.js
var QPopupProxy = __webpack_require__(48975);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/color/QColor.js + 6 modules
var QColor = __webpack_require__(16044);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/card/QCard.js
var QCard = __webpack_require__(23316);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/spinner/QSpinnerPie.js
var QSpinnerPie = __webpack_require__(40594);
// EXTERNAL MODULE: ./node_modules/@quasar/app-webpack/lib/webpack/runtime.auto-import.js
var runtime_auto_import = __webpack_require__(98582);
var runtime_auto_import_default = /*#__PURE__*/__webpack_require__.n(runtime_auto_import);
;// ./src/pages/settings/AppearanceSettingsPage.vue



;


const __exports__ = /*#__PURE__*/(0,exportHelper/* default */.A)(AppearanceSettingsPagevue_type_script_setup_true_lang_ts, [['__scopeId',"data-v-4a59c092"]])

/* harmony default export */ const AppearanceSettingsPage = (__exports__);
;













runtime_auto_import_default()(AppearanceSettingsPagevue_type_script_setup_true_lang_ts, 'components', {QSeparator: QSeparator/* default */.A,QToggle: QToggle/* default */.A,QBanner: QBanner/* default */.A,QIcon: QIcon/* default */.A,QSelect: QSelect/* default */.A,QSlider: QSlider/* default */.A,QBtn: QBtn/* default */.A,QTooltip: QTooltip/* default */.A,QField: QField/* default */.A,QPopupProxy: QPopupProxy/* default */.A,QColor: QColor/* default */.A,QCard: QCard/* default */.A,QSpinnerPie: QSpinnerPie/* default */.A});


/***/ })

}]);
//# sourceMappingURL=201.js.map