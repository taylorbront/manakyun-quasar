"use strict";
(globalThis["webpackChunkv2_manakyun_webpack"] = globalThis["webpackChunkv2_manakyun_webpack"] || []).push([[658],{

/***/ 69658:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ SignoutPage)
});

// EXTERNAL MODULE: ./node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
var runtime_core_esm_bundler = __webpack_require__(61758);
// EXTERNAL MODULE: ./node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
var reactivity_esm_bundler = __webpack_require__(38734);
// EXTERNAL MODULE: ./src/stores/global-store.ts
var global_store = __webpack_require__(42335);
// EXTERNAL MODULE: ./node_modules/pinia/dist/pinia.mjs + 1 modules
var pinia = __webpack_require__(15679);
// EXTERNAL MODULE: ./src/helpers/helpers.ts
var helpers = __webpack_require__(96436);
// EXTERNAL MODULE: ./src/services/keys.ts
var keys = __webpack_require__(19462);
// EXTERNAL MODULE: ./src/router/routes.ts + 12 modules
var routes = __webpack_require__(76510);
;// ./node_modules/@quasar/app-webpack/lib/webpack/loader.js.transform-quasar-imports.js!./node_modules/ts-loader/index.js??clonedRuleSet-3.use[0]!./node_modules/@quasar/app-webpack/lib/webpack/loader.vue.auto-import-quasar.js??ruleSet[0].use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[1]!./src/pages/auth/SignoutPage.vue?vue&type=script&setup=true&lang=ts


const _hoisted_1 = { class: "fit column items-center justify-center" };
const _hoisted_2 = { class: "row justify-center full-width" };






