"use strict";
(globalThis["webpackChunkv2_manakyun_webpack"] = globalThis["webpackChunkv2_manakyun_webpack"] || []).push([[555],{

/***/ 79555:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ MainLayout)
});

// EXTERNAL MODULE: ./node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
var runtime_core_esm_bundler = __webpack_require__(61758);
// EXTERNAL MODULE: ./node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
var reactivity_esm_bundler = __webpack_require__(38734);
// EXTERNAL MODULE: ./node_modules/@vue/runtime-dom/dist/runtime-dom.esm-bundler.js
var runtime_dom_esm_bundler = __webpack_require__(29104);
// EXTERNAL MODULE: ./node_modules/@vue/shared/dist/shared.esm-bundler.js
var shared_esm_bundler = __webpack_require__(58790);
// EXTERNAL MODULE: ./src/services/keys.ts
var keys = __webpack_require__(19462);
// EXTERNAL MODULE: ./node_modules/vue-collapsed/dist/index.mjs
var dist = __webpack_require__(12647);
// EXTERNAL MODULE: ./node_modules/vue-router/dist/vue-router.mjs
var vue_router = __webpack_require__(60455);
// EXTERNAL MODULE: ./src/stores/global-store.ts
var global_store = __webpack_require__(42335);
// EXTERNAL MODULE: ./node_modules/pinia/dist/pinia.mjs + 1 modules
var pinia = __webpack_require__(15679);
// EXTERNAL MODULE: ./node_modules/quasar/src/plugins/platform/Platform.js
var Platform = __webpack_require__(41597);
// EXTERNAL MODULE: ./node_modules/quasar/src/composables/use-quasar/use-quasar.js
var use_quasar = __webpack_require__(14907);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/input/QInput.js + 1 modules
var QInput = __webpack_require__(67837);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/drawer/QDrawer.js
var QDrawer = __webpack_require__(76056);
// EXTERNAL MODULE: ./node_modules/vue-i18n/dist/vue-i18n.mjs + 3 modules
var vue_i18n = __webpack_require__(23537);
;// ./node_modules/@quasar/app-webpack/lib/webpack/loader.js.transform-quasar-imports.js!./node_modules/babel-loader/lib/index.js??clonedRuleSet-2.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[4]!./node_modules/@quasar/app-webpack/lib/webpack/loader.vue.auto-import-quasar.js??ruleSet[0].use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[1]!./src/dialogs/OfflineErrorDialog.vue?vue&type=template&id=66ea13b2

function render(_ctx, _cache) {
  const _component_q_avatar = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-avatar");
  const _component_q_item_section = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-item-section");
  const _component_q_item = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-item");
  const _component_q_card_section = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-card-section");
  const _component_q_card = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-card");
  return (0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_card, {
    class: "absolute-center"
  }, {
    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item, null, {
      default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, {
        avatar: ""
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [(0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_avatar, {
          color: "red",
          "text-color": "white",
          icon: "signal_wifi_off"
        })]),
        _: 1
      }), (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, null, {
        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => _cache[0] || (_cache[0] = [(0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
          class: "text-h5"
        }, "You are offline", -1)])),
        _: 1
      })]),
      _: 1
    }), (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_card_section, {
      class: "row items-center"
    }, {
      default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => _cache[1] || (_cache[1] = [(0,runtime_core_esm_bundler/* createElementVNode */.Lk)("span", {
        class: "q-ml-sm"
      }, "To use Manakyun offline, you can activate offline mode.", -1)])),
      _: 1
    })]),
    _: 1
  });
}
// EXTERNAL MODULE: ./node_modules/vue-loader/dist/exportHelper.js
var exportHelper = __webpack_require__(12807);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/card/QCard.js
var QCard = __webpack_require__(23316);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/item/QItem.js
var QItem = __webpack_require__(90124);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/item/QItemSection.js
var QItemSection = __webpack_require__(25173);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/avatar/QAvatar.js
var QAvatar = __webpack_require__(3952);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/card/QCardSection.js
var QCardSection = __webpack_require__(44189);
// EXTERNAL MODULE: ./node_modules/@quasar/app-webpack/lib/webpack/runtime.auto-import.js
var runtime_auto_import = __webpack_require__(98582);
var runtime_auto_import_default = /*#__PURE__*/__webpack_require__.n(runtime_auto_import);
;// ./src/dialogs/OfflineErrorDialog.vue

const script = {}

;
const __exports__ = /*#__PURE__*/(0,exportHelper/* default */.A)(script, [['render',render]])

/* harmony default export */ const OfflineErrorDialog = (__exports__);
;





runtime_auto_import_default()(script, 'components', {QCard: QCard/* default */.A,QItem: QItem/* default */.A,QItemSection: QItemSection/* default */.A,QAvatar: QAvatar/* default */.A,QCardSection: QCardSection/* default */.A});

// EXTERNAL MODULE: ./src/router/routes.ts + 12 modules
var routes = __webpack_require__(76510);
;// ./node_modules/@quasar/app-webpack/lib/webpack/loader.js.transform-quasar-imports.js!./node_modules/ts-loader/index.js??clonedRuleSet-3.use[0]!./node_modules/@quasar/app-webpack/lib/webpack/loader.vue.auto-import-quasar.js??ruleSet[0].use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[1]!./src/layouts/MainLayout.vue?vue&type=script&setup=true&lang=ts


const _hoisted_1 = {
    style: { "position": "relative" },
    class: "row justify-between items-center full-width"
};
const _hoisted_2 = {
    style: { "position": "absolute", "left": "34px" },
    class: "row items-center"
};
const _hoisted_3 = {
    class: "row items-center justify-end",
    style: { "flex-grow": "1" },
    id: "searchBarContainer"
};
const _hoisted_4 = { key: 0 };
const _hoisted_5 = { class: "row items-center justify-between full-width" };
const _hoisted_6 = { class: "row items-center justify-start" };
const _hoisted_7 = {
    key: 0,
    class: "row items-center justify-start"
};
const _hoisted_8 = {
    class: "column items-center full-width",
    style: { "flex-shrink": "1", "background-color": "transparent" }
};
const _hoisted_9 = {
    class: "column items-center q-mb-sm relative-position",
    style: { "background-color": "transparent" }
};
const _hoisted_10 = {
    key: 0,
    rel: "prefetch",
    href: "images/app-logo-96x96.png"
};
const _hoisted_11 = {
    class: "text-h4 q-my-none absolute",
    style: { "top": "80px", "margin": "auto", "background-color": "transparent" }
};
const _hoisted_12 = {
    key: 0,
    class: "full-width column items-center q-my-sm"
};
const _hoisted_13 = {
    class: "column items-center full-width left-nav-win",
    style: { "flex-grow": "1" }
};


 // https://www.npmjs.com/package/vue-collapsed?activeTab=readme







