"use strict";
(globalThis["webpackChunkv2_manakyun_webpack"] = globalThis["webpackChunkv2_manakyun_webpack"] || []).push([[331],{

/***/ 29331:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ HomePage)
});

// EXTERNAL MODULE: ./node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
var runtime_core_esm_bundler = __webpack_require__(61758);
// EXTERNAL MODULE: ./node_modules/@vue/shared/dist/shared.esm-bundler.js
var shared_esm_bundler = __webpack_require__(58790);
// EXTERNAL MODULE: ./node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
var reactivity_esm_bundler = __webpack_require__(38734);
// EXTERNAL MODULE: ./src/services/keys.ts
var keys = __webpack_require__(19462);
// EXTERNAL MODULE: ./node_modules/quasar/src/plugins/platform/Platform.js
var Platform = __webpack_require__(41597);
;// ./node_modules/@quasar/app-webpack/lib/webpack/loader.js.transform-quasar-imports.js!./node_modules/ts-loader/index.js??clonedRuleSet-3.use[0]!./node_modules/@quasar/app-webpack/lib/webpack/loader.vue.auto-import-quasar.js??ruleSet[0].use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[1]!./src/pages/main/HomePage.vue?vue&type=script&lang=ts&setup=true


const _hoisted_1 = { class: "column justify-center items-center" };
const _hoisted_2 = { class: "row justify-start item-center q-ml-md" };
const _hoisted_3 = { class: "q-my-none text-h5" };



// import { storeToRefs } from 'pinia'
// import { useGlobalStore } from '@/stores/global-store'
// https://github.com/apache/cordova-plugin-file
// const globalStore = useGlobalStore()
// const { userSettings } = storeToRefs(globalStore)
/* harmony default export */ const HomePagevue_type_script_lang_ts_setup_true = (/*@__PURE__*/(0,runtime_core_esm_bundler/* defineComponent */.pM)({
    __name: 'HomePage',
    setup(__props, { expose: __expose }) {
        const httpService = (0,runtime_core_esm_bundler/* inject */.WQ)(keys/* HTTP_SERVICE_KEY */.Bg);
        const authService = (0,runtime_core_esm_bundler/* inject */.WQ)(keys/* AUTH_SERVICE_KEY */.zW);
        const fileService = (0,runtime_core_esm_bundler/* inject */.WQ)(keys/* FILE_SERVICE_KEY */.Dm);
        if (!httpService) {
            throw new Error('Service [HttpService] is missing');
        }
        if (!authService) {
            throw new Error('Service [AuthService] is missing');
        }
        if (!fileService) {
            throw new Error('Service [FileService] is missing');
        }
        if (Platform/* default */.Ay.is.cordova) {
            document.addEventListener('deviceready', processFiles, false);
        }
        // https://stackoverflow.com/questions/48336584/assets-folder-structure-in-cordova?rq=3
        // https://stackoverflow.com/questions/34283600/encodingerror-when-cordova-plugin-file?rq=3
        function processFiles() {
            if (!fileService)
                throw new Error('Service [FileService] is missing');
            const daFile = cordova.file.applicationDirectory + '/www/data/helloworld.json';
            fileService.fileExists(daFile).then((result) => console.log(`${result ? 'file exists' : 'file does not exist'}`)).catch(err => {
                console.log('file does not exist');
                console.error(err);
            });
            fileService.readFile(daFile).then((result) => console.log(result)).catch((err) => console.error(err));
            fileService.deleteFile(daFile).then((result) => console.log(result)).catch((err) => console.error(err));
            fileService.fileExists(daFile).then((result) => console.log(`${result ? 'file exists' : 'file does not exist'}`)).catch(err => {
                console.log('file does not exist');
                console.error(err);
            });
        }
        /*
        // Doesn't work in browser
        import Kuroshiro from 'kuroshiro'
        import KuromojiAnalyzer from 'kuroshiro-analyzer-kuromoji'
        const kuroshiro = new Kuroshiro()
        kuroshiro.init(new KuromojiAnalyzer()).then(() => {
          kuroshiro.convert('感じ取れたら手を繋ごう、重なるのは人生のライン and レミリア最高！', { to: 'hiragana' }).then((result: unknown) => {
            console.log('result:')
            console.log(result)
          })
        }).catch((err: unknown) => {
          console.log(err)
        })
        */
        const localDateTime = (0,reactivity_esm_bundler/* ref */.KR)('');
        setInterval(() => {
            localDateTime.value = new Date(Date.now()).toLocaleString();
        }, 1000);
        function onBackButton() {
            return false;
        }
        function makeFile() {
            console.log('hello');
        }
        function getToken() {
            if (authService) {
                authService.fetchSanctumToken();
            }
        }
        function testOmitBy() {
            console.log('deleted');
        }
        __expose({
            onBackButton
        });
        return (_ctx, _cache) => {
            const _component_q_btn = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-btn");
            return ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_1, [
                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_2, [
                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", _hoisted_3, "Local time: " + (0,shared_esm_bundler/* toDisplayString */.v_)(localDateTime.value), 1)
                ]),
                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                    "no-caps": "",
                    label: "Get Sanctum Token",
                    class: "btn-filled q-my-md",
                    onClick: getToken
                }),
                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                    "no-caps": "",
                    label: "Test OmitBy",
                    class: "btn-filled negative q-my-md",
                    onClick: testOmitBy
                }),
                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                    "no-caps": "",
                    label: "Get User Info",
                    class: "btn-filled q-my-md"
                }),
                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                    "no-caps": "",
                    label: "File Test",
                    class: "btn-filled negative cool q-my-md",
                    onClick: makeFile
                }),
                _cache[0] || (_cache[0] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
                    style: { "width": "100px", "height": "50px", "background-color": "pink" },
                    class: "shadow-2"
                }, [
                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", null, "hello!")
                ], -1))
            ]));
        };
    }
}));

;// ./src/pages/main/HomePage.vue?vue&type=script&lang=ts&setup=true
 
// EXTERNAL MODULE: ./node_modules/quasar/src/components/btn/QBtn.js
var QBtn = __webpack_require__(56384);
// EXTERNAL MODULE: ./node_modules/@quasar/app-webpack/lib/webpack/runtime.auto-import.js
var runtime_auto_import = __webpack_require__(98582);
var runtime_auto_import_default = /*#__PURE__*/__webpack_require__.n(runtime_auto_import);
;// ./src/pages/main/HomePage.vue



const __exports__ = HomePagevue_type_script_lang_ts_setup_true;

/* harmony default export */ const HomePage = (__exports__);
;

runtime_auto_import_default()(HomePagevue_type_script_lang_ts_setup_true, 'components', {QBtn: QBtn/* default */.A});


/***/ })

}]);
//# sourceMappingURL=331.js.map