var SIGNIN_COMP_SLIDE;
(function (SIGNIN_COMP_SLIDE) {
    SIGNIN_COMP_SLIDE["AUTH_PENDING"] = "auth_pending";
    SIGNIN_COMP_SLIDE["NOT_AUTHED"] = "not_authed";
    SIGNIN_COMP_SLIDE["LOGOUT_BTN"] = "logout_btn";
    SIGNIN_COMP_SLIDE["LOGGED_OUT"] = "logged_out";
})(SIGNIN_COMP_SLIDE || (SIGNIN_COMP_SLIDE = {}));
/* harmony default export */ const SignoutPagevue_type_script_setup_true_lang_ts = (/*@__PURE__*/(0,runtime_core_esm_bundler/* defineComponent */.pM)({
    __name: 'SignoutPage',
    setup(__props) {
        const globalStore = (0,global_store/* useGlobalStore */.o)();
        const { appState } = (0,pinia/* storeToRefs */.bP)(globalStore);
        let loadingSub = null;
        const signOutLoader = (0,reactivity_esm_bundler/* ref */.KR)(false);
        const authService = (0,runtime_core_esm_bundler/* inject */.WQ)(keys/* AUTH_SERVICE_KEY */.zW);
        if (!authService) {
            throw new Error('Service [AuthService] is missing');
        }
        const slide = (0,reactivity_esm_bundler/* ref */.KR)(appState.value.firstPage ? SIGNIN_COMP_SLIDE.AUTH_PENDING : SIGNIN_COMP_SLIDE.LOGOUT_BTN);
        (0,helpers/* gracefulLoad */.ap)(globalStore.sessionRefreshed, 0, 3000).subscribe({
            next: (resultEmitted) => {
                if (resultEmitted.emitted) {
                    if (!appState.value.userIsAuthed)
                        slide.value = SIGNIN_COMP_SLIDE.NOT_AUTHED;
                    else
                        slide.value = SIGNIN_COMP_SLIDE.LOGOUT_BTN;
                }
            },
            error: (err) => {
                console.error(err);
                slide.value = SIGNIN_COMP_SLIDE.LOGOUT_BTN;
            }
        });
        function signout() {
            if (!authService)
                throw new Error('Service [AuthService] is missing');
            loadingSub = (0,helpers/* gracefulLoad */.ap)(authService.signoutUser()).subscribe({
                next: (resultEmitted) => {
                    if (resultEmitted.emitted) {
                        slide.value = SIGNIN_COMP_SLIDE.LOGGED_OUT;
                        loadingSub === null || loadingSub === void 0 ? void 0 : loadingSub.unsubscribe();
                    }
                    signOutLoader.value = resultEmitted.loader;
                },
                error: (err) => {
                    console.error(err);
                    slide.value = SIGNIN_COMP_SLIDE.LOGOUT_BTN;
                    loadingSub === null || loadingSub === void 0 ? void 0 : loadingSub.unsubscribe();
                    signOutLoader.value = false;
                }
            });
        }
        return (_ctx, _cache) => {
            const _component_q_spinner_cube = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-spinner-cube");
            const _component_q_carousel_slide = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-carousel-slide");
            const _component_q_btn = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-btn");
            const _component_q_carousel = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-carousel");
            return ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_1, [
                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_carousel, {
                    height: "600px",
                    modelValue: slide.value,
                    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => ((slide).value = $event)),
                    "transition-prev": "slide-right",
                    "transition-next": "slide-left",
                    animated: "",
                    "transition-duration": "450",
                    "control-color": "primary",
                    class: "signin-carousel",
                    "keep-alive": ""
                }, {
                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_carousel_slide, {
                            name: SIGNIN_COMP_SLIDE.AUTH_PENDING,
                            class: "column justify-center items-center"
                        }, {
                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_2, [
                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_spinner_cube, {
                                        color: "primary",
                                        size: "4em"
                                    })
                                ]),
                                _cache[1] || (_cache[1] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-center text-h5" }, "Verifying your sign-in status...", -1))
                            ]),
                            _: 1
                        }, 8, ["name"]),
                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_carousel_slide, {
                            name: SIGNIN_COMP_SLIDE.LOGOUT_BTN,
                            class: "column justify-center items-center"
                        }, {
                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                _cache[2] || (_cache[2] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-h5" }, "Sign out of your account", -1)),
                                _cache[3] || (_cache[3] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-h5" }, "さようなら", -1)),
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                    class: "btn-filled",
                                    "no-caps": "",
                                    loading: signOutLoader.value,
                                    icon: "logout",
                                    label: "Sign out",
                                    onClick: signout
                                }, null, 8, ["loading"])
                            ]),
                            _: 1
                        }, 8, ["name"]),
                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_carousel_slide, {
                            name: SIGNIN_COMP_SLIDE.LOGGED_OUT,
                            class: "column justify-center items-center"
                        }, {
                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                _cache[4] || (_cache[4] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-h5" }, "You have been signed out.", -1)),
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                    class: "btn-filled",
                                    "no-caps": "",
                                    icon: "account_circle",
                                    label: "Sign In",
                                    to: (0,reactivity_esm_bundler/* unref */.R1)(routes/* ROUTE_NAMES */.V2).SIGN_IN
                                }, null, 8, ["to"])
                            ]),
                            _: 1
                        }, 8, ["name"]),
                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_carousel_slide, {
                            name: SIGNIN_COMP_SLIDE.NOT_AUTHED,
                            class: "column justify-center items-center"
                        }, {
                            default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                _cache[5] || (_cache[5] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-h5" }, "You are not currently signed in to Manakyun.", -1)),
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                    class: "btn-filled",
                                    "no-caps": "",
                                    icon: "account_circle",
                                    label: "Sign In",
                                    to: (0,reactivity_esm_bundler/* unref */.R1)(routes/* ROUTE_NAMES */.V2).SIGN_IN
                                }, null, 8, ["to"])
                            ]),
                            _: 1
                        }, 8, ["name"])
                    ]),
                    _: 1
                }, 8, ["modelValue"])
            ]));
        };
    }
}));

;// ./src/pages/auth/SignoutPage.vue?vue&type=script&setup=true&lang=ts
 
// EXTERNAL MODULE: ./node_modules/quasar/src/components/carousel/QCarousel.js
var QCarousel = __webpack_require__(49652);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/carousel/QCarouselSlide.js
var QCarouselSlide = __webpack_require__(8951);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/spinner/QSpinnerCube.js
var QSpinnerCube = __webpack_require__(72363);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/btn/QBtn.js
var QBtn = __webpack_require__(56384);
// EXTERNAL MODULE: ./node_modules/@quasar/app-webpack/lib/webpack/runtime.auto-import.js
var runtime_auto_import = __webpack_require__(98582);
var runtime_auto_import_default = /*#__PURE__*/__webpack_require__.n(runtime_auto_import);
;// ./src/pages/auth/SignoutPage.vue



const __exports__ = SignoutPagevue_type_script_setup_true_lang_ts;

/* harmony default export */ const SignoutPage = (__exports__);
;




runtime_auto_import_default()(SignoutPagevue_type_script_setup_true_lang_ts, 'components', {QCarousel: QCarousel/* default */.A,QCarouselSlide: QCarouselSlide/* default */.A,QSpinnerCube: QSpinnerCube/* default */.A,QBtn: QBtn/* default */.A});


/***/ })

}]);
//# sourceMappingURL=658.js.map