/* harmony default export */ const MainLayoutvue_type_script_setup_true_lang_ts = (/*@__PURE__*/(0,runtime_core_esm_bundler/* defineComponent */.pM)({
    __name: 'MainLayout',
    setup(__props) {
        const globalStore = (0,global_store/* useGlobalStore */.o)();
        const { appState, userInfo } = (0,pinia/* storeToRefs */.bP)(globalStore);
        const $q = (0,use_quasar/* default */.A)();
        const $i18n = (0,vue_i18n/* useI18n */.s9)();
        const referenceOpen = (0,reactivity_esm_bundler/* ref */.KR)(false);
        const appMode = (0,runtime_core_esm_bundler/* inject */.WQ)(keys/* PLATFORM_APP_MODE */.GG);
        const appSearchModeProxy = (0,reactivity_esm_bundler/* ref */.KR)(false);
        const showTitle = (0,reactivity_esm_bundler/* ref */.KR)(true);
        const showSearchBtn = (0,reactivity_esm_bundler/* ref */.KR)(true);
        const showSearcBarCloseBtn = (0,reactivity_esm_bundler/* ref */.KR)(false);
        const toolbarSearchLoading = (0,reactivity_esm_bundler/* ref */.KR)(false);
        const toolbarSearchPlaceholder = (0,reactivity_esm_bundler/* ref */.KR)(appMode ? $i18n.t('MainLayout.toolbar.search.placeholder.app_mode') : $i18n.t('MainLayout.toolbar.search.placeholder.normal_mode'));
        const searchInputRef = (0,reactivity_esm_bundler/* ref */.KR)(null);
        const searchBarModel = (0,reactivity_esm_bundler/* ref */.KR)('');
        const showOtherIcons = (0,reactivity_esm_bundler/* ref */.KR)(true);
        let drawerIsClosing = false;
        const displayUsername = (0,reactivity_esm_bundler/* ref */.KR)(false);
        const scrollbarOptions = (0,runtime_core_esm_bundler/* inject */.WQ)(keys/* UI_SETTING_OVERLAY_SCROLLBARS */.b8);
        if (appMode === undefined) {
            throw new Error('platformMobileBrowser injected var is missing');
        }
        if (scrollbarOptions === undefined) {
            throw new Error('scrollbarOptions not found');
        }
        (0,runtime_core_esm_bundler/* watch */.wB)(() => appState.value.searchMode, () => {
            if (appState.value.searchMode) {
                showOtherIcons.value = false;
                (0,runtime_core_esm_bundler/* nextTick */.dY)(() => {
                    appSearchModeProxy.value = true;
                });
                showSearchBtn.value = false;
                setTimeout(() => {
                    showTitle.value = false;
                }, 80);
                setTimeout(() => {
                    toolbarSearchPlaceholder.value = appMode ? $i18n.t('MainLayout.toolbar.search.placeholder.app_mode') : $i18n.t('MainLayout.toolbar.search.placeholder.normal_mode');
                    showSearcBarCloseBtn.value = true;
                }, 200);
                setTimeout(() => {
                    if (searchInputRef.value)
                        searchInputRef.value.focus();
                }, 300);
            }
            else {
                if (searchInputRef.value)
                    searchInputRef.value.blur();
                if (appMode)
                    toolbarSearchPlaceholder.value = '';
                showSearcBarCloseBtn.value = false;
                (0,runtime_core_esm_bundler/* nextTick */.dY)(() => {
                    appSearchModeProxy.value = false;
                });
                setTimeout(() => {
                    showOtherIcons.value = true;
                }, 250);
            }
        });
        (0,runtime_core_esm_bundler/* nextTick */.dY)(() => {
            if (appMode) {
                const drawerLefter = document.getElementsByClassName('q-drawer__opener fixed-left');
                if (drawerLefter && drawerLefter[0]) {
                    drawerLefter[0].classList.add('no-pointer-events');
                }
                else {
                    console.error('drawerLefter is missing');
                }
            }
        });
        let searchBarContainer = document.getElementById('searchBarContainer');
        const mkAppBtn = document.getElementById('mk-app-btn');
        document.addEventListener('click', (event) => {
            if (appState.value.drawerIsOverlay && (appState.value.drawerOpen || drawerIsClosing)) {
                return;
            }
            if (!searchBarContainer)
                searchBarContainer = document.getElementById('searchBarContainer');
            const searchCard = document.getElementById('search-card-comp');
            if (searchCard && searchCard.contains(event.target)) {
                return;
            }
            if (searchBarContainer && searchBarContainer.contains(event.target)) {
                return;
            }
            if (mkAppBtn && mkAppBtn.contains(event.target)) {
                return;
            }
            appState.value.searchMode = false;
        });
        function searchBarAfterLeave() {
            showSearchBtn.value = true;
        }
        function searchBarLeave() {
            (0,runtime_core_esm_bundler/* nextTick */.dY)(() => {
                if (searchInputRef.value)
                    searchInputRef.value.blur();
            });
            setTimeout(() => {
                showTitle.value = true;
            }, 80);
        }
        function activateSearchMode() {
            appState.value.searchMode = true;
        }
        function disableSearchMode() {
            appState.value.searchMode = false;
        }
        function mainIconClicked() {
            console.log(appState.value.toolbarConfig);
            if (appState.value.toolbarConfig.mode === 'back')
                appState.value.searchMode = false;
            appState.value.toolbarConfig.btnCallback();
        }
        function beforeTransition() {
            // workaround because the carousel events do not work
            thumbStyle.value.opacity = '0';
            thumbStyle.value.width = '0px';
            setTimeout(() => {
                thumbStyle.value.opacity = '0.4';
                thumbStyle.value.width = '8px';
            }, 550);
        }
        const thumbStyle = (0,reactivity_esm_bundler/* ref */.KR)({
            opacity: '0.4',
            width: '8px'
        });
        const showOfflineError = (0,runtime_core_esm_bundler/* computed */.EW)(() => {
            return false;
            // return !globalStore.hasLocalOrInternetConnection && !offlineState.value.offlineMode
        });
        const currentRoute = (0,vue_router/* useRoute */.lq)();
        const routeLevel1 = (0,reactivity_esm_bundler/* ref */.KR)('');
        const routeLevel2 = (0,reactivity_esm_bundler/* ref */.KR)('');
        const routeLevel3 = (0,reactivity_esm_bundler/* ref */.KR)('');
        (0,runtime_core_esm_bundler/* watch */.wB)(currentRoute, () => {
            if (currentRoute.name) {
                const currentRountName = currentRoute.name.toString();
                const dotIndex = currentRountName.indexOf('.');
                if (dotIndex > 0) {
                    const levels = currentRoute.name.toString().split('.');
                    if (levels.length === 1) {
                        routeLevel1.value = levels[0];
                        routeLevel2.value = routeLevel1.value;
                        routeLevel3.value = routeLevel2.value;
                    }
                    else if (levels.length === 2) {
                        routeLevel1.value = levels[0];
                        routeLevel2.value = `${levels[0]}.${levels[1]}`;
                        routeLevel3.value = routeLevel2.value;
                    }
                    else if (levels.length === 3) {
                        routeLevel1.value = levels[0];
                        routeLevel2.value = `${levels[0]}.${levels[1]}`;
                        routeLevel3.value = `${levels[0]}.${levels[1]}.${levels[2]}`;
                    }
                }
                else {
                    routeLevel1.value = currentRountName;
                    routeLevel2.value = currentRountName;
                }
            }
            else {
                routeLevel1.value = '/';
                routeLevel2.value = '';
            }
        }, { immediate: true });
        const navPanelSlide = (0,reactivity_esm_bundler/* ref */.KR)('main');
        function goToNavPanelSlide(navPanel) {
            navPanelSlide.value = navPanel;
        }
        function drawerBeforeHide() {
            drawerIsClosing = true;
            setTimeout(() => {
                drawerIsClosing = false;
            }, 200);
        }
        const mainLinks = [
            {
                title: 'Home',
                icon: 'home',
                route: { name: 'home' }
            },
            {
                title: 'Dictionary',
                icon: 'toc',
                route: { name: 'dictionary' }
            },
            {
                title: 'Getting Started',
                icon: 'cake',
                route: { name: 'gettingstarted' }
            },
            {
                title: 'Search',
                icon: 'search',
                route: { name: 'search' }
            }
        ];
        const learnLinks = [
            {
                title: 'Current Lesson',
                icon: 'watch',
                route: { name: 'lessons.current' }
            },
            {
                title: 'Beginner I',
                icon: 'egg',
                route: { name: 'lessons.beginnerI' }
            },
            {
                title: 'Beginner II',
                icon: 'icecream',
                route: { name: 'lessons.beginnerII' }
            },
            {
                title: 'Intermediate I',
                icon: 'icecream',
                route: { name: 'lessons.intermediateI' }
            },
            {
                title: 'Intermediate II',
                icon: 'tapas',
                route: { name: 'lessons.intermediateII' }
            },
            {
                title: 'Advanced I',
                icon: 'liquor',
                route: { name: 'lessons.advancedI' }
            },
            {
                title: 'Advanced II',
                icon: 'restaurant',
                route: { name: 'lessons.advancedII' }
            },
            {
                title: 'Progress',
                icon: 'leaderboard',
                route: { name: 'lessons.progress' }
            }
        ];
        const vocabularyLinks = [
            {
                title: 'Vocabulary',
                icon: 'format_list_bulleted',
                route: { name: 'vocabulary' }
            },
            {
                title: 'Lists',
                icon: 'format_list_numbered',
                route: { name: 'vocabulary.lists' }
            },
            {
                title: 'Tags',
                icon: 'label',
                route: { name: 'vocabulary.tags' }
            },
            {
                title: 'Quiz',
                icon: 'quiz',
                route: { name: 'vocabulary.quiz' }
            },
            {
                title: 'Summary',
                icon: 'assessment',
                route: { name: 'vocabulary.summary' }
            }
        ];
        const practiceLinks = [
            {
                title: 'Kanji',
                icon: 'lock',
                route: { name: 'practice.kanji' }
            },
            {
                title: 'Hiragana',
                icon: 'groups',
                route: { name: 'practice.hiragana' }
            },
            {
                title: 'Katakana',
                icon: 'share',
                route: { name: 'practice.katakana' }
            },
            {
                title: 'Pronunciation',
                icon: 'phone',
                route: { name: 'practice.pronunciation' }
            }
        ];
        const JlptLinks = [
            {
                title: 'N5',
                icon: 'lock',
                route: { name: 'practice.jlpt.n5' }
            },
            {
                title: 'N4',
                icon: 'groups',
                route: { name: 'practice.jlpt.n4' }
            },
            {
                title: 'N3',
                icon: 'share',
                route: { name: 'practice.jlpt.n3' }
            },
            {
                title: 'N2',
                icon: 'phone',
                route: { name: 'practice.jlpt.n2' }
            },
            {
                title: 'N1',
                icon: 'paid',
                route: { name: 'practice.jlpt.n1' }
            }
        ];
        const referenceLinks = [
            {
                title: 'PhraseBook',
                icon: 'menu_book',
                route: { name: 'reference.phrasebook' }
            },
            {
                title: 'Grammar',
                icon: 'comment_bank',
                route: { name: 'reference.grammar' }
            },
            {
                title: 'Numbers',
                icon: 'pin',
                route: { name: 'reference.numbers' }
            },
            {
                title: 'Date & Time',
                icon: 'calendar_month',
                route: { name: 'reference.datetime' }
            }
        ];
        const moreReferenceLinks = [
            {
                title: 'Idioms',
                icon: 'fact_check',
                route: { name: 'reference.idioms' }
            },
            {
                title: 'Calendar',
                icon: 'store',
                route: { name: 'reference.calendar' }
            }
        ];
        const personalLinks = [
            {
                title: 'Achievements',
                icon: 'emoji_events',
                route: { name: 'achievements' }
            },
            {
                title: 'Account',
                icon: 'account_circle',
                route: { name: 'account' }
            },
            {
                title: 'Help',
                icon: 'help_outline',
                route: { name: 'help' }
            },
            {
                title: 'Contact Us',
                icon: 'contact_support',
                route: { name: 'contact' }
            },
            {
                title: 'Sign out',
                icon: 'logout',
                route: { name: 'signout' },
                route_requirement: { auth_required: true }
            },
            {
                title: 'Debug',
                icon: 'bug_report',
                route: { name: 'debug' }
            }
        ];
        const settingsLinks = [
            {
                title: 'Appearance',
                icon: 'work',
                route: { name: 'settings.appearance' }
            },
            {
                title: 'Offline Data',
                icon: 'face',
                route: { name: 'settings.offline' }
            },
            {
                title: 'Progress',
                icon: 'add_shopping_cart',
                route: { name: 'settings.progress' }
            },
            {
                title: 'Search Bar',
                icon: 'thumb_up_off_alt',
                route: { name: 'settings.search' }
            },
            {
                title: 'Notifications',
                icon: 'touch_app',
                route: { name: 'settings.notifications' }
            }
        ];
        function drawerModeChange(state) {
            appState.value.drawerIsOverlay = !state;
        }
        return (_ctx, _cache) => {
            const _component_q_btn = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-btn");
            const _component_q_toolbar_title = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-toolbar-title");
            const _component_q_icon = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-icon");
            const _component_q_toolbar = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-toolbar");
            const _component_q_header = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-header");
            const _component_q_item_label = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-item-label");
            const _component_q_item_section = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-item-section");
            const _component_q_item = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-item");
            const _component_q_list = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-list");
            const _component_q_scroll_area = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-scroll-area");
            const _component_q_carousel_slide = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-carousel-slide");
            const _component_q_carousel = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-carousel");
            const _component_router_view = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("router-view");
            const _component_q_page_container = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-page-container");
            const _component_q_layout = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-layout");
            const _component_q_dialog = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-dialog");
            return ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, null, [
                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_layout, { view: "lHh Lpr lFf" }, {
                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_header, { class: "" }, {
                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                ((0,reactivity_esm_bundler/* unref */.R1)(appMode))
                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_toolbar, {
                                        key: 0,
                                        class: "q-px-xs"
                                    }, {
                                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_1, [
                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                                    id: "mk-app-btn",
                                                    flat: "",
                                                    dense: "",
                                                    round: "",
                                                    icon: (0,reactivity_esm_bundler/* unref */.R1)(appState).toolbarConfig.icon,
                                                    "aria-label": (0,reactivity_esm_bundler/* unref */.R1)(appState).toolbarConfig.iconLabel,
                                                    onClick: (0,runtime_dom_esm_bundler/* withModifiers */.D$)(mainIconClicked, ["stop", "prevent"])
                                                }, null, 8, ["icon", "aria-label"]),
                                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_2, [
                                                    (showTitle.value)
                                                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_toolbar_title, {
                                                            key: 0,
                                                            class: (0,shared_esm_bundler/* normalizeClass */.C4)({ 'q-pl-none': (0,reactivity_esm_bundler/* unref */.R1)(appMode) })
                                                        }, {
                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                (0,runtime_core_esm_bundler/* createTextVNode */.eW)((0,shared_esm_bundler/* toDisplayString */.v_)((0,reactivity_esm_bundler/* unref */.R1)(appState).toolbarConfig.title), 1)
                                                            ]),
                                                            _: 1
                                                        }, 8, ["class"]))
                                                        : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                                                ]),
                                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_3, [
                                                    (showOtherIcons.value)
                                                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_4, _cache[14] || (_cache[14] = [
                                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", { class: "row items-center justify-end" }, null, -1)
                                                        ])))
                                                        : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(runtime_dom_esm_bundler/* Transition */.eB, {
                                                        name: "searchbar-anim",
                                                        onAfterLeave: searchBarAfterLeave,
                                                        onLeave: searchBarLeave
                                                    }, {
                                                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                            (appSearchModeProxy.value)
                                                                ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)((0,reactivity_esm_bundler/* unref */.R1)(QInput/* default */.A), {
                                                                    ref_key: "searchInputRef",
                                                                    ref: searchInputRef,
                                                                    class: (0,shared_esm_bundler/* normalizeClass */.C4)(["searchbar-input", (0,reactivity_esm_bundler/* unref */.R1)($q).dark.isActive ? 'bg-grey-9' : 'bg-white']),
                                                                    outlined: "",
                                                                    dense: "",
                                                                    placeholder: toolbarSearchPlaceholder.value,
                                                                    modelValue: searchBarModel.value,
                                                                    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => ((searchBarModel).value = $event)),
                                                                    loading: toolbarSearchLoading.value,
                                                                    square: "",
                                                                    dark: (0,reactivity_esm_bundler/* unref */.R1)($q).dark.isActive,
                                                                    key: appSearchModeProxy.value
                                                                }, {
                                                                    prepend: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, { name: "search" })
                                                                    ]),
                                                                    append: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(runtime_dom_esm_bundler/* Transition */.eB, {
                                                                            appear: "",
                                                                            "enter-active-class": "animated fadeIn",
                                                                            "leave-active-class": "animated fadeOut"
                                                                        }, {
                                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                (showSearcBarCloseBtn.value)
                                                                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_btn, {
                                                                                        key: 0,
                                                                                        flat: "",
                                                                                        round: "",
                                                                                        icon: "close",
                                                                                        class: "cursor-pointer",
                                                                                        onClick: disableSearchMode
                                                                                    }))
                                                                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                                                                            ]),
                                                                            _: 1
                                                                        })
                                                                    ]),
                                                                    _: 1
                                                                }, 8, ["placeholder", "modelValue", "loading", "dark", "class"]))
                                                                : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                                                        ]),
                                                        _: 1
                                                    }),
                                                    (showSearchBtn.value)
                                                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_btn, {
                                                            key: 1,
                                                            flat: "",
                                                            round: "",
                                                            color: "white",
                                                            icon: "search",
                                                            onClick: (0,runtime_dom_esm_bundler/* withModifiers */.D$)(activateSearchMode, ["stop", "prevent"])
                                                        }))
                                                        : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                                                ]),
                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                                    flat: "",
                                                    round: "",
                                                    color: "white",
                                                    icon: "more_vert"
                                                })
                                            ])
                                        ]),
                                        _: 1
                                    }))
                                    : ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_toolbar, {
                                        key: 1,
                                        class: ""
                                    }, {
                                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_5, [
                                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_6, [
                                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                                        id: "mk-app-btn",
                                                        flat: "",
                                                        icon: (0,reactivity_esm_bundler/* unref */.R1)(appState).toolbarConfig.icon,
                                                        "aria-label": (0,reactivity_esm_bundler/* unref */.R1)(appState).toolbarConfig.iconLabel,
                                                        onClick: (0,runtime_dom_esm_bundler/* withModifiers */.D$)(mainIconClicked, ["stop", "prevent"])
                                                    }, null, 8, ["icon", "aria-label"]),
                                                    _cache[16] || (_cache[16] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("link", {
                                                        rel: "prefetch",
                                                        href: "icons/favicon-32x32.png"
                                                    }, null, -1)),
                                                    ((0,reactivity_esm_bundler/* unref */.R1)(appState).drawerIsOverlay)
                                                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_7, [
                                                            _cache[15] || (_cache[15] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("img", {
                                                                src: "icons/favicon-32x32.png",
                                                                class: "q-pl-sm"
                                                            }, null, -1)),
                                                            ((0,reactivity_esm_bundler/* unref */.R1)($q).screen.gt.sm)
                                                                ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_toolbar_title, {
                                                                    key: 0,
                                                                    class: "q-px-sm"
                                                                }, {
                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                        (0,runtime_core_esm_bundler/* createTextVNode */.eW)((0,shared_esm_bundler/* toDisplayString */.v_)((0,reactivity_esm_bundler/* unref */.R1)(appState).toolbarConfig.title), 1)
                                                                    ]),
                                                                    _: 1
                                                                }))
                                                                : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                                                        ]))
                                                        : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                                                ]),
                                                (!(0,reactivity_esm_bundler/* unref */.R1)($q).screen.xs)
                                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)((0,reactivity_esm_bundler/* unref */.R1)(QInput/* default */.A), {
                                                        key: 0,
                                                        class: "toolbar-search q-mx-md",
                                                        outlined: "",
                                                        dense: "",
                                                        clearable: "",
                                                        placeholder: toolbarSearchPlaceholder.value,
                                                        modelValue: searchBarModel.value,
                                                        "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => ((searchBarModel).value = $event)),
                                                        loading: toolbarSearchLoading.value,
                                                        square: "",
                                                        style: { "max-width": "550px" },
                                                        onClick: (0,runtime_dom_esm_bundler/* withModifiers */.D$)(activateSearchMode, ["stop", "prevent"])
                                                    }, {
                                                        prepend: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, { name: "search" })
                                                        ]),
                                                        _: 1
                                                    }, 8, ["placeholder", "modelValue", "loading"]))
                                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", null, [
                                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                                        flat: "",
                                                        round: "",
                                                        color: "white",
                                                        icon: "more_vert"
                                                    })
                                                ])
                                            ])
                                        ]),
                                        _: 1
                                    }))
                            ]),
                            _: 1
                        }),
                        (0,runtime_core_esm_bundler/* createVNode */.bF)((0,reactivity_esm_bundler/* unref */.R1)(QDrawer/* default */.A), {
                            onBeforeHide: drawerBeforeHide,
                            modelValue: (0,reactivity_esm_bundler/* unref */.R1)(appState).drawerOpen,
                            "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => (((0,reactivity_esm_bundler/* unref */.R1)(appState).drawerOpen) = $event)),
                            "show-if-above": "",
                            bordered: "",
                            width: 241,
                            onOnLayout: drawerModeChange
                        }, {
                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
                                    class: (0,shared_esm_bundler/* normalizeClass */.C4)(["column items-center justify-center fit", { 'drawer-bg-dark': (0,reactivity_esm_bundler/* unref */.R1)($q).dark.isActive, 'drawer-bg-light': !(0,reactivity_esm_bundler/* unref */.R1)($q).dark.isActive }])
                                }, [
                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_8, [
                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_9, [
                                            ((0,reactivity_esm_bundler/* unref */.R1)(Platform/* default */.Ay).is.nativeMobile || (0,reactivity_esm_bundler/* unref */.R1)(Platform/* default */.Ay).is.electron)
                                                ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("link", _hoisted_10))
                                                : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                                            _cache[17] || (_cache[17] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
                                                class: "diarama q-pa-none q-ma-none",
                                                style: { "width": "240px", "height": "110px", "overflow": "hidden" }
                                            }, null, -1)),
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", _hoisted_11, (0,shared_esm_bundler/* toDisplayString */.v_)((0,reactivity_esm_bundler/* unref */.R1)(appState).toolbarConfig.title), 1)
                                        ]),
                                        (!(0,reactivity_esm_bundler/* unref */.R1)(appState).userIsAuthed)
                                            ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_12, [
                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                                    class: "btn-filled",
                                                    "no-caps": "",
                                                    icon: "account_circle",
                                                    label: "Sign in",
                                                    to: { name: (0,reactivity_esm_bundler/* unref */.R1)(routes/* ROUTE_NAMES */.V2).SIGN_IN }
                                                }, null, 8, ["to"])
                                            ]))
                                            : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                                    ]),
                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_13, [
                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_carousel, {
                                            modelValue: navPanelSlide.value,
                                            "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => ((navPanelSlide).value = $event)),
                                            "transition-prev": "slide-right",
                                            "transition-next": "slide-left",
                                            animated: "",
                                            "keep-alive": "",
                                            height: "100%",
                                            class: "full-width",
                                            onBeforeTransition: beforeTransition,
                                            style: { "background-color": "transparent" }
                                        }, {
                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_carousel_slide, {
                                                    name: "main",
                                                    class: "fit q-pa-none q-ma-none",
                                                    style: { "background-color": "transparent" }
                                                }, {
                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_scroll_area, {
                                                            "thumb-style": thumbStyle.value,
                                                            class: "fit",
                                                            style: { "background-color": "transparent" }
                                                        }, {
                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_list, {
                                                                    dense: (0,reactivity_esm_bundler/* unref */.R1)(Platform/* default */.Ay).is.desktop
                                                                }, {
                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_label, {
                                                                            header: "",
                                                                            class: "q-py-sm"
                                                                        }, {
                                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => _cache[18] || (_cache[18] = [
                                                                                (0,runtime_core_esm_bundler/* createTextVNode */.eW)("Main")
                                                                            ])),
                                                                            _: 1
                                                                        }),
                                                                        ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, null, (0,runtime_core_esm_bundler/* renderList */.pI)(mainLinks, (mainLink) => {
                                                                            return (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item, {
                                                                                clickable: "",
                                                                                to: mainLink.route,
                                                                                key: mainLink.title,
                                                                                exact: ""
                                                                            }, {
                                                                                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, { avatar: "" }, {
                                                                                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, {
                                                                                                name: mainLink.icon
                                                                                            }, null, 8, ["name"])
                                                                                        ]),
                                                                                        _: 2
                                                                                    }, 1024),
                                                                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, null, {
                                                                                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_label, null, {
                                                                                                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                                    (0,runtime_core_esm_bundler/* createTextVNode */.eW)((0,shared_esm_bundler/* toDisplayString */.v_)(mainLink.title), 1)
                                                                                                ]),
                                                                                                _: 2
                                                                                            }, 1024)
                                                                                        ]),
                                                                                        _: 2
                                                                                    }, 1024)
                                                                                ]),
                                                                                _: 2
                                                                            }, 1032, ["to"]);
                                                                        }), 64)),
                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_label, {
                                                                            header: "",
                                                                            class: "q-py-sm q-mt-md"
                                                                        }, {
                                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => _cache[19] || (_cache[19] = [
                                                                                (0,runtime_core_esm_bundler/* createTextVNode */.eW)("Learn")
                                                                            ])),
                                                                            _: 1
                                                                        }),
                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item, {
                                                                            clickable: "",
                                                                            onClick: _cache[2] || (_cache[2] = ($event) => (goToNavPanelSlide('vocabulary'))),
                                                                            active: routeLevel1.value == 'vocabulary'
                                                                        }, {
                                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, { avatar: "" }, {
                                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, { name: "format_list_bulleted" })
                                                                                    ]),
                                                                                    _: 1
                                                                                }),
                                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, null, {
                                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_label, null, {
                                                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => _cache[20] || (_cache[20] = [
                                                                                                (0,runtime_core_esm_bundler/* createTextVNode */.eW)("Vocabulary")
                                                                                            ])),
                                                                                            _: 1
                                                                                        })
                                                                                    ]),
                                                                                    _: 1
                                                                                }),
                                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, { avatar: "" }, {
                                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, { name: "navigate_next" })
                                                                                    ]),
                                                                                    _: 1
                                                                                })
                                                                            ]),
                                                                            _: 1
                                                                        }, 8, ["active"]),
                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item, {
                                                                            clickable: "",
                                                                            onClick: _cache[3] || (_cache[3] = ($event) => (goToNavPanelSlide('lessons'))),
                                                                            active: routeLevel1.value == 'lessons'
                                                                        }, {
                                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, { avatar: "" }, {
                                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, { name: "school" })
                                                                                    ]),
                                                                                    _: 1
                                                                                }),
                                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, null, {
                                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_label, null, {
                                                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => _cache[21] || (_cache[21] = [
                                                                                                (0,runtime_core_esm_bundler/* createTextVNode */.eW)("Lessons")
                                                                                            ])),
                                                                                            _: 1
                                                                                        })
                                                                                    ]),
                                                                                    _: 1
                                                                                }),
                                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, { avatar: "" }, {
                                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, { name: "navigate_next" })
                                                                                    ]),
                                                                                    _: 1
                                                                                })
                                                                            ]),
                                                                            _: 1
                                                                        }, 8, ["active"]),
                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_label, {
                                                                            header: "",
                                                                            class: "q-py-sm q-mt-md"
                                                                        }, {
                                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => _cache[22] || (_cache[22] = [
                                                                                (0,runtime_core_esm_bundler/* createTextVNode */.eW)("Practice")
                                                                            ])),
                                                                            _: 1
                                                                        }),
                                                                        ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, null, (0,runtime_core_esm_bundler/* renderList */.pI)(practiceLinks, (practiceLink) => {
                                                                            return (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item, {
                                                                                clickable: "",
                                                                                to: practiceLink.route,
                                                                                key: practiceLink.title,
                                                                                exact: ""
                                                                            }, {
                                                                                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, { avatar: "" }, {
                                                                                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, {
                                                                                                name: practiceLink.icon
                                                                                            }, null, 8, ["name"])
                                                                                        ]),
                                                                                        _: 2
                                                                                    }, 1024),
                                                                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, null, {
                                                                                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_label, null, {
                                                                                                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                                    (0,runtime_core_esm_bundler/* createTextVNode */.eW)((0,shared_esm_bundler/* toDisplayString */.v_)(practiceLink.title), 1)
                                                                                                ]),
                                                                                                _: 2
                                                                                            }, 1024)
                                                                                        ]),
                                                                                        _: 2
                                                                                    }, 1024)
                                                                                ]),
                                                                                _: 2
                                                                            }, 1032, ["to"]);
                                                                        }), 64)),
                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item, {
                                                                            clickable: "",
                                                                            onClick: _cache[4] || (_cache[4] = ($event) => (goToNavPanelSlide('jlpt'))),
                                                                            active: routeLevel2.value == 'practice.jlpt'
                                                                        }, {
                                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, { avatar: "" }, {
                                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, { name: "lock" })
                                                                                    ]),
                                                                                    _: 1
                                                                                }),
                                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, null, {
                                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_label, null, {
                                                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => _cache[23] || (_cache[23] = [
                                                                                                (0,runtime_core_esm_bundler/* createTextVNode */.eW)("JLPT")
                                                                                            ])),
                                                                                            _: 1
                                                                                        })
                                                                                    ]),
                                                                                    _: 1
                                                                                }),
                                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, { avatar: "" }, {
                                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, { name: "navigate_next" })
                                                                                    ]),
                                                                                    _: 1
                                                                                })
                                                                            ]),
                                                                            _: 1
                                                                        }, 8, ["active"]),
                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_label, {
                                                                            header: "",
                                                                            class: "q-py-sm q-mt-md"
                                                                        }, {
                                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => _cache[24] || (_cache[24] = [
                                                                                (0,runtime_core_esm_bundler/* createTextVNode */.eW)("Reference")
                                                                            ])),
                                                                            _: 1
                                                                        }),
                                                                        ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, null, (0,runtime_core_esm_bundler/* renderList */.pI)(referenceLinks, (referenceLink) => {
                                                                            return (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item, {
                                                                                clickable: "",
                                                                                to: referenceLink.route,
                                                                                key: referenceLink.title,
                                                                                exact: ""
                                                                            }, {
                                                                                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, { avatar: "" }, {
                                                                                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, {
                                                                                                name: referenceLink.icon
                                                                                            }, null, 8, ["name"])
                                                                                        ]),
                                                                                        _: 2
                                                                                    }, 1024),
                                                                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, null, {
                                                                                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_label, null, {
                                                                                                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                                    (0,runtime_core_esm_bundler/* createTextVNode */.eW)((0,shared_esm_bundler/* toDisplayString */.v_)(referenceLink.title), 1)
                                                                                                ]),
                                                                                                _: 2
                                                                                            }, 1024)
                                                                                        ]),
                                                                                        _: 2
                                                                                    }, 1024)
                                                                                ]),
                                                                                _: 2
                                                                            }, 1032, ["to"]);
                                                                        }), 64)),
                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)((0,reactivity_esm_bundler/* unref */.R1)(dist/* Collapse */.S), {
                                                                            when: referenceOpen.value,
                                                                            class: "v-collapse"
                                                                        }, {
                                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, null, (0,runtime_core_esm_bundler/* renderList */.pI)(moreReferenceLinks, (moreReferenceLink) => {
                                                                                    return (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item, {
                                                                                        clickable: "",
                                                                                        to: moreReferenceLink.route,
                                                                                        key: moreReferenceLink.title,
                                                                                        exact: ""
                                                                                    }, {
                                                                                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, { avatar: "" }, {
                                                                                                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, {
                                                                                                        name: moreReferenceLink.icon
                                                                                                    }, null, 8, ["name"])
                                                                                                ]),
                                                                                                _: 2
                                                                                            }, 1024),
                                                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, null, {
                                                                                                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_label, null, {
                                                                                                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                                            (0,runtime_core_esm_bundler/* createTextVNode */.eW)((0,shared_esm_bundler/* toDisplayString */.v_)(moreReferenceLink.title), 1)
                                                                                                        ]),
                                                                                                        _: 2
                                                                                                    }, 1024)
                                                                                                ]),
                                                                                                _: 2
                                                                                            }, 1024)
                                                                                        ]),
                                                                                        _: 2
                                                                                    }, 1032, ["to"]);
                                                                                }), 64))
                                                                            ]),
                                                                            _: 1
                                                                        }, 8, ["when"]),
                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item, {
                                                                            clickable: "",
                                                                            onClick: _cache[5] || (_cache[5] = ($event) => (referenceOpen.value = !referenceOpen.value))
                                                                        }, {
                                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, null, {
                                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                        (0,runtime_core_esm_bundler/* createTextVNode */.eW)((0,shared_esm_bundler/* toDisplayString */.v_)(referenceOpen.value ? 'See less' : 'See more'), 1)
                                                                                    ]),
                                                                                    _: 1
                                                                                }),
                                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, { avatar: "" }, {
                                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, {
                                                                                            size: "1.5rem",
                                                                                            name: referenceOpen.value ? 'expand_less' : 'expand_more'
                                                                                        }, null, 8, ["name"])
                                                                                    ]),
                                                                                    _: 1
                                                                                })
                                                                            ]),
                                                                            _: 1
                                                                        }),
                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_label, {
                                                                            header: "",
                                                                            class: "q-py-sm q-mt-md"
                                                                        }, {
                                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => _cache[25] || (_cache[25] = [
                                                                                (0,runtime_core_esm_bundler/* createTextVNode */.eW)("Personal")
                                                                            ])),
                                                                            _: 1
                                                                        }),
                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item, {
                                                                            clickable: "",
                                                                            onClick: _cache[6] || (_cache[6] = ($event) => (goToNavPanelSlide('settings'))),
                                                                            active: routeLevel1.value == 'settings'
                                                                        }, {
                                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, { avatar: "" }, {
                                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, { name: "settings" })
                                                                                    ]),
                                                                                    _: 1
                                                                                }),
                                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, null, {
                                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_label, null, {
                                                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => _cache[26] || (_cache[26] = [
                                                                                                (0,runtime_core_esm_bundler/* createTextVNode */.eW)("Settings")
                                                                                            ])),
                                                                                            _: 1
                                                                                        })
                                                                                    ]),
                                                                                    _: 1
                                                                                }),
                                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, { avatar: "" }, {
                                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, { name: "navigate_next" })
                                                                                    ]),
                                                                                    _: 1
                                                                                })
                                                                            ]),
                                                                            _: 1
                                                                        }, 8, ["active"]),
                                                                        ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, null, (0,runtime_core_esm_bundler/* renderList */.pI)(personalLinks, (personalLink) => {
                                                                            var _a, _b;
                                                                            return ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, {
                                                                                key: personalLink.title
                                                                            }, [
                                                                                (!((_a = personalLink.route_requirement) === null || _a === void 0 ? void 0 : _a.auth_required) || (((_b = personalLink.route_requirement) === null || _b === void 0 ? void 0 : _b.auth_required) && (0,reactivity_esm_bundler/* unref */.R1)(appState).userIsAuthed))
                                                                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_item, {
                                                                                        key: 0,
                                                                                        dense: "",
                                                                                        clickable: "",
                                                                                        to: personalLink.route,
                                                                                        exact: ""
                                                                                    }, {
                                                                                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, { avatar: "" }, {
                                                                                                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, {
                                                                                                        name: personalLink.icon
                                                                                                    }, null, 8, ["name"])
                                                                                                ]),
                                                                                                _: 2
                                                                                            }, 1024),
                                                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, null, {
                                                                                                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_label, null, {
                                                                                                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                                            (0,runtime_core_esm_bundler/* createTextVNode */.eW)((0,shared_esm_bundler/* toDisplayString */.v_)(personalLink.title), 1)
                                                                                                        ]),
                                                                                                        _: 2
                                                                                                    }, 1024)
                                                                                                ]),
                                                                                                _: 2
                                                                                            }, 1024)
                                                                                        ]),
                                                                                        _: 2
                                                                                    }, 1032, ["to"]))
                                                                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                                                                            ], 64));
                                                                        }), 64))
                                                                    ]),
                                                                    _: 1
                                                                }, 8, ["dense"]),
                                                                _cache[27] || (_cache[27] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
                                                                    class: "row justify-center items-center q-my-md",
                                                                    style: { "height": "110px" }
                                                                }, [
                                                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("img", { src: "images/oni_02_w76xh99.png" })
                                                                ], -1))
                                                            ]),
                                                            _: 1
                                                        }, 8, ["thumb-style"])
                                                    ]),
                                                    _: 1
                                                }),
                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_carousel_slide, {
                                                    name: "vocabulary",
                                                    class: "fit q-pa-none q-ma-none"
                                                }, {
                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_scroll_area, {
                                                            class: "fit",
                                                            "thumb-style": thumbStyle.value
                                                        }, {
                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_list, {
                                                                    dense: (0,reactivity_esm_bundler/* unref */.R1)(Platform/* default */.Ay).is.desktop
                                                                }, {
                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item, {
                                                                            clickable: "",
                                                                            onClick: _cache[7] || (_cache[7] = ($event) => (goToNavPanelSlide('main'))),
                                                                            class: "q-mt-md q-mb-sm"
                                                                        }, {
                                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, { avatar: "" }, {
                                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, { name: "navigate_before" })
                                                                                    ]),
                                                                                    _: 1
                                                                                }),
                                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, null, {
                                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_label, null, {
                                                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => _cache[28] || (_cache[28] = [
                                                                                                (0,runtime_core_esm_bundler/* createTextVNode */.eW)("Main")
                                                                                            ])),
                                                                                            _: 1
                                                                                        })
                                                                                    ]),
                                                                                    _: 1
                                                                                })
                                                                            ]),
                                                                            _: 1
                                                                        }),
                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_label, {
                                                                            header: "",
                                                                            class: "q-py-sm"
                                                                        }, {
                                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => _cache[29] || (_cache[29] = [
                                                                                (0,runtime_core_esm_bundler/* createTextVNode */.eW)("Vocabulary")
                                                                            ])),
                                                                            _: 1
                                                                        }),
                                                                        ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, null, (0,runtime_core_esm_bundler/* renderList */.pI)(vocabularyLinks, (vocabularyLink) => {
                                                                            return (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item, {
                                                                                clickable: "",
                                                                                to: vocabularyLink.route,
                                                                                key: vocabularyLink.title,
                                                                                exact: ""
                                                                            }, {
                                                                                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, { avatar: "" }, {
                                                                                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, {
                                                                                                name: vocabularyLink.icon
                                                                                            }, null, 8, ["name"])
                                                                                        ]),
                                                                                        _: 2
                                                                                    }, 1024),
                                                                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, null, {
                                                                                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_label, null, {
                                                                                                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                                    (0,runtime_core_esm_bundler/* createTextVNode */.eW)((0,shared_esm_bundler/* toDisplayString */.v_)(vocabularyLink.title), 1)
                                                                                                ]),
                                                                                                _: 2
                                                                                            }, 1024)
                                                                                        ]),
                                                                                        _: 2
                                                                                    }, 1024)
                                                                                ]),
                                                                                _: 2
                                                                            }, 1032, ["to"]);
                                                                        }), 64))
                                                                    ]),
                                                                    _: 1
                                                                }, 8, ["dense"])
                                                            ]),
                                                            _: 1
                                                        }, 8, ["thumb-style"])
                                                    ]),
                                                    _: 1
                                                }),
                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_carousel_slide, {
                                                    name: "lessons",
                                                    class: "fit q-pa-none q-ma-none"
                                                }, {
                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_scroll_area, {
                                                            class: "fit",
                                                            "thumb-style": thumbStyle.value
                                                        }, {
                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_list, {
                                                                    dense: (0,reactivity_esm_bundler/* unref */.R1)(Platform/* default */.Ay).is.desktop
                                                                }, {
                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item, {
                                                                            clickable: "",
                                                                            onClick: _cache[8] || (_cache[8] = ($event) => (goToNavPanelSlide('main'))),
                                                                            class: "q-mt-md q-mb-sm"
                                                                        }, {
                                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, { avatar: "" }, {
                                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, { name: "navigate_before" })
                                                                                    ]),
                                                                                    _: 1
                                                                                }),
                                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, null, {
                                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_label, null, {
                                                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => _cache[30] || (_cache[30] = [
                                                                                                (0,runtime_core_esm_bundler/* createTextVNode */.eW)("Main")
                                                                                            ])),
                                                                                            _: 1
                                                                                        })
                                                                                    ]),
                                                                                    _: 1
                                                                                })
                                                                            ]),
                                                                            _: 1
                                                                        }),
                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_label, {
                                                                            header: "",
                                                                            class: "q-py-sm"
                                                                        }, {
                                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => _cache[31] || (_cache[31] = [
                                                                                (0,runtime_core_esm_bundler/* createTextVNode */.eW)("Lessons")
                                                                            ])),
                                                                            _: 1
                                                                        }),
                                                                        ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, null, (0,runtime_core_esm_bundler/* renderList */.pI)(learnLinks, (learnLink) => {
                                                                            return (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item, {
                                                                                clickable: "",
                                                                                to: learnLink.route,
                                                                                key: learnLink.title,
                                                                                exact: ""
                                                                            }, {
                                                                                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, { avatar: "" }, {
                                                                                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, {
                                                                                                name: learnLink.icon
                                                                                            }, null, 8, ["name"])
                                                                                        ]),
                                                                                        _: 2
                                                                                    }, 1024),
                                                                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, null, {
                                                                                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_label, null, {
                                                                                                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                                    (0,runtime_core_esm_bundler/* createTextVNode */.eW)((0,shared_esm_bundler/* toDisplayString */.v_)(learnLink.title), 1)
                                                                                                ]),
                                                                                                _: 2
                                                                                            }, 1024)
                                                                                        ]),
                                                                                        _: 2
                                                                                    }, 1024)
                                                                                ]),
                                                                                _: 2
                                                                            }, 1032, ["to"]);
                                                                        }), 64))
                                                                    ]),
                                                                    _: 1
                                                                }, 8, ["dense"])
                                                            ]),
                                                            _: 1
                                                        }, 8, ["thumb-style"])
                                                    ]),
                                                    _: 1
                                                }),
                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_carousel_slide, {
                                                    name: "jlpt",
                                                    class: "fit q-pa-none q-ma-none"
                                                }, {
                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_scroll_area, {
                                                            class: "fit",
                                                            "thumb-style": thumbStyle.value
                                                        }, {
                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_list, {
                                                                    dense: (0,reactivity_esm_bundler/* unref */.R1)(Platform/* default */.Ay).is.desktop
                                                                }, {
                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item, {
                                                                            clickable: "",
                                                                            onClick: _cache[9] || (_cache[9] = ($event) => (goToNavPanelSlide('main'))),
                                                                            class: "q-mt-md q-mb-sm"
                                                                        }, {
                                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, { avatar: "" }, {
                                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, { name: "navigate_before" })
                                                                                    ]),
                                                                                    _: 1
                                                                                }),
                                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, null, {
                                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_label, null, {
                                                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => _cache[32] || (_cache[32] = [
                                                                                                (0,runtime_core_esm_bundler/* createTextVNode */.eW)("Main")
                                                                                            ])),
                                                                                            _: 1
                                                                                        })
                                                                                    ]),
                                                                                    _: 1
                                                                                })
                                                                            ]),
                                                                            _: 1
                                                                        }),
                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_label, {
                                                                            header: "",
                                                                            class: "q-py-sm"
                                                                        }, {
                                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => _cache[33] || (_cache[33] = [
                                                                                (0,runtime_core_esm_bundler/* createTextVNode */.eW)("JLPT Practice")
                                                                            ])),
                                                                            _: 1
                                                                        }),
                                                                        ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, null, (0,runtime_core_esm_bundler/* renderList */.pI)(JlptLinks, (JlptLink) => {
                                                                            return (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item, {
                                                                                clickable: "",
                                                                                to: JlptLink.route,
                                                                                key: JlptLink.title,
                                                                                exact: ""
                                                                            }, {
                                                                                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, { avatar: "" }, {
                                                                                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, {
                                                                                                name: JlptLink.icon
                                                                                            }, null, 8, ["name"])
                                                                                        ]),
                                                                                        _: 2
                                                                                    }, 1024),
                                                                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, null, {
                                                                                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_label, null, {
                                                                                                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                                    (0,runtime_core_esm_bundler/* createTextVNode */.eW)((0,shared_esm_bundler/* toDisplayString */.v_)(JlptLink.title), 1)
                                                                                                ]),
                                                                                                _: 2
                                                                                            }, 1024)
                                                                                        ]),
                                                                                        _: 2
                                                                                    }, 1024)
                                                                                ]),
                                                                                _: 2
                                                                            }, 1032, ["to"]);
                                                                        }), 64))
                                                                    ]),
                                                                    _: 1
                                                                }, 8, ["dense"])
                                                            ]),
                                                            _: 1
                                                        }, 8, ["thumb-style"])
                                                    ]),
                                                    _: 1
                                                }),
                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_carousel_slide, {
                                                    name: "settings",
                                                    class: "fit q-pa-none q-ma-none"
                                                }, {
                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_scroll_area, {
                                                            class: "fit",
                                                            "thumb-style": thumbStyle.value
                                                        }, {
                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_list, {
                                                                    dense: (0,reactivity_esm_bundler/* unref */.R1)(Platform/* default */.Ay).is.desktop
                                                                }, {
                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item, {
                                                                            clickable: "",
                                                                            onClick: _cache[10] || (_cache[10] = ($event) => (goToNavPanelSlide('main'))),
                                                                            class: "q-mt-md q-mb-sm"
                                                                        }, {
                                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, { avatar: "" }, {
                                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, { name: "navigate_before" })
                                                                                    ]),
                                                                                    _: 1
                                                                                }),
                                                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, null, {
                                                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_label, null, {
                                                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => _cache[34] || (_cache[34] = [
                                                                                                (0,runtime_core_esm_bundler/* createTextVNode */.eW)("Main")
                                                                                            ])),
                                                                                            _: 1
                                                                                        })
                                                                                    ]),
                                                                                    _: 1
                                                                                })
                                                                            ]),
                                                                            _: 1
                                                                        }),
                                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_label, {
                                                                            header: "",
                                                                            class: "q-py-sm"
                                                                        }, {
                                                                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => _cache[35] || (_cache[35] = [
                                                                                (0,runtime_core_esm_bundler/* createTextVNode */.eW)("Settings")
                                                                            ])),
                                                                            _: 1
                                                                        }),
                                                                        ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)(runtime_core_esm_bundler/* Fragment */.FK, null, (0,runtime_core_esm_bundler/* renderList */.pI)(settingsLinks, (settingsLink) => {
                                                                            return (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item, {
                                                                                clickable: "",
                                                                                to: settingsLink.route,
                                                                                key: settingsLink.title,
                                                                                exact: ""
                                                                            }, {
                                                                                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, { avatar: "" }, {
                                                                                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, {
                                                                                                name: settingsLink.icon
                                                                                            }, null, 8, ["name"])
                                                                                        ]),
                                                                                        _: 2
                                                                                    }, 1024),
                                                                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, null, {
                                                                                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_label, null, {
                                                                                                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                                                                    (0,runtime_core_esm_bundler/* createTextVNode */.eW)((0,shared_esm_bundler/* toDisplayString */.v_)(settingsLink.title), 1)
                                                                                                ]),
                                                                                                _: 2
                                                                                            }, 1024)
                                                                                        ]),
                                                                                        _: 2
                                                                                    }, 1024)
                                                                                ]),
                                                                                _: 2
                                                                            }, 1032, ["to"]);
                                                                        }), 64))
                                                                    ]),
                                                                    _: 1
                                                                }, 8, ["dense"])
                                                            ]),
                                                            _: 1
                                                        }, 8, ["thumb-style"])
                                                    ]),
                                                    _: 1
                                                })
                                            ]),
                                            _: 1
                                        }, 8, ["modelValue"])
                                    ])
                                ], 2)
                            ]),
                            _: 1
                        }, 8, ["modelValue"]),
                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_page_container, null, {
                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_router_view)
                            ]),
                            _: 1
                        })
                    ]),
                    _: 1
                }),
                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_dialog, {
                    modelValue: showOfflineError.value,
                    "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => ((showOfflineError).value = $event))
                }, {
                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                        (0,runtime_core_esm_bundler/* createVNode */.bF)(OfflineErrorDialog)
                    ]),
                    _: 1
                }, 8, ["modelValue"])
            ], 64));
        };
    }
}));

