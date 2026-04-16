"use strict";
(globalThis["webpackChunkv2_manakyun_webpack"] = globalThis["webpackChunkv2_manakyun_webpack"] || []).push([[80],{

/***/ 94080:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ DebugPage)
});

// EXTERNAL MODULE: ./node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
var runtime_core_esm_bundler = __webpack_require__(61758);
// EXTERNAL MODULE: ./node_modules/@vue/shared/dist/shared.esm-bundler.js
var shared_esm_bundler = __webpack_require__(58790);
// EXTERNAL MODULE: ./node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
var reactivity_esm_bundler = __webpack_require__(38734);
;// ./node_modules/@quasar/app-webpack/lib/webpack/loader.js.transform-quasar-imports.js!./node_modules/ts-loader/index.js??clonedRuleSet-3.use[0]!./node_modules/@quasar/app-webpack/lib/webpack/loader.vue.auto-import-quasar.js??ruleSet[0].use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[1]!./src/pages/main/DebugPage.vue?vue&type=script&lang=ts&setup=true


const _hoisted_1 = { class: "column" };

/* harmony default export */ const DebugPagevue_type_script_lang_ts_setup_true = (/*@__PURE__*/(0,runtime_core_esm_bundler/* defineComponent */.pM)({
    __name: 'DebugPage',
    setup(__props, { expose: __expose }) {
        const api = (0,reactivity_esm_bundler/* ref */.KR)("https://pwa.v2.manakyun.com");
        const mode = (0,reactivity_esm_bundler/* ref */.KR)("cordova");
        const debugging = (0,reactivity_esm_bundler/* ref */.KR)(true);
        const org = (0,reactivity_esm_bundler/* ref */.KR)(window.location.origin);
        function onBackButton() {
            return false;
        }
        __expose({
            onBackButton
        });
        return (_ctx, _cache) => {
            return ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_1, [
                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", null, (0,shared_esm_bundler/* toDisplayString */.v_)(`process.env.API: ${api.value}`), 1),
                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", null, (0,shared_esm_bundler/* toDisplayString */.v_)(`process.env.MODE: ${mode.value}`), 1),
                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", null, (0,shared_esm_bundler/* toDisplayString */.v_)(`process.env.DEBUGGING: ${debugging.value}`), 1),
                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", null, (0,shared_esm_bundler/* toDisplayString */.v_)(`org: ${org.value}`), 1)
            ]));
        };
    }
}));

;// ./src/pages/main/DebugPage.vue?vue&type=script&lang=ts&setup=true
 
;// ./src/pages/main/DebugPage.vue



const __exports__ = DebugPagevue_type_script_lang_ts_setup_true;

/* harmony default export */ const DebugPage = (__exports__);

/***/ })

}]);
//# sourceMappingURL=80.js.map