;// ./src/layouts/MainLayout.vue?vue&type=script&setup=true&lang=ts
 
// EXTERNAL MODULE: ./node_modules/quasar/src/components/layout/QLayout.js
var QLayout = __webpack_require__(62008);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/header/QHeader.js
var QHeader = __webpack_require__(8416);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/toolbar/QToolbar.js
var QToolbar = __webpack_require__(36914);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/btn/QBtn.js
var QBtn = __webpack_require__(56384);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/toolbar/QToolbarTitle.js
var QToolbarTitle = __webpack_require__(39150);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/menu/QMenu.js
var QMenu = __webpack_require__(84436);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/spinner/QSpinnerPie.js
var QSpinnerPie = __webpack_require__(40594);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/icon/QIcon.js
var QIcon = __webpack_require__(50492);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/carousel/QCarousel.js
var QCarousel = __webpack_require__(49652);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/carousel/QCarouselSlide.js
var QCarouselSlide = __webpack_require__(8951);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/scroll-area/QScrollArea.js + 1 modules
var QScrollArea = __webpack_require__(48958);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/skeleton/QSkeleton.js
var QSkeleton = __webpack_require__(43820);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/item/QList.js
var QList = __webpack_require__(53999);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/item/QItemLabel.js
var QItemLabel = __webpack_require__(13796);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/page/QPageContainer.js
var QPageContainer = __webpack_require__(45205);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/dialog/QDialog.js
var QDialog = __webpack_require__(82156);
;// ./src/layouts/MainLayout.vue



;


const MainLayout_exports_ = /*#__PURE__*/(0,exportHelper/* default */.A)(MainLayoutvue_type_script_setup_true_lang_ts, [['__scopeId',"data-v-78c1b8a0"]])

/* harmony default export */ const MainLayout = (MainLayout_exports_);
;




















runtime_auto_import_default()(MainLayoutvue_type_script_setup_true_lang_ts, 'components', {QLayout: QLayout/* default */.A,QHeader: QHeader/* default */.A,QToolbar: QToolbar/* default */.A,QBtn: QBtn/* default */.A,QToolbarTitle: QToolbarTitle/* default */.A,QMenu: QMenu/* default */.A,QSpinnerPie: QSpinnerPie/* default */.A,QInput: QInput/* default */.A,QIcon: QIcon/* default */.A,QDrawer: QDrawer/* default */.A,QCarousel: QCarousel/* default */.A,QCarouselSlide: QCarouselSlide/* default */.A,QScrollArea: QScrollArea/* default */.A,QSkeleton: QSkeleton/* default */.Ay,QList: QList/* default */.A,QItemLabel: QItemLabel/* default */.A,QItem: QItem/* default */.A,QItemSection: QItemSection/* default */.A,QPageContainer: QPageContainer/* default */.A,QDialog: QDialog/* default */.A});


/***/ })

}]);
//# sourceMappingURL=555.js.map