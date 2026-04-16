/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ 54461:
/***/ ((__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) => {


// EXTERNAL MODULE: ./node_modules/core-js/modules/esnext.iterator.constructor.js
var esnext_iterator_constructor = __webpack_require__(37781);
// EXTERNAL MODULE: ./node_modules/core-js/modules/esnext.iterator.filter.js
var esnext_iterator_filter = __webpack_require__(74739);
// EXTERNAL MODULE: ./node_modules/core-js/modules/esnext.iterator.map.js
var esnext_iterator_map = __webpack_require__(68499);
// EXTERNAL MODULE: ./node_modules/@vue/runtime-dom/dist/runtime-dom.esm-bundler.js
var runtime_dom_esm_bundler = __webpack_require__(29104);
// EXTERNAL MODULE: ./node_modules/quasar/src/vue-plugin.js
var vue_plugin = __webpack_require__(36501);
// EXTERNAL MODULE: ./node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
var reactivity_esm_bundler = __webpack_require__(38734);
// EXTERNAL MODULE: ./node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
var runtime_core_esm_bundler = __webpack_require__(61758);
// EXTERNAL MODULE: ./src/services/keys.ts
var keys = __webpack_require__(19462);
// EXTERNAL MODULE: ./src/stores/global-store.ts
var global_store = __webpack_require__(42335);
// EXTERNAL MODULE: ./node_modules/pinia/dist/pinia.mjs + 1 modules
var dist_pinia = __webpack_require__(15679);
// EXTERNAL MODULE: ./node_modules/vue-router/dist/vue-router.mjs
var vue_router = __webpack_require__(60455);
// EXTERNAL MODULE: ./src/applicationSettings.ts
var applicationSettings = __webpack_require__(83128);
// EXTERNAL MODULE: ./node_modules/quasar/src/plugins/notify/Notify.js
var Notify = __webpack_require__(20989);
// EXTERNAL MODULE: ./node_modules/quasar/src/composables/use-quasar/use-quasar.js
var use_quasar = __webpack_require__(14907);
// EXTERNAL MODULE: ./node_modules/vue-i18n/dist/vue-i18n.mjs + 3 modules
var vue_i18n = __webpack_require__(23537);
;// ./node_modules/@quasar/app-webpack/lib/webpack/loader.js.transform-quasar-imports.js!./node_modules/ts-loader/index.js??clonedRuleSet-3.use[0]!./node_modules/@quasar/app-webpack/lib/webpack/loader.vue.auto-import-quasar.js??ruleSet[0].use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[1]!./src/App.vue?vue&type=script&setup=true&lang=ts










/* harmony default export */ const Appvue_type_script_setup_true_lang_ts = (/*@__PURE__*/(0,runtime_core_esm_bundler/* defineComponent */.pM)({
    __name: 'App',
    setup(__props) {
        const authService = (0,runtime_core_esm_bundler/* inject */.WQ)(keys/* AUTH_SERVICE_KEY */.zW);
        const httpService = (0,runtime_core_esm_bundler/* inject */.WQ)(keys/* HTTP_SERVICE_KEY */.Bg);
        const storageService = (0,runtime_core_esm_bundler/* inject */.WQ)(keys/* STORAGE_SERVICE_KEY */.Mm);
        const broadcasterService = (0,runtime_core_esm_bundler/* inject */.WQ)(keys/* BROADCAST_SERVICE_KEY */.gb);
        const appMode = (0,runtime_core_esm_bundler/* inject */.WQ)(keys/* PLATFORM_APP_MODE */.GG);
        const platformFingerprint = (0,runtime_core_esm_bundler/* inject */.WQ)(keys/* PLATFORM_FINGERPRINT */.tO);
        const offlineService = (0,runtime_core_esm_bundler/* inject */.WQ)(keys/* OFFLINE_SERVICE_KEY */.au, null);
        if (!authService) {
            throw new Error('Service [AuthService] is missing');
        }
        if (!httpService) {
            throw new Error('Service [HttpService] is missing');
        }
        if (!storageService) {
            throw new Error('Service [StorageService] is missing');
        }
        if (appMode === undefined) {
            throw new Error('appMode injected var is missing');
        }
        if (broadcasterService === undefined) {
            throw new Error('broadcasterService injected var is missing');
        }
        if (!platformFingerprint) {
            throw new Error('platformFingerprint is missing');
        }
        const vocabularyServicePromise = new Promise((resolve, reject) => {
            (0,runtime_core_esm_bundler/* nextTick */.dY)(() => {
                Promise.all(/* import() */[__webpack_require__.e(121), __webpack_require__.e(996), __webpack_require__.e(278)]).then(__webpack_require__.bind(__webpack_require__, 20278)).then((VocabularyServiceImp) => {
                    if (httpService) {
                        resolve(new VocabularyServiceImp.VocabularyService(httpService, broadcasterService, offlineService));
                    }
                    reject(new Error('httpService not found'));
                });
            });
        });
        (0,runtime_core_esm_bundler/* provide */.Gt)(keys/* VOCABULARY_SERVICE_KEY */.r$, vocabularyServicePromise);
        const router = (0,vue_router/* useRouter */.rd)();
        let navCount = 0;
        const globalStore = (0,global_store/* useGlobalStore */.o)();
        const $q = (0,use_quasar/* default */.A)();
        const $i18n = (0,vue_i18n/* useI18n */.s9)();
        const { appState, userInfo } = (0,dist_pinia/* storeToRefs */.bP)(globalStore);
        // const onlineNotif: ReturnType<typeof Notify.create> | null = null
        let appModeChangeNotif = null;
        let networkNotif = null;
        const overlayScrollbarOptions = (0,reactivity_esm_bundler/* ref */.KR)({
            scrollbars: { theme: $q.dark.isActive ? 'os-theme-dark' : 'os-theme-light' }
        });
        (0,runtime_core_esm_bundler/* provide */.Gt)(keys/* UI_SETTING_OVERLAY_SCROLLBARS */.b8, overlayScrollbarOptions);
        // TODO throw an exception if no local storage, catch and redirect to dictionary page if initial nav is home route
        window.addEventListener('resize', () => {
            if (appMode && window.innerWidth > $q.screen.sizes.sm && appModeChangeNotif === null) {
                appModeChangeNotif = $q.notify({
                    timeout: 0,
                    type: 'info',
                    position: 'top',
                    message: $i18n.t('Application.notifications.screen_change.to_large_screen'),
                    actions: [
                        {
                            label: $i18n.t('Application.actions.refresh_page'),
                            color: 'white',
                            handler: () => {
                                window.location.reload();
                            }
                        }
                    ]
                });
            }
            else if (!appMode && window.innerWidth < $q.screen.sizes.sm && appModeChangeNotif === null) {
                appModeChangeNotif = $q.notify({
                    timeout: 0,
                    type: 'info',
                    position: 'top',
                    message: $i18n.t('Application.notifications.screen_change.to_small_screen'),
                    actions: [
                        {
                            label: $i18n.t('Application.actions.refresh_page'),
                            color: 'white',
                            handler: () => {
                                window.location.reload();
                            }
                        }
                    ]
                });
            }
            else if (appModeChangeNotif && ((appMode && window.innerWidth < $q.screen.sizes.sm) || (!appMode && window.innerWidth >= $q.screen.sizes.sm))) {
                appModeChangeNotif();
                appModeChangeNotif = null;
            }
        });
        /*
         * This is only for necessary app logic that must execute before the first component page renders
        */
        function initApp() {
            if (!authService || !httpService) {
                throw new Error('Services missing');
            }
            globalStore.loadGlobalStoreFromLocalStorage().then(() => {
                refreshApp().then(() => {
                    if (appState.value.userIsAuthed) {
                        offlineService === null || offlineService === void 0 ? void 0 : offlineService.checkDBVersion().then((userWillUpdate) => {
                            // if (!userWillUpdate) offlineService?.resumeQueueProcessing()
                        });
                    }
                });
            });
            // Is this really needed?
            router.beforeEach((to /*, from */) => {
                if (to.meta.route_requirement) {
                    // console.log('before each')
                    // console.log(to.meta.route_requirement)
                    appState.value.routeRequirement = to.meta.route_requirement;
                }
                // TODO if last page was sign in, then dont refresh
                if (navCount >= 2) {
                    // refreshApp()
                }
            });
            router.afterEach((to /*, from: RouteLocationNormalized */) => {
                var _a;
                // theres always an initial navigation from "/"
                // console.log(`to: ${to.name?.toString()}`)
                // console.log(`from: ${from.name?.toString()}`)
                if (navCount < 2)
                    navCount++;
                if (navCount > 1) {
                    appState.value.firstPage = false;
                }
                const toName = (_a = to.name) === null || _a === void 0 ? void 0 : _a.toString();
                if (toName)
                    appState.value.history.unshift(toName);
                if (appState.value.history.length > applicationSettings/* MAX_HISTORY_SAVED */.Kt) {
                    appState.value.history = appState.value.history.slice(0, applicationSettings/* MAX_HISTORY_SAVED */.Kt);
                }
                appState.value.currentRoute = router.currentRoute.value;
            });
            document.addEventListener('visibilitychange', () => {
                if (document.visibilityState === 'visible') {
                    refreshApp();
                }
            });
            appState.value.appInited = true;
        }
        function checkClientId() {
            return new Promise((resolve, reject) => {
                const { clientID } = (0,dist_pinia/* storeToRefs */.bP)((0,global_store/* useGlobalStore */.o)());
                if (clientID.value)
                    resolve(true);
                else {
                    if (!authService)
                        return reject(new Error('AuthService not available'));
                    if (!platformFingerprint)
                        return reject(new Error('Platform fingerprint missing'));
                    authService.requestClientID(platformFingerprint).then((newClientID) => {
                        clientID.value = newClientID;
                        resolve(true);
                    }).catch(err => reject(err));
                }
            });
        }
        /* function syncVocabIfNeeded (syncStatus: Nullable<OfflineSyncStatus> = null) {
          const { offlineState } = storeToRefs(useGlobalStore())
          if (!platformCordova || !offlineService || !offlineState.value.offlineMode) return
        
          const vocabServerStatus: Promise<boolean> = Promise.resolve(Boolean(syncStatus !== null && syncStatus.vocabulary === 'unsynced'))
          const vocabLocalStatus: Promise<boolean> = new Promise<boolean>((resolve, reject) => {
            if (!offlineState.value.offlineServices.vocabulary.enabled) resolve(false)
            if (!offlineService) {
              reject(new Error('offlineService not available!'))
            } else {
              return offlineService.hasLocalUnsyncedVocab()
            }
          })
        
          Promise.any([vocabServerStatus, vocabLocalStatus]).then((needToSync: boolean) => {
            if (!needToSync) return
            console.log('need to sync!!')
            if (!offlineService) throw Error('offlineService not available')
            offlineService.syncVocabulary().then(() => {
              $q.notify({
                timeout: TOAST_TIMEOUT,
                message: $i18n.t('vocabulary.syncing.success'),
                type: 'positive'
              })
            }).catch((err: unknown) => {
              console.log('sync error')
              console.log(err)
            })
          })
        } */
        function refreshApp() {
            // checkNetworkConnection()
            if (!authService || !httpService) {
                throw new Error('Services missing');
            }
            return new Promise((resolve) => {
                checkClientId().then(() => {
                    // refresh session
                    if (!appState.value.doNotSessionRefresh && globalStore.hasLocalOrInternetConnection && !globalStore.appState.isRefreshing) {
                        authService.refreshUserSession().catch(() => {
                            if (userInfo.value && !appState.value.userIsAuthed) {
                                appState.value.showSigninDialog = true;
                            }
                        }).finally(() => {
                            resolve(true);
                            globalStore.sessionRefreshed.next(true);
                        });
                    }
                    resolve(true);
                }).finally(() => resolve(true));
            });
            /*   if (!globalStore.appState.isRefreshing) {
                authService.refreshUserSession().then(() => {
                  // syncVocabIfNeeded(syncStatus)
                })
              } */
        }
        initApp();
        /* function checkNetworkConnection () {
          console.log('checkNetworkConnection')
          if (!authService || !httpService) {
            throw new Error('Services missing')
          }
          const connectionRestored = !appState.value.network && window.navigator.onLine
          appState.value.network = window.navigator.onLine
          if (offlineState.value.offlineMode) return // if offline mode, no need to issue network notifications
          if (connectionRestored && onlineNotif !== null) {
            onlineNotif = $q.notify({
              message: $i18n.t('network.restored'),
              icon: 'wifi',
              color: 'positive'
            })
          }
        } */
        function onOffline() {
            // checkNetworkConnection()
            appState.value.network = false;
            if (!networkNotif) {
                networkNotif = Notify/* default */.A.create({
                    timeout: 0,
                    message: $i18n.t('HttpService.notifications.errors.network'),
                    type: 'negative'
                });
            }
        }
        function onOnline() {
            appState.value.network = true;
            if (networkNotif) {
                networkNotif();
                networkNotif = null;
            }
            offlineService === null || offlineService === void 0 ? void 0 : offlineService.resumeQueueProcessing();
            if (!authService) {
                throw new Error('Service is missing');
            }
            /*   const connectionRestored = !appState.value.network && window.navigator.onLine
              checkNetworkConnection()
              if (offlineState.value.offlineMode && connectionRestored) {
                settingsService.pushLocalUserSettingsToServer().then(() => {
                  refreshApp()
                })
              } else {
                refreshApp()
              } */
        }
        document.addEventListener('offline', () => {
            if (!$q.platform.is.cordova)
                return;
            onOffline();
        });
        document.addEventListener('online', () => {
            if (!$q.platform.is.cordova)
                return;
            onOnline();
        });
        addEventListener('offline', () => {
            onOffline();
        });
        addEventListener('online', () => {
            onOnline();
        });
        return (_ctx, _cache) => {
            const _component_router_view = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("router-view");
            return ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_router_view));
        };
    }
}));

;// ./src/App.vue?vue&type=script&setup=true&lang=ts
 
;// ./src/App.vue



const __exports__ = Appvue_type_script_setup_true_lang_ts;

/* harmony default export */ const App = (__exports__);
// EXTERNAL MODULE: ./node_modules/quasar/wrappers/index.js
var wrappers = __webpack_require__(1573);
;// ./src/stores/index.ts


/*
 * If not building with SSR mode, you can
 * directly export the Store instantiation;
 *
 * The function below can be async too; either use
 * async/await or return a Promise which resolves
 * with the Store instance.
 */
/* harmony default export */ const stores = ((0,wrappers/* store */.M_)(( /* { ssrContext } */) => {
    const pinia = (0,dist_pinia/* createPinia */.Ey)();
    // You can add Pinia plugins here
    // pinia.use(SomePiniaPlugin)
    return pinia;
}));

// EXTERNAL MODULE: ./src/router/routes.ts + 12 modules
var router_routes = __webpack_require__(76510);
;// ./src/router/index.ts



// import Platform from 'quasar/src/plugins/platform/Platform.js';import Screen from 'quasar/src/plugins/screen/Screen.js';
// This is defined again in boot/init.ts
/*
 * If not building with SSR mode, you can
 * directly export the Router instantiation;
 *
 * The function below can be async too; either use
 * async/await or return a Promise which resolves
 * with the Router instance.
 */
/* harmony default export */ const src_router = ((0,wrappers/* route */.wE)(function () {
    const createHistory =  false
        ? 0
        : ( false ? 0 : vue_router/* createWebHashHistory */.Bt);
    const routes = router_routes/* clientRoutes */.wT;
    const Router = (0,vue_router/* createRouter */.aE)({
        scrollBehavior: () => ({ left: 0, top: 0 }),
        routes,
        // Leave this as is and make changes in quasar.conf.js instead!
        // quasar.conf.js -> build -> vueRouterMode
        // quasar.conf.js -> build -> publicPath
        history: createHistory( false ? 0 : "")
    });
    return Router;
}));

;// ./.quasar/app.js
/**
 * THIS FILE IS GENERATED AUTOMATICALLY.
 * DO NOT EDIT.
 *
 * You are probably looking on adding startup/initialization code.
 * Use "quasar new boot <name>" and add it there.
 * One boot file per concern. Then reference the file(s) in quasar.config.js > boot:
 * boot: ['file', ...] // do not add ".js" extension to it.
 *
 * Boot files are your "main.js"
 **/






/* harmony default export */ async function app(createAppFn, quasarUserOptions) {
  // Create the app instance.
  // Here we inject into it the Quasar UI, the router & possibly the store.
  const app = createAppFn(App);
  app.config.performance = true;
  app.use(vue_plugin/* default */.A, quasarUserOptions);
  const store = typeof stores === 'function' ? await stores({}) : stores;
  app.use(store);
  const router = (0,reactivity_esm_bundler/* markRaw */.IG)(typeof src_router === 'function' ? await src_router({
    store
  }) : src_router);

  // make router instance available in store

  store.use(({
    store
  }) => {
    store.router = router;
  });

  // Expose the app, the router and the store.
  // Note that we are not mounting the app here, since bootstrapping will be
  // different depending on whether we are in a browser or on the server.
  return {
    app,
    store,
    router
  };
}
;// ./.quasar/quasar-user-options.js
/**
 * THIS FILE IS GENERATED AUTOMATICALLY.
 * DO NOT EDIT.
 *
 * You are probably looking on adding startup/initialization code.
 * Use "quasar new boot <name>" and add it there.
 * One boot file per concern. Then reference the file(s) in quasar.config.js > boot:
 * boot: ['file', ...] // do not add ".js" extension to it.
 *
 * Boot files are your "main.js"
 **/


/* harmony default export */ const quasar_user_options = ({
  config: {
    "cordova": {
      "backButton": false
    }
  },
  plugins: {
    Notify: Notify/* default */.A
  }
});
;// ./.quasar/client-entry.js



/**
 * THIS FILE IS GENERATED AUTOMATICALLY.
 * DO NOT EDIT.
 *
 * You are probably looking on adding startup/initialization code.
 * Use "quasar new boot <name>" and add it there.
 * One boot file per concern. Then reference the file(s) in quasar.config.js > boot:
 * boot: ['file', ...] // do not add ".js" extension to it.
 *
 * Boot files are your "main.js"
 **/











// We load Quasar stylesheet file




const publicPath = ``;
async function start({
  app,
  router,
  store
}, bootFiles) {
  let hasRedirected = false;
  const getRedirectUrl = url => {
    try {
      return router.resolve(url).href;
    } catch (err) {}
    return Object(url) === url ? null : url;
  };
  const redirect = url => {
    hasRedirected = true;
    if (typeof url === 'string' && /^https?:\/\//.test(url)) {
      window.location.href = url;
      return;
    }
    const href = getRedirectUrl(url);

    // continue if we didn't fail to resolve the url
    if (href !== null) {
      window.location.href = href;
      window.location.reload();
    }
  };
  const urlPath = window.location.href.replace(window.location.origin, '');
  for (let i = 0; hasRedirected === false && i < bootFiles.length; i++) {
    try {
      await bootFiles[i]({
        app,
        router,
        store,
        ssrContext: null,
        redirect,
        urlPath,
        publicPath
      });
    } catch (err) {
      if (err && err.url) {
        redirect(err.url);
        return;
      }
      console.error('[Quasar] boot error:', err);
      return;
    }
  }
  if (hasRedirected === true) {
    return;
  }
  app.use(router);
  document.addEventListener('deviceready', () => {
    app.config.globalProperties.$q.cordova = window.cordova;
    app.mount('#q-app');
  }, false); // on deviceready
}
app(runtime_dom_esm_bundler/* createApp */.Ef, quasar_user_options).then(app => {
  // eventually remove this when Cordova/Capacitor/Electron support becomes old
  const [method, mapFn] = Promise.allSettled !== void 0 ? ['allSettled', bootFiles => bootFiles.map(result => {
    if (result.status === 'rejected') {
      console.error('[Quasar] boot error:', result.reason);
      return;
    }
    return result.value.default;
  })] : ['all', bootFiles => bootFiles.map(entry => entry.default)];
  return Promise[method]([Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 86857)), Promise.resolve(/* import() eager */).then(__webpack_require__.bind(__webpack_require__, 40956))]).then(bootFiles => {
    const boot = mapFn(bootFiles).filter(entry => typeof entry === 'function');
    start(app, boot);
  });
});

/***/ }),

/***/ 83128:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   $P: () => (/* binding */ DICTIONARY_DOWNLOAD_PACKET_SIZE),
/* harmony export */   K9: () => (/* binding */ PASSWORD_MAX_LENGTH),
/* harmony export */   Kt: () => (/* binding */ MAX_HISTORY_SAVED),
/* harmony export */   Mq: () => (/* binding */ VOCABULARY_MAX_EXAMPLES),
/* harmony export */   ZT: () => (/* binding */ DATABASE_SIZE_VOCABULARY_SUGGESTIONS),
/* harmony export */   _Z: () => (/* binding */ LIEBIAO_DO_QUIZ_DEFAULT),
/* harmony export */   gp: () => (/* binding */ TOAST_TIMEOUT),
/* harmony export */   jc: () => (/* binding */ VOCABULARY_MAX_ENGLISHES),
/* harmony export */   nv: () => (/* binding */ DATABASE_SIZE_DICTIONARY),
/* harmony export */   oz: () => (/* binding */ DICTIONARY_DOWNLOAD_CHUNK_SIZE),
/* harmony export */   rC: () => (/* binding */ VOCABULARY_MAX_VARIANTS),
/* harmony export */   uD: () => (/* binding */ FURIGANA_PLACEHOLDER),
/* harmony export */   w3: () => (/* binding */ TOOLTIP_DELAY),
/* harmony export */   wz: () => (/* binding */ PASSWORD_MIN_LENGTH)
/* harmony export */ });
/* unused harmony exports AUDIO_FILE_CHUNK_SIZE, USER_INPUT_SEP_CHAR, ID_LIST_SEP_CHAR */
const MAX_HISTORY_SAVED = 10;
const TOAST_TIMEOUT = 4000;
const AUDIO_FILE_CHUNK_SIZE = 30;
const VOCABULARY_MAX_VARIANTS = 6;
const VOCABULARY_MAX_ENGLISHES = 14;
const VOCABULARY_MAX_EXAMPLES = 20;
const USER_INPUT_SEP_CHAR = '⚔⚘♷';
const ID_LIST_SEP_CHAR = '>';
const FURIGANA_PLACEHOLDER = '??';
const LIEBIAO_DO_QUIZ_DEFAULT = true;
const TOOLTIP_DELAY = 700;
const PASSWORD_MIN_LENGTH = 6;
const PASSWORD_MAX_LENGTH = 24;
const DATABASE_SIZE_VOCABULARY_SUGGESTIONS = '~ 130 MB (0.13 GB)';
const DATABASE_SIZE_DICTIONARY = '~ 130 MB (0.1 GB)';
const DICTIONARY_DOWNLOAD_PACKET_SIZE = 2000;
const DICTIONARY_DOWNLOAD_CHUNK_SIZE = 200;


/***/ }),

/***/ 86857:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ boot_i18n),
  i18n: () => (/* binding */ i18n_i18n)
});

// EXTERNAL MODULE: ./node_modules/quasar/wrappers/index.js
var wrappers = __webpack_require__(1573);
// EXTERNAL MODULE: ./node_modules/vue-i18n/dist/vue-i18n.mjs + 3 modules
var vue_i18n = __webpack_require__(23537);
;// ./src/i18n/en-US/services/AudioService.ts
// This is just an example,
// so you can safely delete all default props below
/* harmony default export */ const AudioService = ({
    error: {
        no_interaction_yet: 'Please click somewhere on the page, then play the audio again.'
    }
});

;// ./src/i18n/en-US/services/AuthService.ts
// This is just an example,
// so you can safely delete all default props below
/* harmony default export */ const AuthService = ({
    notifications: {
        auth: {
            success: 'Welcome back!',
            errors: {
                unkonwn: 'Sorry, an unknown error occurred and we could not sign you in. Please try again.'
            }
        },
        session: {
            expired: 'Your session has expired. Please sign in again.'
        }
    }
});

;// ./src/i18n/en-US/components/auth/SigninComponent.ts
// This is just an example,
// so you can safely delete all default props below
/* harmony default export */ const SigninComponent = ({
    notifications: {
        signed_in: {
            failed: 'We can\'t find an account with this email address. Please try again or create a new account.'
        },
        password: {
            failed: 'Wrong password. Please try again or choose another sign in option.'
        },
        signin_link_sent: 'Sign-in Link sent',
        password_link_sent: 'Password reset Link sent',
        authlink: {
            signin: {
                failed: 'Signin failed. Please requeset another signin link and try again, or contact us.'
            },
            signup: {
                failed: 'Signup failed. Please requeset another signup link and try again, or contact us.'
            },
            reset_password: {
                failed: 'Failed to verify email. Please requeset another password reset link and try again, or contact us.'
            }
        }
    }
});

;// ./src/i18n/en-US/components/vocabulary/LiebiaoComponent.ts
/* harmony default export */ const LiebiaoComponent = ({
    notifications: {
        liebiao: {
            created: {
                success: 'List created',
                failed: 'Failed to create list'
            },
            edited: {
                success: 'List updated',
                failed: 'Failed to update list'
            },
            copied: {
                success: 'List name copied',
                failed: 'Failed to copy list name'
            },
            deleted: {
                success: {
                    singular: 'List deleted',
                    plural: 'Lists deleted'
                },
                failed: {
                    singular: 'Failed to delete list',
                    plural: 'Failed to delete lists'
                }
            }
        }
    },
    titles: {
        list: 'Lists',
        list_count: 'Lists ({0})',
        select_lists: 'Select lists',
        create_list: 'New list',
        copy_list: 'Copy list',
        edit_list: 'Edit list',
        delete_list: 'Delete list',
        empty_list: 'Empty list',
        view_list: 'List',
        convert_list: 'Convert list',
        transfer_list: 'Transfer list'
    },
    subtitles: {
        personal: 'Your personal vocabulary lists',
        premade: 'Premade vocabulary lists',
        shared: 'Shared user vocabulary lists'
    },
    tree: {
        no_nodes: 'You do not have any lists.'
    },
    labels: {
        acsending: 'Ascending',
        descending: 'Descending',
        created_at: 'Date created',
        list_name: 'List name',
        vocab_count: 'Vocabulary count',
        times_quizzed: 'Times quizzed'
    }
});

;// ./src/i18n/en-US/services/HttpService.ts
/* harmony default export */ const HttpService = ({
    notifications: {
        errors: {
            server: {
                unknown: 'We\'re sorry! An uknown error occurred on our servers. Admins have been notified.'
            },
            unknown: 'Uknown network error',
            aborted: 'Network time out',
            network: 'No network connection',
            unavailable: 'Network unavailable. Some features may be disabled.'
        },
        network_restored: 'Network connection restored.'
    }
});

;// ./src/i18n/en-US/services/OfflineService.ts
/* harmony default export */ const OfflineService = ({
    notifications: {
        syncing: {
            starting: 'Syncing vocabulary',
            success: 'Vocabulary synced',
            failed: 'Failed to sync vocabulary'
        },
        vocabulary_suggestions: {
            downloaded: 'Vocabulary suggestions download complete',
            error: 'Failed to download vocabulary suggestions'
        }
    }
});

;// ./src/i18n/en-US/Application.ts
/* harmony default export */ const Application = ({
    notifications: {
        screen_change: {
            to_large_screen: 'Please refresh the page to use this screen size.',
            to_small_screen: 'Please refresh the page to use this screen size.'
        }
    },
    actions: {
        refresh_page: 'Refresh'
    }
});

;// ./src/i18n/en-US/pages/vocabulary/VocabularyPage.ts
/* harmony default export */ const VocabularyPage = ({
    title: {
        app_mode: 'Vocabulary',
        normal_mode: 'Your Vocabulary'
    },
    notifications: {
        vocabulary: {
            created: {
                success: 'Vocabulary created',
                failed: 'Failed to create Vocabulary'
            },
            edited: {
                success: 'Vocabulary updated',
                failed: 'Failed to update Vocabulary'
            },
            deleted: {
                success: {
                    singular: 'Vocabulary deleted',
                    plural: 'Vocabulary deleted'
                },
                failed: {
                    singular: 'Failed to delete Vocabulary',
                    plural: 'Failed to delete Vocabulary'
                }
            }
        }
    }
});

;// ./src/i18n/en-US/Vocabulary.ts
/* harmony default export */ const Vocabulary = ({
    statuses: {
        unfamiliar: 'Unfamiliar',
        learning: 'Learning',
        reviewing: 'Reviewing',
        maintaining: 'Maintaining',
        mastered: 'Mastered'
    }
});

;// ./src/i18n/en-US/components/vocabulary/NewVocabularyComponent.ts
/* harmony default export */ const NewVocabularyComponent = ({
    titles: {
        edit_mode: 'Edit Vocabulary',
        new_mode: 'New Vocabulary'
    }
});

;// ./src/i18n/en-US/MainLayout.ts
/* harmony default export */ const MainLayout = ({
    toolbar: {
        search: {
            placeholder: {
                app_mode: 'Look something up...',
                normal_mode: 'Search dictionary, vocabulary, kanji...'
            }
        }
    }
});

;// ./src/i18n/en-US/pages/MainPage.ts
/* harmony default export */ const MainPage = ({
    toolbar: {
        title: 'Manakyun',
        icon_label: 'Main menu'
    }
});

;// ./src/i18n/en-US/pages/settings/AppearanceSettingsPage.ts
/* harmony default export */ const AppearanceSettingsPage = ({
    settings: {
        ruby_mode: {
            bottom: 'Bottom',
            top: 'Top',
            none: 'None'
        },
        tooltips: {
            reset: 'Reset to default value'
        }
    }
});

;// ./src/i18n/en-US/pages/settings/OfflineSettingsPage.ts
/* harmony default export */ const OfflineSettingsPage = ({
    settings: {
        offlineDataStatus: {
            none: 'Not downloaded',
            error: 'Error',
            downloaded: 'Downloaded',
            downloading: 'Downloading and installing...',
            pending: 'Pending...',
            deleting: 'Deleting data...',
            paused: 'Paused'
        }
    },
    notifications: {
        service: {
            status: {
                error: 'An unknown error occurred. Please try again later.'
            }
        }
    },
    actions: {
        restart_downloads: 'Retry',
        close: 'Close'
    }
});

;// ./src/i18n/en-US/index.ts














/* harmony default export */ const en_US = ({
    Audio: AudioService,
    Auth: AuthService,
    SigninComponent: SigninComponent,
    LiebiaoComponent: LiebiaoComponent,
    HttpService: HttpService,
    Application: Application,
    VocabularyPage: VocabularyPage,
    Vocabulary: Vocabulary,
    NewVocabularyComponent: NewVocabularyComponent,
    MainLayout: MainLayout,
    MainPage: MainPage,
    AppearanceSettingsPage: AppearanceSettingsPage,
    OfflineSettingsPage: OfflineSettingsPage,
    OfflineService: OfflineService
});

;// ./src/i18n/index.ts

/* harmony default export */ const i18n = ({
    'en-US': en_US
});

;// ./src/boot/i18n.ts



/* eslint-enable @typescript-eslint/no-empty-interface */
const i18n_i18n = (0,vue_i18n/* createI18n */.hU)({
    locale: 'en-US',
    legacy: false,
    messages: i18n
});
/* harmony default export */ const boot_i18n = ((0,wrappers/* boot */.zj)(({ app }) => {
    // Set i18n instance on app
    app.use(i18n_i18n);
}));



/***/ }),

/***/ 40956:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ init),
  httpService: () => (/* binding */ httpService)
});

// EXTERNAL MODULE: ./node_modules/quasar/wrappers/index.js
var wrappers = __webpack_require__(1573);
// EXTERNAL MODULE: ./node_modules/quasar/src/plugins/screen/Screen.js
var Screen = __webpack_require__(21103);
// EXTERNAL MODULE: ./node_modules/quasar/src/plugins/platform/Platform.js
var Platform = __webpack_require__(41597);
// EXTERNAL MODULE: ./src/services/keys.ts
var keys = __webpack_require__(19462);
// EXTERNAL MODULE: ./node_modules/axios/lib/axios.js + 48 modules
var axios = __webpack_require__(82303);
// EXTERNAL MODULE: ./node_modules/rxjs/dist/esm5/internal/observable/from.js + 9 modules
var from = __webpack_require__(40059);
// EXTERNAL MODULE: ./node_modules/rxjs/dist/esm5/internal/observable/defer.js
var defer = __webpack_require__(77677);
// EXTERNAL MODULE: ./node_modules/rxjs/dist/esm5/internal/operators/retry.js
var retry = __webpack_require__(41599);
// EXTERNAL MODULE: ./src/helpers/helpers.ts
var helpers = __webpack_require__(96436);
// EXTERNAL MODULE: ./node_modules/quasar/src/plugins/notify/Notify.js
var Notify = __webpack_require__(20989);
// EXTERNAL MODULE: ./src/boot/i18n.ts + 16 modules
var i18n = __webpack_require__(86857);
// EXTERNAL MODULE: ./src/applicationSettings.ts
var applicationSettings = __webpack_require__(83128);
// EXTERNAL MODULE: ./src/stores/global-store.ts
var global_store = __webpack_require__(42335);
// EXTERNAL MODULE: ./node_modules/pinia/dist/pinia.mjs + 1 modules
var pinia = __webpack_require__(15679);
;// ./src/services/http/HttpService.ts





// import CookieParser, { Cookie } from 'set-cookie-parser'
// import FormData2 from 'form-data'
// import { CapacitorHttp, HttpResponse, HttpOptions, HttpHeaders } from 'capacitor/@capacitor/core'
// import { HTTP, HTTPResponse } from 'cordova/@awesome-cordova-plugins/http'
// const cookieMaster = require('cordova/cordova-plugin-cartegraph-cookie-master/www/cookieMaster') // TODO this needs to be imported only on cordova



// import Echo from 'laravel-echo'
// import { PusherChannel } from 'laravel-echo/dist/channel'
// import { Nullable } from '@/types'
// import remove from 'lodash/remove'
class HttpService {
    // private laravelEcho: Nullable<Echo<'reverb'>> = null
    // private webSocketChannels: Array<string> = []
    constructor(storageService) {
        this.baseURL = "https://pwa.v2.manakyun.com";
        this.excludedStatusCodes = [419, 422, 401, 404, 403];
        this.storageService = storageService;
        this.globalStore = (0,global_store/* useGlobalStore */.o)();
        this.client = axios/* default */.A.create({
            baseURL: this.baseURL,
            withCredentials: true,
            timeout: 20000,
            withXSRFToken: true
        });
        this.client.interceptors.response.use((response) => {
            const globalStore = (0,global_store/* useGlobalStore */.o)();
            if (!globalStore)
                return response;
            const { appState } = (0,pinia/* storeToRefs */.bP)(globalStore);
            if (response.headers.server_time) {
                if (((Date.now() - (response.headers.server_time * 1000)) / 1000) > 1 * 60 * 60) {
                    appState.value.timediff_error = true;
                }
                else {
                    appState.value.timediff_error = false;
                }
            }
            return response;
        }, (error) => {
            return Promise.reject(error);
        });
        this.client.interceptors.request.use((config) => {
            const headers = this.buildRequestHeaders();
            if (headers.Authorization) {
                config.headers.Authorization = headers.Authorization;
            }
            /* if (Platform.is.nativeMobile || Platform.is.electron) {
              delete axios.defaults.headers.common.Origin
              delete axios.defaults.headers.common.Referer
              delete config.headers.Origin
              delete config.headers.Referer
            } */
            return config;
        }, function (error) {
            console.error(error);
            return Promise.reject(error);
        });
    }
    /*
    public isOnline (): boolean {
      return window.navig0ator.onLine
    }
    */
    /*
    loadStoredCookies (): Promise<Cookie[]> {
      return new Promise<Cookie[]>((resolve, reject) => {
        this.storageService.getValue(STORAGE_KEYS.COOKIES).then((result) => {
          const cookiesObj: {cookies: Cookie[]} = JSON.parse(result)
          if (!cookiesObj) {
            console.log('no stored cookies!')
            reject('no stored cookies!')
          }
          console.log('stored:')
          console.log(cookiesObj)
          this.cookies = cookiesObj.cookies
          resolve(this.cookies)
        }).catch((err) => {
          reject(err)
        })
      })
    }
  
    getCookies (): Promise<Cookie[]> {
      if (this.cookies) {
        return Promise.resolve(this.cookies)
      }
      return this.loadStoredCookies()
    }
  
    storeCookies (cookieString: string): Promise<void> {
      console.log('storeCookies')
      let parsedCookies: Cookie[] = []
      for (const singleCookieString of CookieParser.splitCookiesString(cookieString)) {
        const parsedCookie = CookieParser.parse(singleCookieString, {
          decodeValues: true
        })
        parsedCookies = parsedCookies.concat(parsedCookie)
      }
      console.log('parsedCookies:')
      console.log(parsedCookies)
      for (const parsedCookie of parsedCookies) {
        if (parsedCookie.name === 'XSRF-TOKEN') {
          this.xsrf_token = parsedCookie.value
        }
      }
      return this.storageService.storeValue(STORAGE_KEYS.COOKIES, JSON.stringify({ cookies: parsedCookies }))
    }
    */
    /*   getXSRFToken (): Promise<string> {
      return new Promise<string>((resolve) => {
        if (Platform.is.cordova) {
          cookieMaster.getCookieValue(`${this.baseURL}`, 'XSRF-TOKEN', (data: {cookieValue: string}) => {
            if (data.cookieValue) {
              resolve(decodeURIComponent(data.cookieValue))
            } else {
              // console.log('cookieMaster failed to get XSRF-TOKEN')
              resolve('')
            }
          },
          () => {
            // console.log('cookieMaster failed to get XSRF-TOKEN')
            // console.log(err)
            resolve('')
          })
        } else {
          resolve('')
        }
      })
    }
  
    setAPIToken (token: string): void {
      this.apiToken = token
      this.storageService.storeValue(STORAGE_KEYS.TOKEN, token)
    }
  
    getAPIToken (): string | null {
      if (!this.apiToken) {
        const apiToken = this.storageService.getValue(STORAGE_KEYS.TOKEN)
        if (apiToken) {
          this.apiToken = apiToken
        }
      }
      return this.apiToken
    }
  
    clearCookies (): void {
      if (Platform.is.cordova) {
        cookieMaster.clearCookies()
      }
    } */
    /*   getEchoWebSocket (): Echo<'reverb'> {
      console.log(`reverbkey: ${process.env.REVERB_KEY}`)
      if (!this.laravelEcho) {
        this.laravelEcho = new Echo({
          broadcaster: 'reverb',
          key: process.env.REVERB_KEY,
          wsHost: process.env.REVERB_HOST,
          wsPort: process.env.REVERB_PORT,
          wssPort: process.env.REVERB_PORT,
          forceTLS: false,
          enabledTransports: ['ws', 'wss']
        })
      }
      return this.laravelEcho
    }
  
    closeEchoWebSocket (): void {
      if (this.laravelEcho) this.laravelEcho.disconnect()
    }
  
    openChannel (channelName: string): PusherChannel {
      this.webSocketChannels.push(channelName)
      return this.getEchoWebSocket().channel(channelName)
    }
  
    closeChannel (channelName: string): void {
      this.getEchoWebSocket().leave(channelName)
      remove(this.webSocketChannels, (wsChannels) => {
        return channelName === wsChannels
      })
      if (this.webSocketChannels.length === 0) this.closeEchoWebSocket()
    } */
    buildRequestHeaders() {
        var _a;
        const { userInfo } = (0,pinia/* storeToRefs */.bP)(this.globalStore);
        const headersPayload = {};
        if (Platform/* default */.Ay.is.nativeMobile || Platform/* default */.Ay.is.electron) {
            if ((_a = userInfo.value) === null || _a === void 0 ? void 0 : _a.api_token) {
                headersPayload.Authorization = `Bearer ${userInfo.value.api_token}`;
            }
            /*       if (userInfo.value?.client_id) {
              headersPayload.Clientid = `${userInfo.value.client_id}`
            } */
            /*       if (xsrfToken && process.env.XSRF_TOKEN_NAME) {
              headersPayload.headers[process.env.XSRF_TOKEN_NAME] = xsrfToken
            } */
        }
        return headersPayload;
    }
    /**
     * Issuess an plain post request. Usually postWithRetry() is a safer choice
     * @type {D} The type of the payload
     * @type {R} The type of the response
     * @param {string} url - The post route
     * @param {D} data - The payload
     * @returns {Promise<AxiosResponse<R>>}
     */
    post(url, data) {
        // TODO save route, when response arrives check current route, if route has changed, then dont issue any notifications
        return new Promise((resolve, reject) => {
            const daData = data instanceof FormData ? data : data;
            this.client.post(url, daData).then((response) => {
                resolve(response);
            }).catch((err) => {
                console.error(err);
                this.handleHttpResponseError(err);
                reject(err);
            });
        });
    }
    /**
     * Issuess an unbuffered get request. Usually getWithRetry() is a safer choice
     * @type {R} The type of the response
     * @param {string} url - The post route
     * @returns {Promise<AxiosResponse<R>>}
     */
    get(url) {
        return new Promise((resolve, reject) => {
            this.client.get(url).then((response) => {
                resolve(response.data);
            }).catch((err) => {
                console.error('http get error');
                this.handleHttpResponseError(err);
                reject(err);
            });
        });
    }
    /**
     * Issuess a post request, but will retry if request fails
     * @type {D} The type of the payload
     * @type {R} The type of the response
     * @param {string} url - The post route
     * @param {D} data - The payload
     * @param {number[]} excludedStatusCodes - Status codes that will not trigger a retry
     * @returns {ObservPromiseable<AxiosResponse<R>>}
     */
    postWithRetry(url, data, excludedStatusCodes = this.excludedStatusCodes) {
        return new Promise((resolve, reject) => {
            const serverResponse = (0,from/* from */.H)((0,defer/* defer */.v)(() => this.post(url, data))).pipe((0,retry/* retry */.L)({ delay: (0,helpers/* genericRetryStrategy */.Pv)({ excludedStatusCodes }) })
            /*
            retry({
              delay: (error: AxiosError, retryCount: number) => {
                if (retryCount < 2 && error.response?.status === 419) {
                  return this.get<boolean>(API_GET_SANCTUM_TOKEN)
                } else {
                  return throwError(() => error)
                }
              }
            })
            */
            ).subscribe({
                next: (response) => {
                    resolve(response.data);
                    serverResponse.unsubscribe();
                },
                error: (error) => {
                    reject(error);
                    serverResponse.unsubscribe();
                }
            });
        });
    }
    /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
    handleHttpResponseError(error) {
        var _a;
        if (!error.response) {
            // axios timeouts, network disabled
            /* let errMsg = i18n.global.t('HttpService.notifications.errors.unknown')
            if (error.code === 'ECONNABORTED') errMsg = i18n.global.t('HttpService.notifications.errors.aborted')
            if (error.code === 'ERR_NETWORK') errMsg = i18n.global.t('HttpService.notifications.errors.network')
            this.notifyNetworkError(errMsg) */
        }
        else {
            if (((_a = error.response) === null || _a === void 0 ? void 0 : _a.status) === 500) {
                this.notifyNetworkError(i18n.i18n.global.t('HttpService.notifications.errors.server.unknown'));
            }
        }
    }
    /**
       * Issuess a post request, but will retry if request fails
       * @type {R} The type of the response
       * @param {string} url - The post route
       * @param {number[]} excludedStatusCodes - Status codes that will not trigger a retry
       * @returns {ObservPromiseable<AxiosResponse<R>>}
       */
    getWithRetry(url, excludedStatusCodes = this.excludedStatusCodes) {
        return new Promise((resolve, reject) => {
            const serverResponse = (0,from/* from */.H)((0,defer/* defer */.v)(() => this.get(url))).pipe((0,retry/* retry */.L)({ delay: (0,helpers/* genericRetryStrategy */.Pv)({ excludedStatusCodes }) })).subscribe({
                next: (responseData) => {
                    console.log(responseData);
                    resolve(responseData);
                    serverResponse.unsubscribe();
                },
                error: (error) => {
                    var _a;
                    if (!error.response) {
                        // axios timeouts, network disabled
                        this.notifyNetworkError( true ? `${error.toString()}` : 0);
                    }
                    else {
                        if (((_a = error.response) === null || _a === void 0 ? void 0 : _a.status) === 500) {
                            this.notifyNetworkError(i18n.i18n.global.t('HttpService.notifications.errors.server.unknown'));
                        }
                    }
                    reject(error);
                    serverResponse.unsubscribe();
                }
            });
        });
    }
    fetchBlob(url, excludedStatusCodes = this.excludedStatusCodes) {
        return new Promise((resolve, reject) => {
            const serverResponse = (0,from/* from */.H)((0,defer/* defer */.v)(() => fetch(url))).pipe((0,retry/* retry */.L)({ delay: (0,helpers/* genericRetryStrategy */.Pv)({ excludedStatusCodes }) })).subscribe({
                next: (responseData) => {
                    resolve(responseData.blob());
                    serverResponse.unsubscribe();
                },
                error: (error) => {
                    var _a;
                    if (!error.response) {
                        // axios timeouts, network disabled
                        this.notifyNetworkError( true ? `${error.toString()}` : 0);
                    }
                    else {
                        if (((_a = error.response) === null || _a === void 0 ? void 0 : _a.status) === 500) {
                            this.notifyNetworkError(i18n.i18n.global.t('HttpService.notifications.errors.server.unknown'));
                        }
                    }
                    reject(error);
                    serverResponse.unsubscribe();
                }
            });
        });
    }
    notifyNetworkError(msg) {
        // set a small delay so other services have time to update their notifications first, also Notify gets confused if you create multiple
        // notifications at the same time
        setTimeout(() => {
            Notify/* default */.A.create({
                timeout: applicationSettings/* TOAST_TIMEOUT */.gp,
                message: msg,
                type: 'negative'
            });
        }, 200);
    }
}

// EXTERNAL MODULE: ./src/router/routes.ts + 12 modules
var routes = __webpack_require__(76510);
// EXTERNAL MODULE: ./node_modules/ajv/dist/ajv.js
var ajv = __webpack_require__(84951);
var ajv_default = /*#__PURE__*/__webpack_require__.n(ajv);
// EXTERNAL MODULE: ./node_modules/ajv-formats/dist/index.js
var dist = __webpack_require__(26471);
var dist_default = /*#__PURE__*/__webpack_require__.n(dist);
// EXTERNAL MODULE: ./node_modules/lodash/merge.js
var merge = __webpack_require__(38273);
var merge_default = /*#__PURE__*/__webpack_require__.n(merge);
;// ./src/services/auth/AuthService.ts




// import { ValidationFailed } from '@/exceptions'

// import { defer, from, retry, Subscription } from 'rxjs'



/* const userInfoDataSchema: JSONSchemaType<UserSessionInfo> = {
  type: 'object',
  properties: {
    userInfo: {
      type: 'object',
      nullable: false,
      properties: {
        id: { type: 'integer', minimum: 1 },
        name: { type: 'string', nullable: false },
        email: { type: 'string', nullable: true },
        joined: { type: 'string', nullable: true },
        roles: {
          type: 'array',
          nullable: false,
          items: {
            type: 'string'
          }
        },
        subscription: { type: 'string', nullable: false }
      },
      required: ['id', 'roles', 'subscription']
    },
    userSettings: {
      type: 'object',
      nullable: true,
      properties: {
        darkMode: { type: 'integer', minimum: 0, maximum: 1, nullable: true },
        jpFontSize: { type: 'string', nullable: true },
        jpFontFamily: { type: 'string', nullable: true },
        rubyMode: { type: 'string', nullable: true },
        syncMode: { type: 'integer', nullable: true },
        lastSettingsUpdate: { type: 'string', nullable: true },
        newVocabAlwaysShowAll: { type: 'boolean', nullable: true }
      }
    },
    sync_status: {
      type: 'object',
      nullable: true,
      properties: {
        vocabulary: { type: 'string', nullable: true }
      }
    }
  },
  required: ['userInfo']
} */
const AuthService_ajv = new (ajv_default())();
dist_default()(AuthService_ajv);
// const userInfoDataAalidator = ajv.compile<UserSessionInfo>(userInfoDataSchema)
class AuthService {
    constructor(/* router: Router, */ httpService, storageService) {
        this.httpService = httpService;
        this.storageService = storageService;
        this.globalStore = (0,global_store/* useGlobalStore */.o)();
        // this.router = router
        // this.hasSanctumToken = Promise.resolve(false)
    }
    emailInquiry(email) {
        return new Promise((resolve, reject) => {
            this.httpService.postWithRetry(routes/* ROUTES */.bw.PUB_USERS_EMAIL_INQUIRY, { email }).then((verifyResponse) => {
                resolve(verifyResponse);
            }).catch(err => reject(err));
        });
    }
    refreshUserSession() {
        const { appState, userInfo } = (0,pinia/* storeToRefs */.bP)(this.globalStore);
        if (!this.globalStore.hasLocalOrInternetConnection)
            return Promise.resolve(null);
        if (this.globalStore.appState.isRefreshing)
            return Promise.resolve(null);
        this.globalStore.appState.isRefreshing = true;
        const refreshRequst = {};
        /*     if (userSettings.value.syncMode && userSettings.value.lastSettingsUpdate) {
          // refreshRequst.lastSettingsUpdate = userSettings.value.lastSettingsUpdate
        } */
        /* if (offlineState.value.offlineMode && offlineState.value.offlineServices.vocabulary.enabled && offlineState.value.offlineServices.vocabulary.last_synced) {
          refreshRequst.last_vocab_sync_date = offlineState.value.offlineServices.vocabulary.last_synced
        } */
        // confirm login status with server
        return new Promise((resolve, reject) => {
            this.httpService.postWithRetry(routes/* ROUTES */.bw.API_USER_SESSION_INFO, refreshRequst).then((sessionRefreshResponse) => {
                appState.value.userIsAuthed = true;
                if (userInfo.value)
                    merge_default()(userInfo.value, sessionRefreshResponse.userInfo);
                this.globalStore.appState.isRefreshing = false;
                resolve(sessionRefreshResponse);
            }).catch((error) => {
                var _a, _b;
                // if response is 401, or 419, then we are likely signed out.
                if ((((_a = error.response) === null || _a === void 0 ? void 0 : _a.status) === 401 || ((_b = error.response) === null || _b === void 0 ? void 0 : _b.status) === 419) && !this.globalStore.isFirstTimeUser) {
                    // this.globalStore.requestSigninDialog(true)
                    appState.value.userIsAuthed = false;
                }
                /*
                if ((error.response?.status === 401 || error.response?.status === 419) && !this.globalStore.isFirstTimeUser && !this.notSignedInNotice) {
                  if (this.router.currentRoute.value.name !== 'signin') {
                    this.notSignedInNotice = Notify.create({
                      type: 'warning',
                      timeout: 0,
                      message: i18n.global.t('auth.session.expired'),
                      actions: [
                        {
                          label: i18n.global.t('auth.signin.signInBtn'),
                          handler: () => {
                            this.router.push({ name: 'signin' })
                            this.closeSignInNotice()
                          }
                        }
                      ]
                    })
                  }
                }
                */
                this.globalStore.appState.isRefreshing = false;
                reject(error);
            });
        });
    }
    prepareAuthSession() {
        /* if (Platform.is.nativeMobile || Platform.is.electron) {
          return Promise.resolve(true)
        } */
        return this.fetchSanctumToken();
    }
    fetchSanctumToken() {
        return new Promise((resolve, reject) => {
            this.httpService.getWithRetry(routes/* ROUTES */.bw.WEB_GET_SANCTUM_COOKIE).then(() => {
                resolve(true);
            }).catch((error) => {
                reject(error);
            });
        });
    }
    /*
    public closeSignInNotice (): void {
      if (this.notSignedInNotice) this.notSignedInNotice()
      this.notSignedInNotice = null
    }
    */
    signinUser(userCred) {
        const { appState } = (0,pinia/* storeToRefs */.bP)(this.globalStore);
        /* if (platformCordova) {
          loginRoute = API_LOGIN_ROUTE_MOBILE
          const clientId = this.storageService.getValue(STORAGE_KEYS.CLEINT_ID)
          if (clientId === null) throw new Error('Device ID has not be created')
          userCred.client_id = parseInt(clientId)
        } */
        // const signinRoute = (Platform.is.nativeMobile || Platform.is.electron) ? ROUTES.PUB_BEARER_USERS_SIGNIN : ROUTES.WEB_USERS_SIGNIN
        const signinRoute = routes/* ROUTES */.bw.WEB_USERS_SIGNIN;
        return new Promise((resolve, reject) => {
            this.httpService.postWithRetry(signinRoute, userCred).then((userInfoReponse) => {
                /*         if (process.env.DEBUGGING) {
                  if (!userInfoDataAalidator(userSessionInfo)) {
                    throw new ValidationFailed(userInfoDataAalidator.errors)
                  }
                } */
                this.onSignedIn(userInfoReponse);
                resolve(true);
            }).catch((error) => {
                var _a;
                appState.value.userIsAuthed = false;
                if (((_a = error.response) === null || _a === void 0 ? void 0 : _a.status) !== 422) { // 422's will occur when users submits wrong password, its not a server error
                    Notify/* default */.A.create({
                        timeout: 0,
                        type: 'negative',
                        message: i18n.i18n.global.t('Auth.notifications.auth.errors.unkonwn'),
                        actions: [
                            { label: 'Dismiss', color: 'white', handler: () => { } }
                        ]
                    });
                }
                reject(error);
            });
        });
    }
    signupUser(newAccountRequest) {
        const { appState } = (0,pinia/* storeToRefs */.bP)(this.globalStore);
        const authRoute = (Platform/* default */.Ay.is.nativeMobile || Platform/* default */.Ay.is.electron) ? routes/* ROUTES */.bw.PUB_BEARER_USERS_SIGNUP : routes/* ROUTES */.bw.WEB_USERS_SIGNUP;
        return new Promise((resolve, reject) => {
            this.httpService.postWithRetry(authRoute, newAccountRequest).then((userInfoReponse) => {
                this.onSignedIn(userInfoReponse);
                resolve(true);
            }).catch((error) => {
                appState.value.userIsAuthed = false;
                Notify/* default */.A.create({
                    timeout: 0,
                    type: 'negative',
                    message: i18n.i18n.global.t('Auth.notifications.auth.errors.unkonwn'),
                    actions: [
                        { label: 'Dismiss', color: 'white', handler: () => { } }
                    ]
                });
                reject(error);
            });
        });
    }
    signoutUser() {
        // const authRoute = (Platform.is.nativeMobile || Platform.is.electron) ? ROUTES.API_BEARER_USER_SIGNOUT : ROUTES.API_USER_SIGNOUT
        const authRoute = routes/* ROUTES */.bw.API_USER_SIGNOUT;
        return new Promise((resolve, reject) => {
            this.httpService.postWithRetry(authRoute).then(() => {
                this.onSignedOut();
                resolve(true);
            }).catch((error) => {
                Notify/* default */.A.create({
                    timeout: 0,
                    type: 'negative',
                    message: i18n.i18n.global.t('Auth.notifications.auth.errors.unkonwn'),
                    actions: [
                        { label: 'Dismiss', color: 'white', handler: () => { } }
                    ]
                });
                reject(error);
            });
        });
    }
    authUserWithGoogle(authReq) {
        return new Promise((resolve, reject) => {
            this.httpService.postWithRetry(routes/* ROUTES */.bw.WEB_USERS_GOOGLE_AUTH, authReq).then((userInfoReponse) => {
                this.onSignedIn(userInfoReponse);
                resolve(true);
            }).catch((error) => {
                reject(error);
            });
        });
    }
    authUserWithGoogleOauth(authReq) {
        return new Promise((resolve, reject) => {
            this.httpService.postWithRetry(routes/* ROUTES */.bw.PUB_BEARER_USERS_GOOGLE_AUTH, authReq).then((userInfoReponse) => {
                this.onSignedIn(userInfoReponse);
                resolve(true);
            }).catch((error) => {
                reject(error);
            });
        });
    }
    onSignedOut() {
        const { appState, userInfo } = (0,pinia/* storeToRefs */.bP)(this.globalStore);
        console.log('signing user out. clearing api_token...');
        if (userInfo.value)
            userInfo.value.api_token = '';
        appState.value.userIsAuthed = false;
    }
    onSignedIn(userInfoResult) {
        const { userInfo, appState } = (0,pinia/* storeToRefs */.bP)(this.globalStore);
        console.log('onSignedIn:');
        console.log(userInfoResult);
        if (userInfo.value) {
            merge_default()(userInfo.value, userInfoResult);
        }
        else {
            console.log('userInfo == null');
            userInfo.value = {
                username: '',
                joined: '',
                roles: [],
                last_auth: 0,
                last_settings_update: 0,
                subscription_packages: [],
                api_token: ''
            };
            merge_default()(userInfo.value, userInfoResult);
        }
        appState.value.userIsAuthed = true;
        appState.value.showSigninDialog = false;
        /* if (showNotification) {
          Notify.create({
            type: 'info',
            message: i18n.global.t('Auth.notifications.auth.success')
          })
        } */
    }
    requestClientID(platformFingerprint) {
        return new Promise((resolve, reject) => {
            this.httpService.postWithRetry(routes/* ROUTES */.bw.PUB_USERS_REQUEST_CLIENT_ID, { platformFingerprint }).then((response) => {
                if (response.client_id) {
                    return resolve(response.client_id);
                }
                else {
                    reject('Failed to get clientId');
                }
            });
        });
    }
    requestAuthLink(authLinkRequest) {
        return new Promise((resolve, reject) => {
            this.httpService.postWithRetry(routes/* ROUTES */.bw.PUB_USERS_REQUEST_AUTH_LINK, authLinkRequest).then((response) => {
                if (false)
                    {}
                resolve(response);
            }).catch(err => reject(err));
        });
    }
    getAuthLinkStatus(authLinkStatusRequest) {
        return new Promise((resolve, reject) => {
            this.httpService.post(routes/* ROUTES */.bw.PUB_USERS_GET_AUTH_LINK_STATUS, authLinkStatusRequest).then((loginLinkStatus) => {
                resolve(loginLinkStatus.data);
            }).catch(err => reject(err));
        });
    }
    signinUserWithLink(signinLinkActivation) {
        const authRoute = (Platform/* default */.Ay.is.nativeMobile || Platform/* default */.Ay.is.electron) ? routes/* ROUTES */.bw.PUB_BEARER_USERS_SIGNIN_WITH_LINK : routes/* ROUTES */.bw.WEB_USERS_SIGNIN_WITH_LINK;
        return new Promise((resolve, reject) => {
            this.httpService.postWithRetry(authRoute, signinLinkActivation).then((userInfoReponse) => {
                this.onSignedIn(userInfoReponse);
                resolve(true);
            }).catch(err => reject(err));
        });
    }
    signupUserWithLink(registerLinkActivation) {
        const authRoute = (Platform/* default */.Ay.is.nativeMobile || Platform/* default */.Ay.is.electron) ? routes/* ROUTES */.bw.PUB_BEARER_USERS_SIGNUP_WITH_LINK : routes/* ROUTES */.bw.WEB_USERS_SIGNUP_WITH_LINK;
        return new Promise((resolve, reject) => {
            this.httpService.postWithRetry(authRoute, registerLinkActivation).then((userInfoReponse) => {
                this.onSignedIn(userInfoReponse);
                resolve(true);
            }).catch(err => reject(err));
        });
    }
    resetPassword(passwordResetRequest) {
        const authRoute = (Platform/* default */.Ay.is.nativeMobile || Platform/* default */.Ay.is.electron) ? routes/* ROUTES */.bw.PUB_BEARER_USERS_RESET_PASSWORD : routes/* ROUTES */.bw.WEB_USERS_RESET_PASSWORD;
        return new Promise((resolve, reject) => {
            this.httpService.post(authRoute, passwordResetRequest).then((userInfoReponse) => {
                this.onSignedIn(userInfoReponse.data);
                resolve(true);
            }).catch(err => reject(err));
        });
    }
}

// EXTERNAL MODULE: ./src/services/broadcaster/BroadcasterService.ts
var BroadcasterService = __webpack_require__(67924);
;// ./src/services/storage/StorageService.ts
// https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria#when_is_data_evicted
class StorageService {
    storeValue(storageKey, value) {
        try {
            window.localStorage.setItem(storageKey, value);
        }
        catch (error) {
            console.log(error);
        }
    }
    getValue(storageKey) {
        return window.localStorage.getItem(storageKey);
    }
    deleteValue(storageKey) {
        window.localStorage.removeItem(storageKey);
    }
}

// EXTERNAL MODULE: ./src-cordova/node_modules/@awesome-cordova-plugins/file/index.js + 9 modules
var file = __webpack_require__(17059);
;// ./src/services/filesys/FileService.ts

// https://github.com/apache/cordova-plugin-file
// import { ROUTES } from '@/router/routes'

class FileService {
    constructor() {
        this.testAudio = '';
    }
    helloThere() {
        if (Platform/* default */.Ay.is.cordova) {
            // File.dataDirectory = file:///data/user/0/org.cordova.quasar.app/files/
            console.log(file/* File */.Z.dataDirectory);
        }
        else {
            /*
            fetch(this.testAudio).then((response: Response) => {
              console.log(response)
            })
            */
        }
    }
    // /www/helloworld.json
    fileExists(filePathName) {
        return new Promise((resolve, reject) => {
            window.resolveLocalFileSystemURL(filePathName, (filething) => {
                filething.file((handle) => {
                    resolve(true);
                }, (err) => reject(err));
            }, (err) => reject(err));
        });
    }
    readFile(filePathName) {
        return new Promise((resolve, reject) => {
            window.resolveLocalFileSystemURL(filePathName, (fileEntryThing) => {
                fileEntryThing.file((fileHandle) => {
                    const reader = new FileReader(); // Create a file reader
                    reader.onloadend = function (e) {
                        if (reader.result)
                            resolve(reader.result.toString());
                        else
                            return reject('Reading failed');
                    };
                    reader.readAsText(fileHandle); // Read the file in as a text file
                }, (err) => reject(err));
            }, (err) => reject(err));
        });
    }
    deleteFile(filePathName) {
        return new Promise((resolve, reject) => {
            window.resolveLocalFileSystemURL(filePathName, (filething) => {
                filething.remove(() => {
                    resolve(true);
                }, (err) => reject(err));
            }, (err) => reject(err));
        });
    }
    listDir(path) {
        window.resolveLocalFileSystemURL(path, function (fileSystem) {
            if (fileSystem) {
                const reader = fileSystem.createReader();
                reader.readEntries(function (entries) {
                    console.log(entries);
                }, function (err) {
                    console.error(err);
                });
            }
        }, function (err) {
            console.error(err);
        });
    }
}

;// ./src/services/dictionary/DictionaryService.ts
// import Platform from 'quasar/src/plugins/platform/Platform.js';
class DictionaryService {
    constructor() {
        this.testAudio = '';
    }
}

// EXTERNAL MODULE: ./node_modules/lodash/pickBy.js
var pickBy = __webpack_require__(52797);
var pickBy_default = /*#__PURE__*/__webpack_require__.n(pickBy);
;// ./src/boot/init.ts
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};






// import { VocabularyService } from '@/services/vocabulary/VocabularyService'



// import { AudioService } from '@/services/audio/AudioService'


// import Echo from 'laravel-echo'
// import Pusher from 'pusher-js'
const appMode = Screen/* default */.A.xs;
window.mkBaseURL = "https://pwa.v2.manakyun.com";
window.mkCache = "MKCache";
// window.Pusher = Pusher
const storageService = new StorageService();
const httpService = new HttpService(storageService);
// Every service here will affect download time. Only include mission critical services. For other services, call asynchronously in App.vue
/* harmony default export */ const init = ((0,wrappers/* boot */.zj)(({ app }) => __awaiter(void 0, void 0, void 0, function* () {
    const broadcasterService = new BroadcasterService/* BroadcasterService */.y();
    // const settingsService = new SettingsService(httpService, storageService)
    const authService = new AuthService(httpService, storageService);
    // const vocabularyService = new VocabularyService(httpService)
    const fileService = new FileService();
    const dictionaryService = new DictionaryService();
    // const audioService = new AudioService()
    const globalStore = (0,global_store/* useGlobalStore */.o)();
    globalStore.setStorageService(storageService);
    // globalStore.setHttpService(httpService)
    app.provide(keys/* HTTP_SERVICE_KEY */.Bg, httpService);
    app.provide(keys/* AUTH_SERVICE_KEY */.zW, authService);
    app.provide(keys/* BROADCAST_SERVICE_KEY */.gb, broadcasterService);
    // app.provide(VOCABULARY_SERVICE_KEY, vocabularyService)
    app.provide(keys/* STORAGE_SERVICE_KEY */.Mm, storageService);
    app.provide(keys/* FILE_SERVICE_KEY */.Dm, fileService);
    // app.provide(AUDIO_SERVICE_KEY, audioService)
    app.provide(keys/* PLATFORM_APP_MODE */.GG, appMode);
    app.provide(keys/* DICTIONARY_SERVICE_KEY */.tk, dictionaryService);
    const platformVars = pickBy_default()(Platform/* default */.Ay.is, (value) => {
        return value !== false;
    });
    app.provide(keys/* PLATFORM_FINGERPRINT */.tO, JSON.stringify(platformVars));
    if (Platform/* default */.Ay.is.nativeMobile || Platform/* default */.Ay.is.electron || false) {
        const offlineServiceImport = yield Promise.all(/* import() */[__webpack_require__.e(121), __webpack_require__.e(996), __webpack_require__.e(929)]).then(__webpack_require__.bind(__webpack_require__, 4929));
        const offlineService = new offlineServiceImport.OfflineService(httpService, storageService);
        app.provide(keys/* OFFLINE_SERVICE_KEY */.au, offlineService);
    }
})));



/***/ }),

/***/ 65837:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BR: () => (/* binding */ CJKRANGES),
/* harmony export */   Md: () => (/* binding */ VOCABULARY_STATUSES),
/* harmony export */   T7: () => (/* binding */ VOCABULARY_SORT_COLUMN),
/* harmony export */   Tq: () => (/* binding */ TAG_SORT_COLUMN),
/* harmony export */   d5: () => (/* binding */ STORAGE_KEYS),
/* harmony export */   dH: () => (/* binding */ POSTAG_SORT_COLUMN),
/* harmony export */   e8: () => (/* binding */ LIEBIAO_SORT_COLUMN)
/* harmony export */ });
/* unused harmony export VOCABULARY_SEARCH_COLUMN */
var VOCABULARY_SORT_COLUMN;
(function (VOCABULARY_SORT_COLUMN) {
    VOCABULARY_SORT_COLUMN["DATE_CREATED"] = "created_at";
    VOCABULARY_SORT_COLUMN["JAPANESE"] = "japanese";
    VOCABULARY_SORT_COLUMN["TRANSLATION"] = "translation_searchable";
    VOCABULARY_SORT_COLUMN["TIMES_QUIZZED"] = "times_quizzed";
    VOCABULARY_SORT_COLUMN["LAST_QUIZZED"] = "last_quizzed";
})(VOCABULARY_SORT_COLUMN || (VOCABULARY_SORT_COLUMN = {}));
var LIEBIAO_SORT_COLUMN;
(function (LIEBIAO_SORT_COLUMN) {
    LIEBIAO_SORT_COLUMN["DATE_CREATED"] = "created_at";
    LIEBIAO_SORT_COLUMN["TITLE"] = "title";
    LIEBIAO_SORT_COLUMN["VOCABULARY_COUNT"] = "vocabulary_count";
    LIEBIAO_SORT_COLUMN["TIMES_QUIZZED"] = "times_quizzed";
    LIEBIAO_SORT_COLUMN["LAST_QUIZZD"] = "last_quizzed";
})(LIEBIAO_SORT_COLUMN || (LIEBIAO_SORT_COLUMN = {}));
var TAG_SORT_COLUMN;
(function (TAG_SORT_COLUMN) {
    TAG_SORT_COLUMN["DATE_CREATED"] = "created_at";
    TAG_SORT_COLUMN["TITLE"] = "title";
    TAG_SORT_COLUMN["VOCABULARY_COUNT"] = "vocabulary_count";
})(TAG_SORT_COLUMN || (TAG_SORT_COLUMN = {}));
var POSTAG_SORT_COLUMN;
(function (POSTAG_SORT_COLUMN) {
    POSTAG_SORT_COLUMN["TITLE"] = "title";
})(POSTAG_SORT_COLUMN || (POSTAG_SORT_COLUMN = {}));
var VOCABULARY_SEARCH_COLUMN;
(function (VOCABULARY_SEARCH_COLUMN) {
    VOCABULARY_SEARCH_COLUMN[VOCABULARY_SEARCH_COLUMN["JAPANESE"] = 1] = "JAPANESE";
    VOCABULARY_SEARCH_COLUMN[VOCABULARY_SEARCH_COLUMN["YOMIKATA"] = 2] = "YOMIKATA";
    VOCABULARY_SEARCH_COLUMN[VOCABULARY_SEARCH_COLUMN["TRANSLATION"] = 3] = "TRANSLATION";
    VOCABULARY_SEARCH_COLUMN[VOCABULARY_SEARCH_COLUMN["NOTE"] = 4] = "NOTE";
    VOCABULARY_SEARCH_COLUMN[VOCABULARY_SEARCH_COLUMN["HINT"] = 5] = "HINT";
})(VOCABULARY_SEARCH_COLUMN || (VOCABULARY_SEARCH_COLUMN = {}));
var STORAGE_KEYS;
(function (STORAGE_KEYS) {
    STORAGE_KEYS["USER_SETTINGS"] = "user_settings";
    STORAGE_KEYS["USER_INFO"] = "user_info";
    STORAGE_KEYS["TOKEN"] = "token";
    STORAGE_KEYS["CLIENT_ID"] = "client_id";
    STORAGE_KEYS["VOCAB_SYNC_STATE"] = "vocab_sync_state";
    STORAGE_KEYS["OFFLINE_STATE"] = "offline_state";
})(STORAGE_KEYS || (STORAGE_KEYS = {}));
// https://en.wikipedia.org/wiki/Plane_(Unicode)#Basic_Multilingual_Plane
var CJKRANGES;
(function (CJKRANGES) {
    CJKRANGES["KANJI_START"] = "\u4E00";
    CJKRANGES["KANJI_END"] = "\u9FAF";
    CJKRANGES["KANJI_EXTENDED_START"] = "\u3400";
    CJKRANGES["KANJI_EXTENDED_END"] = "\u4DBF";
    CJKRANGES["HIRAGANA_START"] = "\u3040";
    CJKRANGES["HIRAGANA_END"] = "\u309F";
    CJKRANGES["KATAKANA_START"] = "\u30A0";
    CJKRANGES["KATAKANA_END"] = "\u30FF";
    CJKRANGES["CJK_PUNCT_START"] = "\u3000";
    CJKRANGES["CJK_PUNCT_END"] = "\u303F";
})(CJKRANGES || (CJKRANGES = {}));
var VOCABULARY_STATUSES;
(function (VOCABULARY_STATUSES) {
    VOCABULARY_STATUSES["UNFAMILIAR"] = "unfamiliar";
    VOCABULARY_STATUSES["LEARNING"] = "learning";
    VOCABULARY_STATUSES["REVIEWING"] = "reviewing";
    VOCABULARY_STATUSES["MAINTAINING"] = "maintaining";
    VOCABULARY_STATUSES["MASTERED"] = "mastered";
})(VOCABULARY_STATUSES || (VOCABULARY_STATUSES = {}));


/***/ }),

/***/ 96436:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   B9: () => (/* binding */ isValidEmail),
/* harmony export */   GV: () => (/* binding */ tokensToRuby),
/* harmony export */   Id: () => (/* binding */ makeSearchableText),
/* harmony export */   JH: () => (/* binding */ copyObject),
/* harmony export */   JR: () => (/* binding */ minDelayIfNotLoaded),
/* harmony export */   O4: () => (/* binding */ rxref),
/* harmony export */   Pv: () => (/* binding */ genericRetryStrategy),
/* harmony export */   R9: () => (/* binding */ tokenizeJPWithoutReadings),
/* harmony export */   XS: () => (/* binding */ getLiebiaoTitlePath),
/* harmony export */   XW: () => (/* binding */ getCJKComposition),
/* harmony export */   ap: () => (/* binding */ gracefulLoad),
/* harmony export */   eM: () => (/* binding */ copyTextToClipboard),
/* harmony export */   rR: () => (/* binding */ generateRubyText),
/* harmony export */   tZ: () => (/* binding */ diffObj),
/* harmony export */   yv: () => (/* binding */ minDelayPiped)
/* harmony export */ });
/* unused harmony exports generateID, dethrottle, minDelay, charIsKanji, humanFileSize, generateId, getRandomInt, normalizeText, removeNonAlphaNum, convertToKanji, convertToFurigana, makeSearchableTextKanjiOnly, makeSearchableTextKanaOnly, convertTimestamp, replaceStringSeps, decodeJWTCredential */
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(7166);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(74243);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(19213);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(46953);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(58650);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(4611);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(2552);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(24891);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(28907);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(70501);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(93563);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(77677);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(63818);
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(38734);
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(61758);
/* harmony import */ var _enums__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(65837);
/* harmony import */ var _applicationSettings__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(83128);
/* harmony import */ var quasar_src_plugins_notify_Notify_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(20989);
/* harmony import */ var lodash_isObject__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(63658);
/* harmony import */ var lodash_isObject__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(lodash_isObject__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var lodash_isEmpty__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(1972);
/* harmony import */ var lodash_isEmpty__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(lodash_isEmpty__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var lodash_isEqual__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(97457);
/* harmony import */ var lodash_isEqual__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(lodash_isEqual__WEBPACK_IMPORTED_MODULE_4__);








const reKanji = new RegExp(`[${_enums__WEBPACK_IMPORTED_MODULE_0__/* .CJKRANGES */ .BR.KANJI_START}-${_enums__WEBPACK_IMPORTED_MODULE_0__/* .CJKRANGES */ .BR.KANJI_END}]|[${_enums__WEBPACK_IMPORTED_MODULE_0__/* .CJKRANGES */ .BR.KANJI_EXTENDED_START}-${_enums__WEBPACK_IMPORTED_MODULE_0__/* .CJKRANGES */ .BR.KANJI_EXTENDED_END}]`, '');
const reKana = new RegExp(`[${_enums__WEBPACK_IMPORTED_MODULE_0__/* .CJKRANGES */ .BR.HIRAGANA_START}-${_enums__WEBPACK_IMPORTED_MODULE_0__/* .CJKRANGES */ .BR.HIRAGANA_END}]|[${_enums__WEBPACK_IMPORTED_MODULE_0__/* .CJKRANGES */ .BR.KATAKANA_START}-${_enums__WEBPACK_IMPORTED_MODULE_0__/* .CJKRANGES */ .BR.KATAKANA_END}]`, '');
const kanjiStartCP = _enums__WEBPACK_IMPORTED_MODULE_0__/* .CJKRANGES */ .BR.KANJI_START.charCodeAt(0);
const kanjiEndCP = _enums__WEBPACK_IMPORTED_MODULE_0__/* .CJKRANGES */ .BR.KANJI_END.charCodeAt(0);
const kanjiextStartCP = _enums__WEBPACK_IMPORTED_MODULE_0__/* .CJKRANGES */ .BR.KANJI_EXTENDED_START.charCodeAt(0);
const kanjiextEndCP = _enums__WEBPACK_IMPORTED_MODULE_0__/* .CJKRANGES */ .BR.KANJI_EXTENDED_END.charCodeAt(0);
// https://dev.to/noprod/rx-composition-api-vue-js-rxjs-4h3h
// rxref allows us to use vue references as rxjs streams, great for managing unpredictable user input!
function rxref(value, options) {
    const $ref = (0,vue__WEBPACK_IMPORTED_MODULE_5__/* .ref */ .KR)(value);
    const subject = new rxjs__WEBPACK_IMPORTED_MODULE_6__/* .Subject */ .B();
    const applyWatcher = () => {
        return (0,vue__WEBPACK_IMPORTED_MODULE_7__/* .watch */ .wB)($ref, (val) => {
            subject.next(val);
        }, options);
    };
    let stopper = applyWatcher();
    // extend your ref to rx and bind context
    $ref.next = subject.next.bind(subject);
    $ref.pipe = subject.pipe.bind(subject);
    $ref.subscribe = subject.subscribe.bind(subject);
    $ref.unsubscribe = () => {
        subject.unsubscribe();
        stopper();
    };
    // update the underlying stream without triggering any subscribers or watchers
    $ref.silentUpdate = (val) => {
        stopper();
        $ref.value = val;
        stopper = applyWatcher();
    };
    // Don't forget to unsubscribe or you will get memory leaks
    // cant use onBeforeUnmount here because the rxref might be created asynchronously
    /* onBeforeUnmount(() => {
      subject.unsubscribe()
      stopper()
    }) */
    return $ref;
}
// if you only want to watch a property ie in the form () => somevar.someproperty
/* export function deeprxref<T> (value: () => T): RxRef<T> {
  const $ref = (_ref(value()) as unknown) as RxRef<T>
  const subject = new Subject<T>()

  const applyWatcher: () => WatchStopHandle = () => {
    return watch(value, (val) => {
      subject.next(val)
    }, { deep: true })
  }
  let stopper: WatchStopHandle = applyWatcher()

  // extend your ref to rx and bind context
  $ref.next = subject.next.bind(subject)
  $ref.pipe = subject.pipe.bind(subject)
  $ref.subscribe = subject.subscribe.bind(subject)
  $ref.silentUpdate = (val: T) => {
    stopper()
    $ref.value = val
    stopper = applyWatcher()
  }

  // Don't forget to unsubscribe or you will get memory leaks
  onBeforeUnmount(() => {
    subject.unsubscribe()
    stopper()
  })
  return $ref
} */
// https://www.learnrxjs.io/learn-rxjs/operators/error_handling/retrywhen
const genericRetryStrategy = ({ maxRetryAttempts = 3, waitTime = 5000, excludedStatusCodes = [] } = {}) => (error, retryCount) => {
    if (retryCount > maxRetryAttempts || excludedStatusCodes.find(e => { var _a; return e === ((_a = error === null || error === void 0 ? void 0 : error.response) === null || _a === void 0 ? void 0 : _a.status); })) {
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_8__/* .throwError */ .$)(() => error);
    }
    if (error.code !== 'ECONNABORTED' && !error.response) {
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_8__/* .throwError */ .$)(() => error); // if there is no response, and not from an abortion, then dont retry
    }
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_9__/* .timer */ .O)(waitTime);
};
function generateID() {
    return Math.floor(Math.random() * Date.now());
}
// TODO need to account for errors?
function dethrottle(source, timeToDebounce = 400) {
    const debounced = source.pipe(debounceTime(timeToDebounce), tap((val) => {
        console.log(`debounce: ${val}`);
    }));
    const throttled = source.pipe(throttle(() => debounced), tap((val) => {
        console.log(`throttle: ${val}`);
    }));
    let lastEmission = null;
    const merged = merge(debounced, throttled).pipe(tap((val) => {
        console.log(`merged: ${val}`);
    }), filter((currentEmission) => {
        if (isEmpty(lastEmission)) {
            lastEmission = currentEmission;
            return true;
        }
        if (!isEqual(lastEmission, currentEmission)) {
            lastEmission = currentEmission;
            return true;
        }
        return false;
    }));
    return merged;
}
function gracefulLoad(source, delayBeforeLoader = 200, minLoaderDuration = 800) {
    return new rxjs__WEBPACK_IMPORTED_MODULE_10__/* .Observable */ .c(subscriber => {
        // Set a timeout to emit true after x seconds
        let onTime = 0;
        const timeoutId = setTimeout(() => {
            subscriber.next({ emitted: null, loader: true }); // Emit true after timeout
            onTime = Date.now();
        }, delayBeforeLoader);
        if (source instanceof rxjs__WEBPACK_IMPORTED_MODULE_10__/* .Observable */ .c) {
            source = new Promise((resolve, reject) => {
                source.subscribe(({
                    next: (val) => resolve(val),
                    error: err => reject(err)
                }));
            });
        }
        source.then((emitted) => {
            if (onTime > 0) {
                setTimeout(() => {
                    subscriber.next({ emitted, loader: false }); // Emit false when the Promise resolves
                    subscriber.complete(); // Complete the observable
                }, Math.max(0, minLoaderDuration - (Date.now() - onTime)));
            }
            else {
                clearTimeout(timeoutId); // Clear the timeout
                subscriber.next({ emitted, loader: false }); // Emit false when the Promise resolves
                subscriber.complete(); // Complete the observable
            }
        }).catch(error => {
            clearTimeout(timeoutId); // Clear the timeout if there's an error
            subscriber.error(error); // Emit error
        });
        // Cleanup if the observable is unsubscribed
        return () => {
            clearTimeout(timeoutId);
        };
    });
}
/* export function gracefulLoad<T> (source: Promise<T> | Observable<T>, delayBeforeLoader = 400, minLoaderDuration = 300): Observable<boolean> {
  const startTime = Date.now()
  const sharedSource = from(source)
  const onTimer: Observable<boolean> = timer(delayBeforeLoader).pipe(map(() => true))
  const offTimer: Observable<boolean> = timer(delayBeforeLoader + minLoaderDuration).pipe(map(() => false))

  const showLoadingIndicator = merge(
    // ON in X seconds
    onTimer.pipe(takeUntil(sharedSource)),
    // OFF once we receive a result, yet at least Xs
    combineLatest([sharedSource, offTimer]).pipe(map(() => false))
    // maxTimer
  ).pipe(
    // startWith(false),
    // distinctUntilChanged(),
    take(3),
    catchError((error: unknown) => {
      const now = Date.now()
      let remainingTime = 0
      if (now > startTime + delayBeforeLoader) {
        remainingTime = Math.max(startTime + minLoaderDuration + delayBeforeLoader - now, 0)
      }
      return timer(remainingTime).pipe(
        switchMap(() => {
          return throwError(() => error)
        })
      )
    })
  )
  return defer(() => showLoadingIndicator)
} */
// min delay if promise/observable not resolved at time of subscription, otheriwse no delay
// when promise/observable resolves, ensure at least a delay of minLoaderDuration
// source must be a replay subject of length 1 that emits false initially, then emits true when data is loaded
function minDelayIfNotLoaded(source, minLoaderDuration = 300) {
    const showLoadingIndicator = source.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_11__/* .take */ .s)(1), (0,rxjs__WEBPACK_IMPORTED_MODULE_12__/* .switchMap */ .n)((val) => {
        if (val) {
            return (0,rxjs__WEBPACK_IMPORTED_MODULE_13__.of)(false, false);
        }
        else {
            const offTimer = (0,rxjs__WEBPACK_IMPORTED_MODULE_9__/* .timer */ .O)(minLoaderDuration).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_14__/* .map */ .T)(() => false));
            return (0,rxjs__WEBPACK_IMPORTED_MODULE_15__/* .concat */ .x)((0,rxjs__WEBPACK_IMPORTED_MODULE_13__.of)(true), (0,rxjs__WEBPACK_IMPORTED_MODULE_16__/* .combineLatest */ .z)([source.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_17__/* .filter */ .p)((value) => value)), offTimer]).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_14__/* .map */ .T)(() => false)));
        }
    }), (0,rxjs__WEBPACK_IMPORTED_MODULE_11__/* .take */ .s)(2));
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_18__/* .defer */ .v)(() => showLoadingIndicator);
}
function minDelayPiped(delayTime = 400) {
    console.log('mindelay piped!');
    return (source) => {
        const startTime = Date.now();
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_16__/* .combineLatest */ .z)([(0,rxjs__WEBPACK_IMPORTED_MODULE_9__/* .timer */ .O)(delayTime), source]).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_19__/* .catchError */ .W)((error) => {
            const now = Date.now();
            return (0,rxjs__WEBPACK_IMPORTED_MODULE_9__/* .timer */ .O)(Math.max(delayTime - (now - startTime), 0)).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_12__/* .switchMap */ .n)(() => {
                return (0,rxjs__WEBPACK_IMPORTED_MODULE_8__/* .throwError */ .$)(() => error);
            }));
        }), (0,rxjs__WEBPACK_IMPORTED_MODULE_14__/* .map */ .T)((val) => val[1]));
    };
}
function minDelay(source, delayTime = 400) {
    return new Promise((resolve, reject) => {
        const startTime = Date.now();
        const sub = combineLatest([timer(delayTime), of(source)]).pipe(take(1), catchError((error) => {
            const now = Date.now();
            return timer(Math.max(delayTime - (now - startTime), 0)).pipe(switchMap(() => {
                return throwError(() => error);
            }));
        })).subscribe({
            next: (value) => {
                resolve(value[1]);
                sub.unsubscribe();
            },
            error: (error) => {
                reject(error);
                sub.unsubscribe();
            }
        });
    });
}
function generateRubyText(input, kanjiOnly = false) {
    const caputringPattern = /\{([\p{L}]+?):([\p{L}]*?)\}/uig;
    let replacementPattern = '';
    if (kanjiOnly) {
        replacementPattern = '$1';
    }
    else {
        replacementPattern = '<ruby><rb>$1</rb><rt>$2</rt></ruby>';
    }
    return input.replace(caputringPattern, replacementPattern);
}
function tokensToRuby(input) {
    let rubyString = '';
    const tokenStream = input.tokens ? input.tokens : input;
    tokenStream.forEach(token => {
        if (token.furigana) {
            rubyString = rubyString.concat(`<ruby>${token.base}<rt>${token.furigana}</rt></ruby>`);
        }
        else {
            rubyString = rubyString.concat(token.base);
        }
    });
    return rubyString;
}
// TODO regexp might be slow. improve the speed of this function
function getCJKComposition(input) {
    const kanjiMatches = input.match(reKanji);
    const kanaMatches = input.match(reKana);
    if (kanjiMatches) {
        return kanaMatches ? 'mixed' : 'kanji';
    }
    else if (kanaMatches) {
        return 'kana';
    }
    else {
        return 'notCJK';
    }
}
function charIsKanji(char) {
    const charCode = char.charCodeAt(0);
    return (charCode >= kanjiStartCP && charCode <= kanjiEndCP) || (charCode >= kanjiextStartCP && charCode <= kanjiextEndCP);
}
function tokenizeJPWithoutReadings(jpInput) {
    const tokenAry = [];
    let currentChar = '';
    for (let i = 0; i < jpInput.length; i++) {
        currentChar = jpInput.charAt(i);
        if (i === 0) {
            const token = {
                base: currentChar
            };
            if (charIsKanji(currentChar)) {
                token.furigana = _applicationSettings__WEBPACK_IMPORTED_MODULE_20__/* .FURIGANA_PLACEHOLDER */ .uD;
            }
            tokenAry.push(token);
            continue;
        }
        if (charIsKanji(currentChar)) { // kanji
            if (Object.hasOwn(tokenAry[tokenAry.length - 1], 'furigana')) { // last char is kanji
                tokenAry[tokenAry.length - 1].base = tokenAry[tokenAry.length - 1].base.concat(currentChar);
            }
            else { // last char is not kanji
                tokenAry.push({
                    base: currentChar,
                    furigana: _applicationSettings__WEBPACK_IMPORTED_MODULE_20__/* .FURIGANA_PLACEHOLDER */ .uD
                });
            }
        }
        else { // not kanji
            if (Object.hasOwn(tokenAry[tokenAry.length - 1], 'furigana')) { // last char is kanji
                tokenAry.push({
                    base: currentChar
                });
            }
            else { // last char is not kanji
                tokenAry[tokenAry.length - 1].base = tokenAry[tokenAry.length - 1].base.concat(currentChar);
            }
        }
    }
    return tokenAry;
}
/**
 * Format bytes as human-readable text.
 * https://stackoverflow.com/questions/10420352/converting-file-size-in-bytes-to-human-readable-string
 *
 * @param bytes Number of bytes.
 * @param si True to use metric (SI) units, aka powers of 1000. False to use
 *           binary (IEC), aka powers of 1024.
 * @param dp Number of decimal places to display.
 *
 * @return Formatted string.
 */
function humanFileSize(bytes, si = true, dp = 1) {
    const thresh = si ? 1000 : 1024;
    if (Math.abs(bytes) < thresh) {
        return bytes + ' B';
    }
    const units = si
        ? ['kB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']
        : ['KiB', 'MiB', 'GiB', 'TiB', 'PiB', 'EiB', 'ZiB', 'YiB'];
    let u = -1;
    const r = Math.pow(10, dp);
    do {
        bytes /= thresh;
        ++u;
    } while (Math.round(Math.abs(bytes) * r) / r >= thresh && u < units.length - 1);
    return bytes.toFixed(dp) + ' ' + units[u];
}
/* export function hasCorrectSubTier (userInfo: Nullable<UserInfo>, rotueReq: RouteRequirement): Nullable<boolean> {
  if (userInfo === null) return null
  if (!rotueReq.subscription_required) return true
  if (rotueReq.subscription_required === 'tier_0') return true
  if (rotueReq.subscription_required === 'tier_1') {
    return userInfo.subscription === 'tier_1' || userInfo.subscription === 'tier_2'
  }
  if (rotueReq.subscription_required === 'tier_2') {
    return userInfo.subscription === 'tier_2'
  }
  return false
} */
function dec2hex(dec) {
    return dec.toString(16).padStart(2, '0');
}
// generateId :: Integer -> String
function generateId(len = 20) {
    const arr = new Uint8Array(len / 2);
    window.crypto.getRandomValues(arr);
    return Array.from(arr, dec2hex).join('');
}
function getRandomInt(min, max) {
    const minCeiled = Math.ceil(min);
    const maxFloored = Math.floor(max);
    return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled); // The maximum is exclusive and the minimum is inclusive
}
/* export function generateTentId (): number {
  return getRandomInt(0, 1000000)
} */
function normalizeText(text, caseFold = false) {
    text = text.trim();
    let normalizedText = text.normalize('NFKC');
    if (caseFold) {
        normalizedText = normalizedText.toLowerCase();
    }
    return normalizedText;
}
function removeNonAlphaNum(text) {
    return text.replace(/[^\w\d\s]/, '');
}
function convertToKanji(text) {
    return text.replace(/\{([\w\d]*):([\w\d]*)\}/, '$1');
}
function convertToFurigana(text) {
    return text.replace(/\{([\w\d]*):([\w\d]*)\}/, '$2');
}
function makeSearchableText(text) {
    return removeNonAlphaNum(normalizeText(text, true));
}
function makeSearchableTextKanjiOnly(text) {
    return convertToKanji(removeNonAlphaNum(normalizeText(text, true)));
}
function makeSearchableTextKanaOnly(text) {
    return convertToFurigana(removeNonAlphaNum(normalizeText(text, true)));
}
function copyObject(val) {
    return JSON.parse(JSON.stringify(val));
}
// if the timestamp came from PHP or MYSQL then it is in secods, but JS timestamps are in ms
function convertTimestamp(indexedTimestamp) {
    return indexedTimestamp * 1000;
}
function replaceStringSeps(rawString, replacementChar) {
    return rawString.replaceAll(USER_INPUT_SEP_CHAR, replacementChar);
}
function getLiebiaoTitlePath(liebiaoNode) {
    const titles = [];
    let currentNode = liebiaoNode;
    while (currentNode) {
        titles.push(currentNode.title);
        currentNode = currentNode.parent;
    }
    return titles.reverse();
}
function isValidEmail(email) {
    return String(email)
        .toLowerCase()
        .match(/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/) !== null;
}
function decodeJWTCredential(token) {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(function (c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    return JSON.parse(jsonPayload);
}
function copyTextToClipboard(text, successMessage = 'Text copied', errorMessage = 'Failed to copy text') {
    navigator.clipboard.writeText(text).then(() => {
        quasar_src_plugins_notify_Notify_js__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A.create({
            type: 'positive',
            message: successMessage
        });
    }).catch(err => {
        console.error(err);
        quasar_src_plugins_notify_Notify_js__WEBPACK_IMPORTED_MODULE_1__/* ["default"] */ .A.create({
            type: 'positive',
            message: errorMessage
        });
    });
}
function diffObj(targetObject, defaultObject) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const result = {};
    for (const property in targetObject) {
        if (lodash_isObject__WEBPACK_IMPORTED_MODULE_2___default()(targetObject[property]) && lodash_isObject__WEBPACK_IMPORTED_MODULE_2___default()(defaultObject[property])) {
            const diffedObj = diffObj(targetObject[property], defaultObject[property]);
            if (lodash_isObject__WEBPACK_IMPORTED_MODULE_2___default()(diffedObj) && !lodash_isEmpty__WEBPACK_IMPORTED_MODULE_3___default()(diffedObj)) {
                result[property] = {};
                Object.assign(result[property], diffedObj);
            }
        }
        else {
            if (targetObject[property] !== defaultObject[property]) {
                result[property] = targetObject[property];
            }
        }
    }
    return result;
}
/*
export function generateTentIdSafe (): Promise<number> {
  return new Promise<number>((resolve, reject) => {
    let daNum = 0
    of(daNum).pipe(mergeMap(val => {
      daNum = generateTentId()
      console.log(daNum)
      if (daNum < 6) {
        return throwError(() => 'Error!')
      }
      return of(daNum)
    }), retry()).subscribe({
      next: (val) => {
        console.log('complete')
        console.log(val)
        resolve(val)
      },
      error: (err) => {
        console.log(err)
        reject(err)
      }
    })
  })
}
  */
/*
  if (tableType === 'vocabulary') {
    // TODO test retry
    of(generateTentId()).pipe()

/*
export function getRouteRequirement (routeLoc: RouteLocationNormalizedLoaded): Nullable<RouteRequirement> {
  let daRouteReq: Nullable<RouteRequirement> = null
  const routeName = routeLoc.name
  let daRoute: Nullable<RouteLocationMatched | RouteRecordRaw> = null
  if (routeName) {
    routeLoc.matched.forEach((routeLocMatch: RouteLocationMatched) => {
      if (routeLocMatch.name) {
        daRoute = getMatchedRoute(routeName.toString(), routeLocMatch)
      }
    })
  }
  if (daRoute && (daRoute as RouteRecordRaw)) {
    console.log('found da route!')
    console.log(daRoute)
    const daRouteRecord: RouteRecordRaw = daRoute as RouteRecordRaw
    if (daRouteRecord.props) {
      if (daRouteRecord.props as Record<string, any>) {
        const props = daRouteRecord.props as Record<string, any>
        if (props.default.routeRequirement && props.default.routeRequirement as RouteRequirement) {
          daRouteReq = props.default.routeRequirement as RouteRequirement
        }
      }
    }
  }
  return daRouteReq
}

function getMatchedRoute (routeName: string, rootRoute: RouteLocationMatched | RouteRecordRaw): Nullable<RouteLocationMatched | RouteRecordRaw> {
  if (rootRoute.name === routeName) {
    return rootRoute
  } else {
    let childRouteMatch: Nullable<RouteLocationMatched | RouteRecordRaw> = null
    if (rootRoute.children) {
      rootRoute.children.forEach((childRoute: RouteRecordRaw) => {
        childRouteMatch = getMatchedRoute(routeName, childRoute)
        if (childRouteMatch !== null) return childRouteMatch
      })
    }
  }
  return null
}
*/


/***/ }),

/***/ 76510:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  bw: () => (/* binding */ ROUTES),
  V2: () => (/* binding */ ROUTE_NAMES),
  wT: () => (/* binding */ clientRoutes)
});

// EXTERNAL MODULE: ./node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
var runtime_core_esm_bundler = __webpack_require__(61758);
// EXTERNAL MODULE: ./node_modules/@vue/shared/dist/shared.esm-bundler.js
var shared_esm_bundler = __webpack_require__(58790);
// EXTERNAL MODULE: ./node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
var reactivity_esm_bundler = __webpack_require__(38734);
// EXTERNAL MODULE: ./node_modules/@vue/runtime-dom/dist/runtime-dom.esm-bundler.js
var runtime_dom_esm_bundler = __webpack_require__(29104);
// EXTERNAL MODULE: ./src/stores/global-store.ts
var global_store = __webpack_require__(42335);
// EXTERNAL MODULE: ./node_modules/vue-i18n/dist/vue-i18n.mjs + 3 modules
var vue_i18n = __webpack_require__(23537);
// EXTERNAL MODULE: ./node_modules/pinia/dist/pinia.mjs + 1 modules
var pinia = __webpack_require__(15679);
// EXTERNAL MODULE: ./src/components/loaders/GenericCardSkel.vue + 2 modules
var GenericCardSkel = __webpack_require__(9887);
// EXTERNAL MODULE: ./node_modules/vue-router/dist/vue-router.mjs
var vue_router = __webpack_require__(60455);
// EXTERNAL MODULE: ./src/helpers/helpers.ts
var helpers = __webpack_require__(96436);
;// ./node_modules/@quasar/app-webpack/lib/webpack/loader.js.transform-quasar-imports.js!./node_modules/ts-loader/index.js??clonedRuleSet-3.use[0]!./node_modules/@quasar/app-webpack/lib/webpack/loader.vue.auto-import-quasar.js??ruleSet[0].use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[1]!./src/dialogs/SigninDialog.vue?vue&type=script&setup=true&lang=ts





/* harmony default export */ const SigninDialogvue_type_script_setup_true_lang_ts = (/*@__PURE__*/(0,runtime_core_esm_bundler/* defineComponent */.pM)({
    __name: 'SigninDialog',
    setup(__props) {
        const router = (0,vue_router/* useRouter */.rd)();
        const globalStore = (0,global_store/* useGlobalStore */.o)();
        const { appState } = (0,pinia/* storeToRefs */.bP)(globalStore);
        function signIn() {
            // globalStore.requestSigninDialog(false)
            appState.value.showSigninDialog = false;
            appState.value.signinDialogDismissed = true;
            router.push({ name: 'signin' });
        }
        function closeSigninDialog() {
            appState.value.showSigninDialog = false;
            appState.value.signinDialogDismissed = true;
        }
        return (_ctx, _cache) => {
            const _component_q_card_section = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-card-section");
            const _component_q_btn = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-btn");
            const _component_q_card_actions = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-card-actions");
            const _component_q_card = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-card");
            return ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_card, {
                bordered: "",
                class: "signin-dialog-card"
            }, {
                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_card_section, null, {
                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => _cache[0] || (_cache[0] = [
                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", { class: "text-h5" }, "Welcome back!", -1)
                        ])),
                        _: 1
                    }),
                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_card_section, { class: "" }, {
                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => _cache[1] || (_cache[1] = [
                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-body1 q-my-none" }, "It seems like you have been gone for a long time. In order to keep your account safe and secure, we had to sign your current device out of Manakyun. To continue using your account, you need to sign back into Manakyun. ", -1)
                        ])),
                        _: 1
                    }),
                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_card_actions, { class: "row justify-around items-center q-my-sm" }, {
                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                            (!(0,reactivity_esm_bundler/* unref */.R1)(appState).routeRequirement.auth_required)
                                ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_btn, {
                                    key: 0,
                                    label: "Don't sign in",
                                    color: "red",
                                    onClick: closeSigninDialog
                                }))
                                : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                label: "Sign In",
                                color: "primary",
                                onClick: signIn
                            })
                        ]),
                        _: 1
                    })
                ]),
                _: 1
            }));
        };
    }
}));

;// ./src/dialogs/SigninDialog.vue?vue&type=script&setup=true&lang=ts
 
// EXTERNAL MODULE: ./node_modules/quasar/src/components/card/QCard.js
var QCard = __webpack_require__(23316);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/card/QCardSection.js
var QCardSection = __webpack_require__(44189);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/card/QCardActions.js
var QCardActions = __webpack_require__(62669);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/btn/QBtn.js
var QBtn = __webpack_require__(56384);
// EXTERNAL MODULE: ./node_modules/@quasar/app-webpack/lib/webpack/runtime.auto-import.js
var runtime_auto_import = __webpack_require__(98582);
var runtime_auto_import_default = /*#__PURE__*/__webpack_require__.n(runtime_auto_import);
;// ./src/dialogs/SigninDialog.vue



;

const __exports__ = SigninDialogvue_type_script_setup_true_lang_ts;

/* harmony default export */ const SigninDialog = (__exports__);
;




runtime_auto_import_default()(SigninDialogvue_type_script_setup_true_lang_ts, 'components', {QCard: QCard/* default */.A,QCardSection: QCardSection/* default */.A,QCardActions: QCardActions/* default */.A,QBtn: QBtn/* default */.A});

// EXTERNAL MODULE: ./node_modules/quasar/src/composables/use-quasar/use-quasar.js
var use_quasar = __webpack_require__(14907);
// EXTERNAL MODULE: ./node_modules/overlayscrollbars/styles/overlayscrollbars.css
var overlayscrollbars = __webpack_require__(50327);
// EXTERNAL MODULE: ./node_modules/overlayscrollbars-vue/overlayscrollbars-vue.mjs + 1 modules
var overlayscrollbars_vue = __webpack_require__(87742);
;// ./node_modules/@quasar/app-webpack/lib/webpack/loader.js.transform-quasar-imports.js!./node_modules/ts-loader/index.js??clonedRuleSet-3.use[0]!./node_modules/@quasar/app-webpack/lib/webpack/loader.vue.auto-import-quasar.js??ruleSet[0].use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[1]!./src/components/search/SearchComponent.vue?vue&type=script&setup=true&lang=ts


const _hoisted_1 = { class: "grid-container" };
const _hoisted_2 = { class: "grid-item" };
const _hoisted_3 = { class: "grid-item" };
const _hoisted_4 = { class: "grid-item" };
const _hoisted_5 = { class: "grid-item" };
const _hoisted_6 = { class: "grid-item" };
const _hoisted_7 = { class: "grid-item" };
const _hoisted_8 = { class: "grid-item" };
const _hoisted_9 = { class: "grid-item" };
const _hoisted_10 = { class: "grid-item" };
const _hoisted_11 = { class: "grid-item" };
const _hoisted_12 = { class: "grid-item" };
const _hoisted_13 = { class: "grid-item" };
const _hoisted_14 = { class: "grid-item" };
const _hoisted_15 = { class: "grid-item" };
const _hoisted_16 = { class: "grid-item" };
const _hoisted_17 = { class: "grid-item" };
const _hoisted_18 = { class: "grid-item" };
const _hoisted_19 = { class: "grid-item" };
const _hoisted_20 = { class: "grid-item" };
const _hoisted_21 = { class: "grid-item" };
const _hoisted_22 = { class: "row justify-center items-center" };

// import { useI18n } from 'vue-i18n'

// import useQuasar from 'quasar/src/composables/use-quasar/use-quasar.js';
/* const $q = useQuasar()
const $i18n = useI18n() */
/* harmony default export */ const SearchComponentvue_type_script_setup_true_lang_ts = (/*@__PURE__*/(0,runtime_core_esm_bundler/* defineComponent */.pM)({
    __name: 'SearchComponent',
    setup(__props) {
        const globalStore = (0,global_store/* useGlobalStore */.o)();
        const { appState } = (0,pinia/* storeToRefs */.bP)(globalStore);
        /* type EmitTypes = {
          (event: 'onCloseSearch'): void,
        }
        const emit = defineEmits<EmitTypes>() */
        function closeSearch() {
            appState.value.searchMode = false;
        }
        return (_ctx, _cache) => {
            const _component_q_btn = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-btn");
            const _component_q_card = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-card");
            return ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_card, {
                square: "",
                id: "search-card-comp"
            }, {
                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                    _cache[0] || (_cache[0] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "q-my-sm q-ml-sm" }, "Search Kanji by radicals:", -1)),
                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_1, [
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_2, [
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                label: "手",
                                flat: "",
                                square: "",
                                size: "1em"
                            })
                        ]),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_3, [
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                label: "扌",
                                flat: "",
                                square: "",
                                size: "1em"
                            })
                        ]),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_4, [
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                label: "肉",
                                flat: "",
                                square: "",
                                size: "1em"
                            })
                        ]),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_5, [
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                label: "灬",
                                flat: "",
                                square: "",
                                size: "1em"
                            })
                        ]),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_6, [
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                label: "火",
                                flat: "",
                                square: "",
                                size: "1em"
                            })
                        ]),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_7, [
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                label: "心",
                                flat: "",
                                square: "",
                                size: "1em"
                            })
                        ]),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_8, [
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                label: "忄",
                                flat: "",
                                square: "",
                                size: "1em"
                            })
                        ]),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_9, [
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                label: "⺗",
                                flat: "",
                                square: "",
                                size: "1em"
                            })
                        ]),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_10, [
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                label: "⻌",
                                flat: "",
                                square: "",
                                size: "1em"
                            })
                        ]),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_11, [
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                label: "艹",
                                flat: "",
                                square: "",
                                size: "1em"
                            })
                        ]),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_12, [
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                label: "宀",
                                flat: "",
                                square: "",
                                size: "1em"
                            })
                        ]),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_13, [
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                label: "貝",
                                flat: "",
                                square: "",
                                size: "1em"
                            })
                        ]),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_14, [
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                label: "彳",
                                flat: "",
                                square: "",
                                size: "1em"
                            })
                        ]),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_15, [
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                label: "女",
                                flat: "",
                                square: "",
                                size: "1em"
                            })
                        ]),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_16, [
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                label: "車",
                                flat: "",
                                square: "",
                                size: "1em"
                            })
                        ]),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_17, [
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                label: "目",
                                flat: "",
                                square: "",
                                size: "1em"
                            })
                        ]),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_18, [
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                label: "金",
                                flat: "",
                                square: "",
                                size: "1em"
                            })
                        ]),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_19, [
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                label: "雨",
                                flat: "",
                                square: "",
                                size: "1em"
                            })
                        ]),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_20, [
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                label: "犬",
                                flat: "",
                                square: "",
                                size: "1em"
                            })
                        ]),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_21, [
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                label: "王",
                                flat: "",
                                square: "",
                                size: "1em"
                            })
                        ])
                    ]),
                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_22, [
                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                            class: "q-my-sm text-red",
                            flat: "",
                            square: "",
                            dense: "",
                            label: "Close",
                            onClick: closeSearch
                        })
                    ])
                ]),
                _: 1
            }));
        };
    }
}));

;// ./src/components/search/SearchComponent.vue?vue&type=script&setup=true&lang=ts
 
// EXTERNAL MODULE: ./node_modules/vue-loader/dist/exportHelper.js
var exportHelper = __webpack_require__(12807);
;// ./src/components/search/SearchComponent.vue



;


const SearchComponent_exports_ = /*#__PURE__*/(0,exportHelper/* default */.A)(SearchComponentvue_type_script_setup_true_lang_ts, [['__scopeId',"data-v-7397c9e2"]])

/* harmony default export */ const SearchComponent = (SearchComponent_exports_);
;


runtime_auto_import_default()(SearchComponentvue_type_script_setup_true_lang_ts, 'components', {QCard: QCard/* default */.A,QBtn: QBtn/* default */.A});

;// ./node_modules/@quasar/app-webpack/lib/webpack/loader.js.transform-quasar-imports.js!./node_modules/ts-loader/index.js??clonedRuleSet-3.use[0]!./node_modules/@quasar/app-webpack/lib/webpack/loader.vue.auto-import-quasar.js??ruleSet[0].use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[1]!./src/components/errors/TimediffError.vue?vue&type=script&setup=true&lang=ts


const TimediffErrorvue_type_script_setup_true_lang_ts_hoisted_1 = { class: "row items-center justify-start" };
const TimediffErrorvue_type_script_setup_true_lang_ts_hoisted_2 = {
    key: 0,
    class: "row justify-center items-center q-mt-lg q-mb-sm"
};
/* harmony default export */ const TimediffErrorvue_type_script_setup_true_lang_ts = (/*@__PURE__*/(0,runtime_core_esm_bundler/* defineComponent */.pM)({
    __name: 'TimediffError',
    props: {
        menuMode: { type: Boolean, default: false }
    },
    emits: ["onCloseButton"],
    setup(__props, { emit: __emit }) {
        const props = __props;
        const emit = __emit;
        return (_ctx, _cache) => {
            const _component_q_icon = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-icon");
            const _component_q_btn = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-btn");
            const _component_q_card = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-card");
            return ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_card, {
                class: (0,shared_esm_bundler/* normalizeClass */.C4)(["q-py-sm q-px-md", { 'container-menu': props.menuMode, 'container-dialog': !props.menuMode }]),
                square: "",
                flat: "",
                bordered: !props.menuMode
            }, {
                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", TimediffErrorvue_type_script_setup_true_lang_ts_hoisted_1, [
                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, {
                            class: "q-mr-sm",
                            flat: "",
                            roud: "",
                            color: "red",
                            name: "warning",
                            size: "2em"
                        }),
                        _cache[1] || (_cache[1] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "q-my-none text-h5" }, "Errors", -1))
                    ]),
                    _cache[2] || (_cache[2] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", { class: "q-mt-lg" }, [
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "q-my-xs text-weight-bold error-message-title" }, "Abnormal date/time"),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "q-my-sm" }, "Your device's time does not match our server's time. This may cause problems when syncing your Manakyun data, such as vocabulary. Are the date and time settings on your device configured correctly?"),
                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "q-my-sm" }, [
                            (0,runtime_core_esm_bundler/* createTextVNode */.eW)("For more information, view this "),
                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("a", { href: "#" }, "help page"),
                            (0,runtime_core_esm_bundler/* createTextVNode */.eW)(", or you can "),
                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("a", { href: "#" }, "contact us"),
                            (0,runtime_core_esm_bundler/* createTextVNode */.eW)(".")
                        ])
                    ], -1)),
                    (!props.menuMode)
                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", TimediffErrorvue_type_script_setup_true_lang_ts_hoisted_2, [
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                color: "red",
                                label: "Close",
                                dense: "",
                                onClick: _cache[0] || (_cache[0] = ($event) => (emit('onCloseButton')))
                            })
                        ]))
                        : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                ]),
                _: 1
            }, 8, ["class", "bordered"]));
        };
    }
}));

;// ./src/components/errors/TimediffError.vue?vue&type=script&setup=true&lang=ts
 
// EXTERNAL MODULE: ./node_modules/quasar/src/components/icon/QIcon.js
var QIcon = __webpack_require__(50492);
;// ./src/components/errors/TimediffError.vue



;


const TimediffError_exports_ = /*#__PURE__*/(0,exportHelper/* default */.A)(TimediffErrorvue_type_script_setup_true_lang_ts, [['__scopeId',"data-v-1e5e479a"]])

/* harmony default export */ const TimediffError = (TimediffError_exports_);
;



runtime_auto_import_default()(TimediffErrorvue_type_script_setup_true_lang_ts, 'components', {QCard: QCard/* default */.A,QIcon: QIcon/* default */.A,QBtn: QBtn/* default */.A});

;// ./node_modules/@quasar/app-webpack/lib/webpack/loader.js.transform-quasar-imports.js!./node_modules/ts-loader/index.js??clonedRuleSet-3.use[0]!./node_modules/@quasar/app-webpack/lib/webpack/loader.vue.auto-import-quasar.js??ruleSet[0].use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[1]!./src/pages/MainPage.vue?vue&type=script&setup=true&lang=ts







// import { PLATFORM_APP_MODE } from '@/services/keys'









/*
const props = withDefaults(defineProps<SettingsProps>(), {
  route_data: {}
})
*/
// const props = defineProps<SettingsProps>()
/* harmony default export */ const MainPagevue_type_script_setup_true_lang_ts = (/*@__PURE__*/(0,runtime_core_esm_bundler/* defineComponent */.pM)({
    __name: 'MainPage',
    setup(__props) {
        const $q = (0,use_quasar/* default */.A)();
        const $i18n = (0,vue_i18n/* useI18n */.s9)();
        const globalStore = (0,global_store/* useGlobalStore */.o)();
        const { appState } = (0,pinia/* storeToRefs */.bP)(globalStore);
        const scrollBar = (0,reactivity_esm_bundler/* ref */.KR)();
        const route = (0,vue_router/* useRoute */.lq)();
        const page = (0,reactivity_esm_bundler/* ref */.KR)(ROUTE_NAMES.HOME);
        const showErrorDialog = (0,reactivity_esm_bundler/* ref */.KR)(false);
        // const appMode = inject<boolean>(PLATFORM_APP_MODE)
        const pageToolbarConfig = {
            title: $i18n.t('MainPage.toolbar.title'),
            icon: 'menu',
            mode: 'menu',
            iconLabel: $i18n.t('MainPage.toolbar.icon_label'),
            btnCallback: globalStore.toggleLeftDrawer
        };
        const showSigninDialog = (0,runtime_core_esm_bundler/* computed */.EW)(() => {
            return appState.value.showSigninDialog && !appState.value.signinDialogDismissed && route.name !== ROUTE_NAMES.SIGN_IN && route.name !== ROUTE_NAMES.SIGN_OUT;
        });
        const scrollbarOptions = (0,reactivity_esm_bundler/* ref */.KR)({
            scrollbars: { theme: $q.dark.isActive ? 'os-theme-light' : 'os-theme-dark' }
        });
        globalStore.setToolbarConfig(pageToolbarConfig);
        (0,runtime_core_esm_bundler/* onMounted */.sV)(() => {
            if (scrollBar.value)
                appState.value.scrollBar = scrollBar.value;
        });
        (0,runtime_core_esm_bundler/* watch */.wB)(() => appState.value.timediff_error, () => {
            if (appState.value.timediff_error)
                showErrorDialog.value = true;
        });
        function closeErrorDialog() {
            showErrorDialog.value = false;
        }
        /* watch(() => globalStore.showSigninDialog, () => {
          signInDialog.value = globalStore.showSigninDialog
        })
        
        watch(signInDialog, () => {
          if (!signInDialog.value) appState.value.signDialogDismissed = true
        }) */
        (0,runtime_core_esm_bundler/* watch */.wB)(() => route.name, () => {
            if (route.name) {
                const routeName = route.name;
                if (routeName) {
                    page.value = routeName;
                    appState.value.searchMode = false;
                }
                else {
                    throw new Error(`Route not found: "${route.name.toString()}"`);
                }
            }
        }, { immediate: true });
        const screenLabelColor = (0,runtime_core_esm_bundler/* computed */.EW)(() => {
            if ($q.screen.name === 'xl')
                return 'blue';
            if ($q.screen.name === 'lg')
                return 'green';
            if ($q.screen.name === 'md')
                return 'yellow';
            if ($q.screen.name === 'sm')
                return 'orange';
            return 'red';
        });
        const loadIndicator = (0,reactivity_esm_bundler/* ref */.KR)(false);
        let loader = null;
        const dialogeLoadIndicator = (0,reactivity_esm_bundler/* ref */.KR)(false);
        let dialogLoader = null;
        document.addEventListener('deviceready', () => {
            document.addEventListener('backbutton', function (e) {
                onBackButton();
                e.preventDefault();
            }, false);
        }, false);
        const NewVocabSettingsDialog = (0,runtime_core_esm_bundler/* defineAsyncComponent */.$V)(() => {
            const compImport = new Promise(resolve => {
                Promise.all(/* import() */[__webpack_require__.e(121), __webpack_require__.e(996), __webpack_require__.e(914)]).then(__webpack_require__.bind(__webpack_require__, 77780)).then((val) => resolve(val));
            });
            dialogeLoadIndicator.value = false;
            dialogLoader === null || dialogLoader === void 0 ? void 0 : dialogLoader.unsubscribe();
            dialogLoader = (0,helpers/* gracefulLoad */.ap)(compImport).subscribe({
                next: ({ loader }) => {
                    dialogeLoadIndicator.value = loader;
                },
                complete: () => {
                    dialogLoader === null || dialogLoader === void 0 ? void 0 : dialogLoader.unsubscribe();
                }
            });
            return compImport;
        });
        const NewVocabHelpDialog = (0,runtime_core_esm_bundler/* defineAsyncComponent */.$V)(() => {
            const compImport = new Promise(resolve => {
                Promise.all(/* import() */[__webpack_require__.e(121), __webpack_require__.e(996)]).then(__webpack_require__.bind(__webpack_require__, 90580)).then((val) => resolve(val));
            });
            dialogeLoadIndicator.value = false;
            dialogLoader === null || dialogLoader === void 0 ? void 0 : dialogLoader.unsubscribe();
            dialogLoader = (0,helpers/* gracefulLoad */.ap)(compImport).subscribe({
                next: ({ loader }) => {
                    dialogeLoadIndicator.value = loader;
                },
                complete: () => {
                    dialogLoader === null || dialogLoader === void 0 ? void 0 : dialogLoader.unsubscribe();
                }
            });
            return compImport;
        });
        // main
        const AccountPage = (0,runtime_core_esm_bundler/* defineAsyncComponent */.$V)(() => {
            const compImport = new Promise(resolve => {
                Promise.all(/* import() */[__webpack_require__.e(121), __webpack_require__.e(259)]).then(__webpack_require__.bind(__webpack_require__, 79259)).then((val) => resolve(val));
            });
            loadIndicator.value = false;
            loader === null || loader === void 0 ? void 0 : loader.unsubscribe();
            loader = (0,helpers/* gracefulLoad */.ap)(compImport).subscribe({
                next: ({ loader }) => {
                    loadIndicator.value = loader;
                },
                complete: () => {
                    loader === null || loader === void 0 ? void 0 : loader.unsubscribe();
                }
            });
            return compImport;
        });
        const homePageRef = (0,reactivity_esm_bundler/* ref */.KR)(null);
        const HomePage = (0,runtime_core_esm_bundler/* defineAsyncComponent */.$V)(() => {
            const compImport = new Promise(resolve => {
                __webpack_require__.e(/* import() */ 331).then(__webpack_require__.bind(__webpack_require__, 29331)).then((val) => resolve(val));
            });
            loadIndicator.value = false;
            loader === null || loader === void 0 ? void 0 : loader.unsubscribe();
            loader = (0,helpers/* gracefulLoad */.ap)(compImport).subscribe({
                next: ({ loader }) => {
                    loadIndicator.value = loader;
                },
                complete: () => {
                    loader === null || loader === void 0 ? void 0 : loader.unsubscribe();
                }
            });
            return compImport;
        });
        const AchievementsPage = (0,runtime_core_esm_bundler/* defineAsyncComponent */.$V)(() => {
            const compImport = new Promise(resolve => {
                __webpack_require__.e(/* import() */ 110).then(__webpack_require__.bind(__webpack_require__, 17110)).then((val) => resolve(val));
            });
            loadIndicator.value = false;
            loader === null || loader === void 0 ? void 0 : loader.unsubscribe();
            loader = (0,helpers/* gracefulLoad */.ap)(compImport).subscribe({
                next: ({ loader }) => {
                    loadIndicator.value = loader;
                },
                complete: () => {
                    loader === null || loader === void 0 ? void 0 : loader.unsubscribe();
                }
            });
            return compImport;
        });
        const ContactPage = (0,runtime_core_esm_bundler/* defineAsyncComponent */.$V)(() => {
            const compImport = new Promise(resolve => {
                __webpack_require__.e(/* import() */ 633).then(__webpack_require__.bind(__webpack_require__, 16633)).then((val) => resolve(val));
            });
            loadIndicator.value = false;
            loader === null || loader === void 0 ? void 0 : loader.unsubscribe();
            loader = (0,helpers/* gracefulLoad */.ap)(compImport).subscribe({
                next: ({ loader }) => {
                    loadIndicator.value = loader;
                },
                complete: () => {
                    loader === null || loader === void 0 ? void 0 : loader.unsubscribe();
                }
            });
            return compImport;
        });
        const debugPageRef = (0,reactivity_esm_bundler/* ref */.KR)(null);
        const DebugPage = (0,runtime_core_esm_bundler/* defineAsyncComponent */.$V)(() => {
            const compImport = new Promise(resolve => {
                __webpack_require__.e(/* import() */ 80).then(__webpack_require__.bind(__webpack_require__, 94080)).then((val) => resolve(val));
            });
            loadIndicator.value = false;
            loader === null || loader === void 0 ? void 0 : loader.unsubscribe();
            loader = (0,helpers/* gracefulLoad */.ap)(compImport).subscribe({
                next: ({ loader }) => {
                    loadIndicator.value = loader;
                },
                complete: () => {
                    loader === null || loader === void 0 ? void 0 : loader.unsubscribe();
                }
            });
            return compImport;
        });
        const DictionaryPage = (0,runtime_core_esm_bundler/* defineAsyncComponent */.$V)(() => {
            const compImport = new Promise(resolve => {
                __webpack_require__.e(/* import() */ 780).then(__webpack_require__.bind(__webpack_require__, 17780)).then((val) => resolve(val));
            });
            loadIndicator.value = false;
            loader === null || loader === void 0 ? void 0 : loader.unsubscribe();
            loader = (0,helpers/* gracefulLoad */.ap)(compImport).subscribe({
                next: ({ loader }) => {
                    loadIndicator.value = loader;
                },
                complete: () => {
                    loader === null || loader === void 0 ? void 0 : loader.unsubscribe();
                }
            });
            return compImport;
        });
        const GettingStartedPage = (0,runtime_core_esm_bundler/* defineAsyncComponent */.$V)(() => {
            const compImport = new Promise(resolve => {
                __webpack_require__.e(/* import() */ 604).then(__webpack_require__.bind(__webpack_require__, 29604)).then((val) => resolve(val));
            });
            loadIndicator.value = false;
            loader === null || loader === void 0 ? void 0 : loader.unsubscribe();
            loader = (0,helpers/* gracefulLoad */.ap)(compImport).subscribe({
                next: ({ loader }) => {
                    loadIndicator.value = loader;
                },
                complete: () => {
                    loader === null || loader === void 0 ? void 0 : loader.unsubscribe();
                }
            });
            return compImport;
        });
        const HelpPage = (0,runtime_core_esm_bundler/* defineAsyncComponent */.$V)(() => {
            const compImport = new Promise(resolve => {
                __webpack_require__.e(/* import() */ 709).then(__webpack_require__.bind(__webpack_require__, 33709)).then((val) => resolve(val));
            });
            loadIndicator.value = false;
            loader === null || loader === void 0 ? void 0 : loader.unsubscribe();
            loader = (0,helpers/* gracefulLoad */.ap)(compImport).subscribe({
                next: ({ loader }) => {
                    loadIndicator.value = loader;
                },
                complete: () => {
                    loader === null || loader === void 0 ? void 0 : loader.unsubscribe();
                }
            });
            return compImport;
        });
        /* const SearchPage = defineAsyncComponent(() => {
          const compImport = new Promise<ImportedComponent>(resolve => {
            import('@/components/search/SearchComponent.vue').then((val) => resolve((val as unknown) as ImportedComponent))
          })
          loadIndicator.value = false
          loader?.unsubscribe()
          loader = gracefulLoad(compImport).subscribe({
            next: (val) => {
              loadIndicator.value = val
            },
            complete: () => {
              loader?.unsubscribe()
            }
          })
          return compImport
        }) */
        const SigninPage = (0,runtime_core_esm_bundler/* defineAsyncComponent */.$V)(() => {
            const compImport = new Promise(resolve => {
                Promise.all(/* import() */[__webpack_require__.e(121), __webpack_require__.e(576)]).then(__webpack_require__.bind(__webpack_require__, 13576)).then((val) => resolve(val));
            });
            loadIndicator.value = false;
            loader === null || loader === void 0 ? void 0 : loader.unsubscribe();
            loader = (0,helpers/* gracefulLoad */.ap)(compImport).subscribe({
                next: ({ loader }) => {
                    loadIndicator.value = loader;
                },
                complete: () => {
                    loader === null || loader === void 0 ? void 0 : loader.unsubscribe();
                }
            });
            return compImport;
        });
        const SignoutPage = (0,runtime_core_esm_bundler/* defineAsyncComponent */.$V)(() => {
            const compImport = new Promise(resolve => {
                Promise.all(/* import() */[__webpack_require__.e(121), __webpack_require__.e(658)]).then(__webpack_require__.bind(__webpack_require__, 69658)).then((val) => resolve(val));
            });
            loadIndicator.value = false;
            loader === null || loader === void 0 ? void 0 : loader.unsubscribe();
            loader = (0,helpers/* gracefulLoad */.ap)(compImport).subscribe({
                next: ({ loader }) => {
                    loadIndicator.value = loader;
                },
                complete: () => {
                    loader === null || loader === void 0 ? void 0 : loader.unsubscribe();
                }
            });
            return compImport;
        });
        // settings
        const appearanceSettingsPageRef = (0,reactivity_esm_bundler/* ref */.KR)(null);
        const AppearanceSettingsPage = (0,runtime_core_esm_bundler/* defineAsyncComponent */.$V)(() => {
            const compImport = new Promise(resolve => {
                Promise.all(/* import() */[__webpack_require__.e(121), __webpack_require__.e(201)]).then(__webpack_require__.bind(__webpack_require__, 18201)).then((val) => resolve(val));
            });
            loadIndicator.value = false;
            loader === null || loader === void 0 ? void 0 : loader.unsubscribe();
            loader = (0,helpers/* gracefulLoad */.ap)(compImport).subscribe({
                next: ({ loader }) => {
                    loadIndicator.value = loader;
                },
                complete: () => {
                    loader === null || loader === void 0 ? void 0 : loader.unsubscribe();
                }
            });
            return compImport;
        });
        const offlineSettingsPageRef = (0,reactivity_esm_bundler/* ref */.KR)(null);
        const OfflineSettingsPage = (0,runtime_core_esm_bundler/* defineAsyncComponent */.$V)(() => {
            const compImport = new Promise(resolve => {
                Promise.all(/* import() */[__webpack_require__.e(121), __webpack_require__.e(886)]).then(__webpack_require__.bind(__webpack_require__, 17886)).then((val) => resolve(val));
            });
            loadIndicator.value = false;
            loader === null || loader === void 0 ? void 0 : loader.unsubscribe();
            loader = (0,helpers/* gracefulLoad */.ap)(compImport).subscribe({
                next: ({ loader }) => {
                    loadIndicator.value = loader;
                },
                complete: () => {
                    loader === null || loader === void 0 ? void 0 : loader.unsubscribe();
                }
            });
            return compImport;
        });
        // vocabulary
        const vocabularyPageRef = (0,reactivity_esm_bundler/* ref */.KR)(null);
        const VocabularyPage = (0,runtime_core_esm_bundler/* defineAsyncComponent */.$V)(() => {
            const compImport = new Promise(resolve => {
                Promise.all(/* import() */[__webpack_require__.e(121), __webpack_require__.e(996), __webpack_require__.e(900)]).then(__webpack_require__.bind(__webpack_require__, 64015)).then((val) => resolve(val));
            });
            loadIndicator.value = false;
            loader === null || loader === void 0 ? void 0 : loader.unsubscribe();
            loader = (0,helpers/* gracefulLoad */.ap)(compImport).subscribe({
                next: ({ loader }) => {
                    loadIndicator.value = loader;
                },
                complete: () => {
                    loader === null || loader === void 0 ? void 0 : loader.unsubscribe();
                }
            });
            return compImport;
        });
        const listsPageRef = (0,reactivity_esm_bundler/* ref */.KR)(null);
        const ListsPage = (0,runtime_core_esm_bundler/* defineAsyncComponent */.$V)(() => {
            const compImport = new Promise(resolve => {
                Promise.all(/* import() */[__webpack_require__.e(121), __webpack_require__.e(996), __webpack_require__.e(310)]).then(__webpack_require__.bind(__webpack_require__, 25838)).then((val) => resolve(val));
            });
            loadIndicator.value = false;
            loader === null || loader === void 0 ? void 0 : loader.unsubscribe();
            loader = (0,helpers/* gracefulLoad */.ap)(compImport).subscribe({
                next: ({ loader }) => {
                    loadIndicator.value = loader;
                },
                complete: () => {
                    loader === null || loader === void 0 ? void 0 : loader.unsubscribe();
                }
            });
            return compImport;
        });
        // other
        const ErrorNotFoundPage = (0,runtime_core_esm_bundler/* defineAsyncComponent */.$V)(() => {
            const compImport = new Promise(resolve => {
                __webpack_require__.e(/* import() */ 284).then(__webpack_require__.bind(__webpack_require__, 11284)).then((val) => resolve(val));
            });
            loadIndicator.value = false;
            loader === null || loader === void 0 ? void 0 : loader.unsubscribe();
            loader = (0,helpers/* gracefulLoad */.ap)(compImport).subscribe({
                next: ({ loader }) => {
                    loadIndicator.value = loader;
                },
                complete: () => {
                    loader === null || loader === void 0 ? void 0 : loader.unsubscribe();
                }
            });
            return compImport;
        });
        /* const TierPage = defineAsyncComponent(() => {
          const compImport = new Promise<ImportedComponent>(resolve => {
            import('@/pages/auth/TierPage.vue').then((val) => resolve((val as unknown) as ImportedComponent))
          })
          loadIndicator.value = false
          loader?.unsubscribe()
          loader = gracefulLoad(compImport).subscribe({
            next: ({ loader }) => {
              loadIndicator.value = loader
            },
            complete: () => {
              loader?.unsubscribe()
            }
          })
          return compImport
        }) */
        /*
        This is the main back function for the app. It delegeates the back button response to the active page, and if the active
        page does not handle it, the back event is handled here
        */
        function onBackButton() {
            let handledByChildComp = false;
            switch (page.value) {
                case ROUTE_NAMES.VOCABULARY:
                    if (vocabularyPageRef.value) {
                        handledByChildComp = vocabularyPageRef.value.onBackButton();
                    }
                    else {
                        handledByChildComp = false;
                    }
                    break;
                case ROUTE_NAMES.VOCABULARY_LISTS:
                    if (listsPageRef.value) {
                        handledByChildComp = listsPageRef.value.onBackButton();
                    }
                    else {
                        handledByChildComp = false;
                    }
                    break;
                case ROUTE_NAMES.ACCOUNT:
                    console.log('here!');
                    break;
                case ROUTE_NAMES.ACHIEVEMENTS:
                    console.log('here!');
                    break;
                case ROUTE_NAMES.CONTACT:
                    console.log('here!');
                    break;
                case ROUTE_NAMES.DEBUG:
                    if (debugPageRef.value) {
                        handledByChildComp = debugPageRef.value.onBackButton();
                    }
                    else {
                        handledByChildComp = false;
                    }
                    break;
                case ROUTE_NAMES.SEARCH:
                    console.log('here!');
                    break;
                case ROUTE_NAMES.HELP:
                    console.log('here!');
                    break;
                case ROUTE_NAMES.SETTINGS_APPEARANCE:
                    if (appearanceSettingsPageRef.value) {
                        handledByChildComp = appearanceSettingsPageRef.value.onBackButton();
                    }
                    else {
                        handledByChildComp = false;
                    }
                    break;
                case ROUTE_NAMES.SETTINGS_OFFLINE:
                    if (offlineSettingsPageRef.value) {
                        handledByChildComp = offlineSettingsPageRef.value.onBackButton();
                    }
                    else {
                        handledByChildComp = false;
                    }
                    break;
                case ROUTE_NAMES.DICTIONARY:
                    console.log('here!');
                    break;
                case ROUTE_NAMES.GETTING_STARTED:
                    console.log('here!');
                    break;
                case ROUTE_NAMES.HOME:
                    if (homePageRef.value) {
                        handledByChildComp = homePageRef.value.onBackButton();
                    }
                    else {
                        handledByChildComp = false;
                    }
                    break;
                default:
                    throw new Error('Backbutton not implemented for this route!');
            }
            console.log('going back!');
            appState.value.searchMode = false;
            if (!handledByChildComp) {
                globalStore.setToolbarConfig(pageToolbarConfig);
            }
        }
        (0,runtime_core_esm_bundler/* onUnmounted */.hi)(() => {
            loader === null || loader === void 0 ? void 0 : loader.unsubscribe();
        });
        return (_ctx, _cache) => {
            const _component_q_chip = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-chip");
            const _component_q_page_sticky = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-page-sticky");
            const _component_q_dialog = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-dialog");
            const _component_q_page = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-page");
            return ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_page, {
                class: (0,shared_esm_bundler/* normalizeClass */.C4)({ 'page-bg-dark': (0,reactivity_esm_bundler/* unref */.R1)($q).dark.isActive, 'page-bg-light': !(0,reactivity_esm_bundler/* unref */.R1)($q).dark.isActive })
            }, {
                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_page_sticky, {
                        position: "bottom",
                        class: "screen-label-sticky"
                    }, {
                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_chip, {
                                color: screenLabelColor.value,
                                "text-color": "white"
                            }, {
                                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                    (0,runtime_core_esm_bundler/* createTextVNode */.eW)((0,shared_esm_bundler/* toDisplayString */.v_)((0,reactivity_esm_bundler/* unref */.R1)($q).screen.name) + " : " + (0,shared_esm_bundler/* toDisplayString */.v_)((0,reactivity_esm_bundler/* unref */.R1)($q).screen.width), 1)
                                ]),
                                _: 1
                            }, 8, ["color"])
                        ]),
                        _: 1
                    }),
                    (0,runtime_core_esm_bundler/* createVNode */.bF)((0,reactivity_esm_bundler/* unref */.R1)(overlayscrollbars_vue/* OverlayScrollbarsComponent */.r), {
                        class: "height-pagesize",
                        options: scrollbarOptions.value,
                        visible: ""
                    }, {
                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                            (loadIndicator.value)
                                ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(GenericCardSkel/* default */.A, { key: 0 }))
                                : (page.value === (0,reactivity_esm_bundler/* unref */.R1)(ROUTE_NAMES).DEBUG)
                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)((0,reactivity_esm_bundler/* unref */.R1)(DebugPage), {
                                        key: 1,
                                        ref_key: "debugPageRef",
                                        ref: debugPageRef
                                    }, null, 512))
                                    : (page.value === (0,reactivity_esm_bundler/* unref */.R1)(ROUTE_NAMES).SIGN_IN)
                                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)((0,reactivity_esm_bundler/* unref */.R1)(SigninPage), { key: 2 }))
                                        : (page.value === (0,reactivity_esm_bundler/* unref */.R1)(ROUTE_NAMES).SIGN_OUT)
                                            ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)((0,reactivity_esm_bundler/* unref */.R1)(SignoutPage), { key: 3 }))
                                            : (page.value === (0,reactivity_esm_bundler/* unref */.R1)(ROUTE_NAMES).VOCABULARY)
                                                ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)((0,reactivity_esm_bundler/* unref */.R1)(VocabularyPage), {
                                                    key: 4,
                                                    ref_key: "vocabularyPageRef",
                                                    ref: vocabularyPageRef
                                                }, null, 512))
                                                : (page.value === (0,reactivity_esm_bundler/* unref */.R1)(ROUTE_NAMES).VOCABULARY_LISTS)
                                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)((0,reactivity_esm_bundler/* unref */.R1)(ListsPage), {
                                                        key: 5,
                                                        ref_key: "listsPageRef",
                                                        ref: listsPageRef
                                                    }, null, 512))
                                                    : (page.value === (0,reactivity_esm_bundler/* unref */.R1)(ROUTE_NAMES).ACCOUNT)
                                                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)((0,reactivity_esm_bundler/* unref */.R1)(AccountPage), { key: 6 }))
                                                        : (page.value === (0,reactivity_esm_bundler/* unref */.R1)(ROUTE_NAMES).ACHIEVEMENTS)
                                                            ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)((0,reactivity_esm_bundler/* unref */.R1)(AchievementsPage), { key: 7 }))
                                                            : (page.value === (0,reactivity_esm_bundler/* unref */.R1)(ROUTE_NAMES).CONTACT)
                                                                ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)((0,reactivity_esm_bundler/* unref */.R1)(ContactPage), { key: 8 }))
                                                                : (page.value === (0,reactivity_esm_bundler/* unref */.R1)(ROUTE_NAMES).HELP)
                                                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)((0,reactivity_esm_bundler/* unref */.R1)(HelpPage), { key: 9 }))
                                                                    : (page.value === (0,reactivity_esm_bundler/* unref */.R1)(ROUTE_NAMES).SETTINGS_APPEARANCE)
                                                                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)((0,reactivity_esm_bundler/* unref */.R1)(AppearanceSettingsPage), {
                                                                            key: 10,
                                                                            ref_key: "appearanceSettingsPageRef",
                                                                            ref: appearanceSettingsPageRef
                                                                        }, null, 512))
                                                                        : (page.value === (0,reactivity_esm_bundler/* unref */.R1)(ROUTE_NAMES).SETTINGS_OFFLINE)
                                                                            ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)((0,reactivity_esm_bundler/* unref */.R1)(OfflineSettingsPage), {
                                                                                key: 11,
                                                                                ref_key: "offlineSettingsPageRef",
                                                                                ref: offlineSettingsPageRef
                                                                            }, null, 512))
                                                                            : (page.value === (0,reactivity_esm_bundler/* unref */.R1)(ROUTE_NAMES).DICTIONARY)
                                                                                ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)((0,reactivity_esm_bundler/* unref */.R1)(DictionaryPage), { key: 12 }))
                                                                                : (page.value === (0,reactivity_esm_bundler/* unref */.R1)(ROUTE_NAMES).GETTING_STARTED)
                                                                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)((0,reactivity_esm_bundler/* unref */.R1)(GettingStartedPage), { key: 13 }))
                                                                                    : (page.value === (0,reactivity_esm_bundler/* unref */.R1)(ROUTE_NAMES).HOME)
                                                                                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)((0,reactivity_esm_bundler/* unref */.R1)(HomePage), {
                                                                                            key: 14,
                                                                                            ref_key: "homePageRef",
                                                                                            ref: homePageRef
                                                                                        }, null, 512))
                                                                                        : ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)((0,reactivity_esm_bundler/* unref */.R1)(ErrorNotFoundPage), { key: 15 }))
                        ]),
                        _: 1
                    }, 8, ["options"]),
                    (0,runtime_core_esm_bundler/* createVNode */.bF)(runtime_dom_esm_bundler/* Transition */.eB, {
                        appear: "",
                        "enter-active-class": "animated slideInDown",
                        "leave-active-class": "animated slideOutUp slower"
                    }, {
                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                            ((0,reactivity_esm_bundler/* unref */.R1)(globalStore).appState.searchMode)
                                ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", {
                                    key: 0,
                                    class: (0,shared_esm_bundler/* normalizeClass */.C4)(["search-box-container row justify-center items-start", { absolute: !(0,reactivity_esm_bundler/* unref */.R1)(globalStore).appState.drawerIsOverlay, fixed: (0,reactivity_esm_bundler/* unref */.R1)(globalStore).appState.drawerIsOverlay }])
                                }, [
                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(SearchComponent, { class: "search-box bg-grey-9" })
                                ], 2))
                                : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                        ]),
                        _: 1
                    }),
                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_dialog, {
                        modelValue: showSigninDialog.value,
                        "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => ((showSigninDialog).value = $event)),
                        persistent: ""
                    }, {
                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(SigninDialog)
                        ]),
                        _: 1
                    }, 8, ["modelValue"]),
                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_dialog, {
                        modelValue: (0,reactivity_esm_bundler/* unref */.R1)(appState).helpDialogOpen,
                        "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => (((0,reactivity_esm_bundler/* unref */.R1)(appState).helpDialogOpen) = $event)),
                        position: "right",
                        "full-height": ""
                    }, {
                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                            (dialogeLoadIndicator.value)
                                ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(GenericCardSkel/* default */.A, { key: 0 }))
                                : ((0,reactivity_esm_bundler/* unref */.R1)(appState).helpDialgPage == 'new_vocabulary')
                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)((0,reactivity_esm_bundler/* unref */.R1)(NewVocabHelpDialog), { key: 1 }))
                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                        ]),
                        _: 1
                    }, 8, ["modelValue"]),
                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_dialog, {
                        modelValue: (0,reactivity_esm_bundler/* unref */.R1)(appState).settingsDialogOpen,
                        "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => (((0,reactivity_esm_bundler/* unref */.R1)(appState).settingsDialogOpen) = $event)),
                        position: "right",
                        "full-height": ""
                    }, {
                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                            (dialogeLoadIndicator.value)
                                ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(GenericCardSkel/* default */.A, { key: 0 }))
                                : ((0,reactivity_esm_bundler/* unref */.R1)(appState).settingsDialogPage == 'new_vocabulary')
                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)((0,reactivity_esm_bundler/* unref */.R1)(NewVocabSettingsDialog), { key: 1 }))
                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                        ]),
                        _: 1
                    }, 8, ["modelValue"]),
                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_dialog, {
                        modelValue: showErrorDialog.value,
                        "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => ((showErrorDialog).value = $event)),
                        persistent: ""
                    }, {
                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(TimediffError, { onOnCloseButton: closeErrorDialog })
                        ]),
                        _: 1
                    }, 8, ["modelValue"])
                ]),
                _: 1
            }, 8, ["class"]));
        };
    }
}));

;// ./src/pages/MainPage.vue?vue&type=script&setup=true&lang=ts
 
// EXTERNAL MODULE: ./node_modules/quasar/src/components/page/QPage.js
var QPage = __webpack_require__(77716);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/page-sticky/QPageSticky.js + 1 modules
var QPageSticky = __webpack_require__(13718);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/chip/QChip.js
var QChip = __webpack_require__(66760);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/dialog/QDialog.js
var QDialog = __webpack_require__(82156);
;// ./src/pages/MainPage.vue



;


const MainPage_exports_ = /*#__PURE__*/(0,exportHelper/* default */.A)(MainPagevue_type_script_setup_true_lang_ts, [['__scopeId',"data-v-7a2238e0"]])

/* harmony default export */ const MainPage = (MainPage_exports_);
;




runtime_auto_import_default()(MainPagevue_type_script_setup_true_lang_ts, 'components', {QPage: QPage/* default */.A,QPageSticky: QPageSticky/* default */.A,QChip: QChip/* default */.A,QDialog: QDialog/* default */.A});

;// ./src/router/routes.ts

// every name must be unique
var ROUTE_NAMES;
(function (ROUTE_NAMES) {
    ROUTE_NAMES["HOME"] = "home";
    ROUTE_NAMES["DICTIONARY"] = "dictionary";
    ROUTE_NAMES["GETTING_STARTED"] = "getting_started";
    ROUTE_NAMES["SIGN_IN"] = "signin";
    ROUTE_NAMES["VOCABULARY"] = "vocabulary";
    ROUTE_NAMES["SEARCH"] = "search";
    ROUTE_NAMES["SIGN_OUT"] = "signout";
    ROUTE_NAMES["ACHIEVEMENTS"] = "achievements";
    ROUTE_NAMES["ACCOUNT"] = "account";
    ROUTE_NAMES["HELP"] = "help";
    ROUTE_NAMES["CONTACT"] = "contact";
    ROUTE_NAMES["DEBUG"] = "debug";
    ROUTE_NAMES["VOCABULARY_LISTS"] = "vocabulary.lists";
    ROUTE_NAMES["VOCABULARY_TAGS"] = "vocabulary.tags";
    ROUTE_NAMES["VOCABULARY_QUIZ"] = "vocabulary.quiz";
    ROUTE_NAMES["VOCABULARY_SUMMARY"] = "vocabulary.summary";
    ROUTE_NAMES["LESSONS_CURRENT"] = "lessons.current";
    ROUTE_NAMES["LESSONS_BEGINNER_I"] = "lessons.beginnerI";
    ROUTE_NAMES["LESSONS_BEGINNER_II"] = "lessons.beginnerII";
    ROUTE_NAMES["LESSONS_INTERMEDIATE_I"] = "lessons.intermediateI";
    ROUTE_NAMES["LESSONS_INTERMEDIATE_II"] = "lessons.intermediateII";
    ROUTE_NAMES["LESSONS_ADVANCED_I"] = "lessons.advancedI";
    ROUTE_NAMES["LESSONS_ADVANCED_II"] = "lessons.advancedII";
    ROUTE_NAMES["LESSONS_PROGRESS"] = "lessons.progress";
    ROUTE_NAMES["PRACTICE_KANJI"] = "practice.kanji";
    ROUTE_NAMES["PRACTICE_KATKANA"] = "practice.katakana";
    ROUTE_NAMES["PRACTICE_HIRAGANA"] = "practice.hiragana";
    ROUTE_NAMES["PRACTICE_PRONUNCIATION"] = "practice.pronunciation";
    ROUTE_NAMES["PRACTICE_JLPT1"] = "practice.jlpt.n1";
    ROUTE_NAMES["PRACTICE_JLPT2"] = "practice.jlpt.n2";
    ROUTE_NAMES["PRACTICE_JLPT3"] = "practice.jlpt.n3";
    ROUTE_NAMES["PRACTICE_JLPT4"] = "practice.jlpt.n4";
    ROUTE_NAMES["PRACTICE_JLPT5"] = "practice.jlpt.n5";
    ROUTE_NAMES["REFERENCE_PHRASEBOOK"] = "reference.phrasebook";
    ROUTE_NAMES["REFERENCE_GRAMMAR"] = "reference.grammar";
    ROUTE_NAMES["REFERENCE_IDIOMS"] = "reference.idioms";
    ROUTE_NAMES["REFERENCE_NUMBERS"] = "reference.numbers";
    ROUTE_NAMES["REFERENCE_DATETIME"] = "reference.datetime";
    ROUTE_NAMES["REFERENCE_CALENDAR"] = "reference.calendar";
    ROUTE_NAMES["SETTINGS_APPEARANCE"] = "settings.appearance";
    ROUTE_NAMES["SETTINGS_OFFLINE"] = "settings.offline";
    ROUTE_NAMES["SETTINGS_SEARCH"] = "settings.search";
    ROUTE_NAMES["SETTINGS_NOTIFICATIONS"] = "settings.notifications";
    ROUTE_NAMES["SETTINGS_PROGRESS"] = "settings.progress";
})(ROUTE_NAMES || (ROUTE_NAMES = {}));
const clientRoutes = [
    {
        path: '/',
        component: () => Promise.all(/* import() */[__webpack_require__.e(121), __webpack_require__.e(555)]).then(__webpack_require__.bind(__webpack_require__, 79555)),
        children: [
            { name: ROUTE_NAMES.HOME, path: '', component: MainPage },
            { name: ROUTE_NAMES.DICTIONARY, path: 'dictionary', component: MainPage, props: true, meta: {} },
            { name: ROUTE_NAMES.GETTING_STARTED, path: 'getting-started', component: MainPage, props: true, meta: {} },
            { name: ROUTE_NAMES.SIGN_IN, path: 'signin', component: MainPage },
            { name: ROUTE_NAMES.SEARCH, path: 'search', component: MainPage },
            { name: ROUTE_NAMES.SIGN_OUT, path: 'signout', component: MainPage },
            { name: ROUTE_NAMES.ACHIEVEMENTS, path: 'achievements', component: MainPage, props: true, meta: {} },
            { name: ROUTE_NAMES.ACCOUNT, path: 'account', component: MainPage, props: true, meta: {} },
            { name: ROUTE_NAMES.HELP, path: 'help', component: MainPage },
            { name: ROUTE_NAMES.CONTACT, path: 'contact', component: MainPage },
            { name: ROUTE_NAMES.DEBUG, path: 'debug', component: MainPage },
            {
                path: 'lessons',
                children: [
                    { name: ROUTE_NAMES.LESSONS_CURRENT, path: 'current', component: MainPage, props: true, meta: {} },
                    { name: ROUTE_NAMES.LESSONS_BEGINNER_I, path: 'beginnerI', component: MainPage, props: true, meta: {} },
                    { name: ROUTE_NAMES.LESSONS_BEGINNER_II, path: 'beginnerII', component: MainPage, props: true, meta: {} },
                    { name: ROUTE_NAMES.LESSONS_INTERMEDIATE_I, path: 'intermediateI', component: MainPage, props: true, meta: {} },
                    { name: ROUTE_NAMES.LESSONS_INTERMEDIATE_II, path: 'intermediateII', component: MainPage, props: true, meta: {} },
                    { name: ROUTE_NAMES.LESSONS_ADVANCED_I, path: 'advancedI', component: MainPage, props: true, meta: {} },
                    { name: ROUTE_NAMES.LESSONS_ADVANCED_II, path: 'advancedII', component: MainPage, props: true, meta: {} },
                    { name: ROUTE_NAMES.LESSONS_PROGRESS, path: 'progress', component: MainPage, props: true, meta: {} }
                ]
            },
            {
                path: 'vocabulary',
                children: [
                    {
                        name: ROUTE_NAMES.VOCABULARY,
                        path: '',
                        component: MainPage,
                        props: true,
                        meta: {}
                    },
                    { name: ROUTE_NAMES.VOCABULARY_LISTS, path: 'lists', component: MainPage, props: true, meta: {} },
                    { name: ROUTE_NAMES.VOCABULARY_TAGS, path: 'tags', component: MainPage, props: true, meta: {} },
                    { name: ROUTE_NAMES.VOCABULARY_QUIZ, path: 'quiz', component: MainPage, props: true, meta: {} },
                    { name: ROUTE_NAMES.VOCABULARY_SUMMARY, path: 'summary', component: MainPage, props: true, meta: {} }
                ]
            },
            {
                path: 'practice',
                children: [
                    { name: ROUTE_NAMES.PRACTICE_KANJI, path: 'kanji', component: MainPage, props: true, meta: {} },
                    { name: ROUTE_NAMES.PRACTICE_KATKANA, path: 'katakana', component: MainPage, props: true, meta: {} },
                    { name: ROUTE_NAMES.PRACTICE_HIRAGANA, path: 'hiragana', component: MainPage, props: true, meta: {} },
                    { name: ROUTE_NAMES.PRACTICE_HIRAGANA, path: 'pronunciation', component: MainPage, props: true, meta: {} },
                    {
                        path: 'jlpt',
                        children: [
                            { name: ROUTE_NAMES.PRACTICE_JLPT1, path: 'n1', component: MainPage, props: true, meta: {} },
                            { name: ROUTE_NAMES.PRACTICE_JLPT2, path: 'n2', component: MainPage, props: true, meta: {} },
                            { name: ROUTE_NAMES.PRACTICE_JLPT3, path: 'n3', component: MainPage, props: true, meta: {} },
                            { name: ROUTE_NAMES.PRACTICE_JLPT4, path: 'n4', component: MainPage, props: true, meta: {} },
                            { name: ROUTE_NAMES.PRACTICE_JLPT5, path: 'n5', component: MainPage, props: true, meta: {} }
                        ]
                    }
                ]
            },
            {
                path: 'reference',
                children: [
                    { name: ROUTE_NAMES.REFERENCE_PHRASEBOOK, path: 'phrasebook', component: MainPage },
                    { name: ROUTE_NAMES.REFERENCE_GRAMMAR, path: 'grammar', component: MainPage },
                    { name: ROUTE_NAMES.REFERENCE_IDIOMS, path: 'idioms', component: MainPage },
                    { name: ROUTE_NAMES.REFERENCE_NUMBERS, path: 'numbers', component: MainPage },
                    { name: ROUTE_NAMES.REFERENCE_DATETIME, path: 'datetime', component: MainPage },
                    { name: ROUTE_NAMES.REFERENCE_CALENDAR, path: 'calendar', component: MainPage }
                ]
            },
            {
                path: 'settings',
                children: [
                    { name: ROUTE_NAMES.SETTINGS_APPEARANCE, path: 'appearance', component: MainPage, props: true },
                    { name: ROUTE_NAMES.SETTINGS_OFFLINE, path: 'offline', component: MainPage, props: true, meta: {} },
                    { name: ROUTE_NAMES.SETTINGS_SEARCH, path: 'search', component: MainPage, props: true, meta: {} },
                    { name: ROUTE_NAMES.SETTINGS_NOTIFICATIONS, path: 'notifications', component: MainPage, props: true, meta: {} },
                    { name: ROUTE_NAMES.SETTINGS_PROGRESS, path: 'progress', component: MainPage, props: true, meta: {} }
                ]
            }
        ]
    },
    // Always leave this as last one, but you can also remove it
    {
        path: '/:catchAll(.*)*',
        component: () => __webpack_require__.e(/* import() */ 284).then(__webpack_require__.bind(__webpack_require__, 11284))
    }
];
/**
 * Backend routes
 * web - laravels default web middleware
 * pub - all default web middleware removed (ie no sessions)
 * api - laravels default api middleware
 */
const ROOT_APP_PATH = '/app/';
const ROUTES = {
    // pub routes are stateless (no cookies or sessions), available to public
    PUB_USERS_REQUEST_CLIENT_ID: `${ROOT_APP_PATH}pub/users/request-client-id`,
    PUB_USERS_EMAIL_INQUIRY: `${ROOT_APP_PATH}pub/users/email-inquiry`,
    PUB_USERS_REQUEST_AUTH_LINK: `${ROOT_APP_PATH}pub/users/request-auth-link`,
    PUB_USERS_GET_AUTH_LINK_STATUS: `${ROOT_APP_PATH}pub/users/get-auth-link-status`,
    // auth routes for web
    WEB_USERS_GOOGLE_AUTH: `${ROOT_APP_PATH}users/google-auth`,
    WEB_USERS_SIGNIN: `${ROOT_APP_PATH}users/signin`,
    WEB_USERS_SIGNUP: `${ROOT_APP_PATH}users/signup`,
    WEB_USERS_RESET_PASSWORD: `${ROOT_APP_PATH}users/reset-password`,
    WEB_USERS_SIGNIN_WITH_LINK: `${ROOT_APP_PATH}users/signin-with-link`,
    WEB_USERS_SIGNUP_WITH_LINK: `${ROOT_APP_PATH}users/signup-with-link`,
    // routes that fetch a bearer token (auth routes for electron & cordova)
    PUB_BEARER_USERS_GOOGLE_AUTH: `${ROOT_APP_PATH}pub/bearer/users/google-auth`,
    PUB_BEARER_USERS_SIGNIN: `${ROOT_APP_PATH}pub/bearer/users/signin`,
    PUB_BEARER_USERS_SIGNUP: `${ROOT_APP_PATH}pub/bearer/users/signup`,
    PUB_BEARER_USERS_RESET_PASSWORD: `${ROOT_APP_PATH}pub/bearer/users/reset-password`,
    PUB_BEARER_USERS_SIGNIN_WITH_LINK: `${ROOT_APP_PATH}pub/bearer/users/signin-with-link`,
    PUB_BEARER_USERS_SIGNUP_WITH_LINK: `${ROOT_APP_PATH}pub/bearer/users/signup-with-link`,
    // kuromoji
    PUB_KUROMOJI: `${ROOT_APP_PATH}pub/kuromoji`,
    PUB_KUROMOJI_DATA: `${ROOT_APP_PATH}pub/kuromoji/getkuromojidata`,
    PUB_KUROMOJI_FURIGANAFY: `${ROOT_APP_PATH}pub/kuromoji/furiganafy`,
    // dict
    PUB_DICT_VOCAB_SUGGESTIONS: `${ROOT_APP_PATH}pub/dict/vocabsuggestions`,
    // pub pages (only use for GET based links)
    PUB_PAGE_SIGNIN_LINK: `${ROOT_APP_PATH}pub/signin-link`,
    PUB_PAGE_SIGNUP_LINK: `${ROOT_APP_PATH}pub/signup-link`,
    PUB_PAGE_PASSWORD_RESET_LINK: `${ROOT_APP_PATH}pub/password-reset-link`,
    // api routes are stateteful (cookies for browser, bearer token for electron/cordova), electron/cordova must be authed to use api routes
    API_USER_SIGNOUT: `${ROOT_APP_PATH}api/user/signout`,
    API_BEARER_USER_SIGNOUT: `${ROOT_APP_PATH}api/user/bearer/signout`,
    API_USER_SESSION_INFO: `${ROOT_APP_PATH}api/user/session-info`,
    // vocabulary
    API_VOCABULARY_INDEX: `${ROOT_APP_PATH}api/vocabulary/index`,
    // liebiaos
    API_LIEBIAOS_INDEX: `${ROOT_APP_PATH}api/liebiaos/index`,
    // tags
    API_TAGS_INDEX: `${ROOT_APP_PATH}api/tags/index`,
    // postags
    API_POSTAGS_INDEX: `${ROOT_APP_PATH}api/postags/index`,
    // settings
    API_SETTINGS_INDEX: `${ROOT_APP_PATH}api/settings/index`,
    API_SETTINGS_STORE: `${ROOT_APP_PATH}api/settings/store`,
    // offline
    API_OFFLINE_DICTIONARY_DATA: `${ROOT_APP_PATH}api/offline/dictionary-data`,
    API_OFFLINE_DICTIONARY_VERSION: `${ROOT_APP_PATH}api/offline/dictionary-version`,
    API_OFFLINE_DICTIONARY_RECORD_COUNTS: `${ROOT_APP_PATH}api/offline/dictionary-record-counts`,
    // laravel built in: get sanctum token
    WEB_GET_SANCTUM_COOKIE: `${ROOT_APP_PATH}sanctum/csrf-cookie`
};



/***/ }),

/***/ 67924:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   x: () => (/* binding */ BROADCAST_CHANNELS),
/* harmony export */   y: () => (/* binding */ BroadcasterService)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(7166);

var BROADCAST_CHANNELS;
(function (BROADCAST_CHANNELS) {
    BROADCAST_CHANNELS["LIEBIAOS"] = "liebiaos";
    BROADCAST_CHANNELS["TAGS"] = "tags";
})(BROADCAST_CHANNELS || (BROADCAST_CHANNELS = {}));
class BroadcasterService {
    constructor() {
        this.liebiaosBroadcaster = new BroadcastChannel(BROADCAST_CHANNELS.LIEBIAOS);
        this.tagsBroadcaster = new BroadcastChannel(BROADCAST_CHANNELS.TAGS);
        this.liebiaosBroadcastReceiver = new rxjs__WEBPACK_IMPORTED_MODULE_0__/* .Subject */ .B();
        this.tagsBroadcasterReceiver = new rxjs__WEBPACK_IMPORTED_MODULE_0__/* .Subject */ .B();
        this.liebiaosBroadcaster.onmessage = (event) => {
            this.liebiaosBroadcastReceiver.next({
                timestamp: event.timeStamp
            });
        };
        this.tagsBroadcaster.onmessage = (event) => {
            this.tagsBroadcasterReceiver.next({
                timestamp: event.timeStamp
            });
        };
    }
    broadcastMessage(channel, message) {
        switch (channel) {
            case BROADCAST_CHANNELS.LIEBIAOS:
                this.liebiaosBroadcaster.postMessage(message);
                break;
            case BROADCAST_CHANNELS.TAGS:
                this.tagsBroadcaster.postMessage(message);
                break;
            default:
                break;
        }
    }
}


/***/ }),

/***/ 19462:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Bg: () => (/* binding */ HTTP_SERVICE_KEY),
/* harmony export */   Dm: () => (/* binding */ FILE_SERVICE_KEY),
/* harmony export */   GG: () => (/* binding */ PLATFORM_APP_MODE),
/* harmony export */   Gv: () => (/* binding */ KEY_VOCAB_SUGGESTIONS),
/* harmony export */   Mm: () => (/* binding */ STORAGE_SERVICE_KEY),
/* harmony export */   RW: () => (/* binding */ AUDIO_SERVICE_KEY),
/* harmony export */   au: () => (/* binding */ OFFLINE_SERVICE_KEY),
/* harmony export */   b8: () => (/* binding */ UI_SETTING_OVERLAY_SCROLLBARS),
/* harmony export */   gb: () => (/* binding */ BROADCAST_SERVICE_KEY),
/* harmony export */   l_: () => (/* binding */ KEY_VOCAB_FURIGANARESULT),
/* harmony export */   r$: () => (/* binding */ VOCABULARY_SERVICE_KEY),
/* harmony export */   tO: () => (/* binding */ PLATFORM_FINGERPRINT),
/* harmony export */   tk: () => (/* binding */ DICTIONARY_SERVICE_KEY),
/* harmony export */   zW: () => (/* binding */ AUTH_SERVICE_KEY)
/* harmony export */ });
/* unused harmony exports SETTINGS_SERVICE_KEY, BROWSING_CONTEXT_ID */
// import type { DatabaseService } from '@/services/database/DatabaseService'
const HTTP_SERVICE_KEY = Symbol('Http service');
const AUTH_SERVICE_KEY = Symbol('Auth service');
const VOCABULARY_SERVICE_KEY = Symbol('Vocabulary service');
const SETTINGS_SERVICE_KEY = Symbol('Settings service');
const STORAGE_SERVICE_KEY = Symbol('Settings service');
const OFFLINE_SERVICE_KEY = Symbol('Offline service');
const FILE_SERVICE_KEY = Symbol('File service');
const AUDIO_SERVICE_KEY = Symbol('Audio service');
const BROADCAST_SERVICE_KEY = Symbol('Broadcast service');
const DICTIONARY_SERVICE_KEY = Symbol('Dictionary service');
// export const DATABSE_SERVICE_KEY = Symbol('Database service') as InjectionKey<Ref<Nullable<DatabaseService>>>
// helpful app constants
const BROWSING_CONTEXT_ID = Symbol('ID to identify the browsing context');
/* export const PLATFORM_CORDOVA = Symbol('Runtime platform is cordova') as InjectionKey<boolean>
export const PLATFORM_MOBILE_BROWSER = Symbol('Runtime platform is mobile browser') as InjectionKey<boolean>
export const PLATFORM_DESKTOP = Symbol('Runtime platform is desktop browser') as InjectionKey<boolean> */
const PLATFORM_APP_MODE = Symbol('Runtime platform is app mode');
const PLATFORM_FINGERPRINT = Symbol('Information on current platform');
// settings related
const UI_SETTING_OVERLAY_SCROLLBARS = Symbol('UI setting: options for overlay scrollbars');
// misc keys, mostly used to replace raw strings and prevent possible bugs
const KEY_VOCAB_SUGGESTIONS = Symbol('Key for vocab suggestions');
const KEY_VOCAB_FURIGANARESULT = Symbol('Key for furiganaresult');


/***/ }),

/***/ 42335:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   h: () => (/* binding */ userSettingsDefaults),
/* harmony export */   o: () => (/* binding */ useGlobalStore)
/* harmony export */ });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(38734);
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(61758);
/* harmony import */ var pinia__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(15679);
/* harmony import */ var _helpers_helpers__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(96436);
/* harmony import */ var _enums__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(65837);
/* harmony import */ var lodash_merge__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(38273);
/* harmony import */ var lodash_merge__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(lodash_merge__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var quasar_src_plugins_dark_Dark_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(50411);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(39422);


// import mkFonts /*, { MkFont } */ from '@/css/fonts/MkFonts'
// import { LARGEST_FONT } from '@/services/settings/applicationSettings'

// import { HttpService } from '@/services/http/HttpService'




const userSettingsDefaults = {
    darkMode: false,
    jpFontFamily: 'Roboto',
    rubyFontFamily: 'Roboto',
    jpFontSizeMultiplier: 1,
    jpLineSpacingMultiplier: 1,
    rubyMode: 'top',
    rubyFontSizeMultiplier: 1,
    rubyFontColor: '#000000',
    new_vocab_form: {
        alwaysShowMore: false,
        readingMode: 'furigana',
        vocab_suggestions: true,
        suggestions_autofill: {
            tags: true,
            reading: true,
            englishes: true,
            variants: false,
            examples: true // up to two
        },
        duplicates_warning: true
    },
    liebiao_display: {
        sortOrder: 'desc',
        sortColumn: _enums__WEBPACK_IMPORTED_MODULE_1__/* .LIEBIAO_SORT_COLUMN */ .e8.DATE_CREATED
    }
};
const useGlobalStore = (0,pinia__WEBPACK_IMPORTED_MODULE_4__/* .defineStore */ .nY)('global-store', () => {
    let storageService = null;
    // let httpService: Nullable<HttpService> = null
    const offlineServiceStatus = (0,vue__WEBPACK_IMPORTED_MODULE_5__/* .ref */ .KR)('okay');
    const offlineState = (0,_helpers_helpers__WEBPACK_IMPORTED_MODULE_0__/* .rxref */ .O4)({
        offlineServices: {
            vocabulary_suggestions: {
                enabled: false,
                status: 'none',
                download_progress: 0
            },
            dictionary: {
                enabled: false,
                status: 'none',
                download_progress: 0
            }
        },
        dictionary_version: 1,
        data_tables: {
            kanjiSearchTerms: {
                enabled: false,
                status: 'none',
                download_progress: 0
            },
            kanjisToSuggestions: {
                enabled: false,
                status: 'none',
                download_progress: 0
            },
            readingSearchTerms: {
                enabled: false,
                status: 'none',
                download_progress: 0
            },
            readingsToSuggestions: {
                enabled: false,
                status: 'none',
                download_progress: 0
            },
            vocabularySuggestions: {
                enabled: false,
                status: 'none',
                download_progress: 0
            },
            compactEntries: {
                enabled: false,
                status: 'none',
                download_progress: 0
            }
        },
        download_queue: [],
        delete_queue: []
    });
    const vocabularySyncState = (0,vue__WEBPACK_IMPORTED_MODULE_5__/* .ref */ .KR)({
        current_status: 'none',
        previous_status: 'none',
        last_synced: 0,
        current_sync_target: 0,
        silent: false
    });
    const appState = (0,vue__WEBPACK_IMPORTED_MODULE_5__/* .ref */ .KR)({
        isRefreshing: false,
        // initAuthCheckFinished: false,
        userIsAuthed: false,
        firstPage: true,
        history: [],
        drawerOpen: false,
        drawerIsOverlay: false,
        network: window.navigator.onLine,
        showSigninDialog: false,
        signinDialogDismissed: false,
        routeRequirement: {},
        appInited: false,
        scrollBar: null,
        helpDialogOpen: false,
        helpDialgPage: null,
        settingsDialogOpen: false,
        settingsDialogPage: null,
        currentRoute: null,
        searchMode: false,
        toolbarConfig: {
            title: 'Manakyun',
            icon: 'menu',
            mode: 'menu',
            iconLabel: 'Main menu',
            btnCallback: () => undefined,
            options: []
        },
        timediff_error: false,
        dialogCount: 0,
        doNotSessionRefresh: false
    });
    const userSettings = (0,_helpers_helpers__WEBPACK_IMPORTED_MODULE_0__/* .rxref */ .O4)({
        darkMode: userSettingsDefaults.darkMode,
        jpFontFamily: userSettingsDefaults.jpFontFamily,
        rubyFontFamily: userSettingsDefaults.rubyFontFamily,
        jpFontSizeMultiplier: userSettingsDefaults.jpFontSizeMultiplier,
        rubyFontSizeMultiplier: userSettingsDefaults.rubyFontSizeMultiplier,
        jpLineSpacingMultiplier: userSettingsDefaults.jpLineSpacingMultiplier,
        rubyFontColor: userSettingsDefaults.rubyFontColor,
        rubyMode: userSettingsDefaults.rubyMode,
        new_vocab_form: {
            alwaysShowMore: userSettingsDefaults.new_vocab_form.alwaysShowMore,
            readingMode: userSettingsDefaults.new_vocab_form.readingMode,
            vocab_suggestions: userSettingsDefaults.new_vocab_form.vocab_suggestions,
            suggestions_autofill: {
                tags: userSettingsDefaults.new_vocab_form.suggestions_autofill.tags,
                reading: userSettingsDefaults.new_vocab_form.suggestions_autofill.reading,
                englishes: userSettingsDefaults.new_vocab_form.suggestions_autofill.englishes,
                variants: userSettingsDefaults.new_vocab_form.suggestions_autofill.variants,
                examples: userSettingsDefaults.new_vocab_form.suggestions_autofill.examples
            },
            duplicates_warning: userSettingsDefaults.new_vocab_form.duplicates_warning
        },
        liebiao_display: {
            sortOrder: userSettingsDefaults.liebiao_display.sortOrder,
            sortColumn: userSettingsDefaults.liebiao_display.sortColumn
        }
    }, { deep: true });
    const userInfo = (0,_helpers_helpers__WEBPACK_IMPORTED_MODULE_0__/* .rxref */ .O4)(null, { deep: true });
    const clientID = (0,vue__WEBPACK_IMPORTED_MODULE_5__/* .ref */ .KR)(0);
    const sessionRefreshed = new rxjs__WEBPACK_IMPORTED_MODULE_6__/* .ReplaySubject */ .m(1);
    function setStorageService(inStorageService) {
        storageService = inStorageService;
    }
    /*   function setHttpService (inHttpService: HttpService): void {
      httpService = inHttpService
    } */
    /*
    largestJpFontFamilyClass () {
      // largest font may not be loaded, so use default Roboto for time being
      const daFont = mkFonts.get(LARGEST_FONT)
      if (daFont) return daFont.cssClass
      throw new Error('LARGEST_FONT not avaiable via global-store')
    },
    */
    const rubyUnderCSSClass = (0,vue__WEBPACK_IMPORTED_MODULE_7__/* .computed */ .EW)(() => {
        if (userSettings.value.rubyMode === 'top')
            return 'ruby-over';
        else if (userSettings.value.rubyMode === 'bottom')
            return 'ruby-under';
        else if (userSettings.value.rubyMode === 'none')
            return 'no-ruby';
        else
            return 'ruby-over';
    });
    /*   const jpFontFamilyClass = computed(() => {
      const daFont = mkFonts.get(userSettings.value.jpFontFamily)
      if (daFont) return daFont.cssClass
      throw new Error('global-store: invalid jpFontFamily specified')
    }) */
    const isFirstTimeUser = (0,vue__WEBPACK_IMPORTED_MODULE_7__/* .computed */ .EW)(() => {
        return userInfo.value === null;
    });
    /* const showSignInPage = computed(() => {
      if (appState.value.currentRoute && appState.value.currentRoute.name === 'signin') return true
      // only show sign in page if route requires it, and we know we are logged out
      if (Boolean(appState.value.routeRequirement.auth_required) && userInfo.value === null) return true
      if (Boolean(appState.value.routeRequirement.auth_required) && appState.value.initAuthCheckFinished) {
        // first time user
        if (userInfo.value === null) return true
        // first page
        if (appState.value.firstPage) {
          if (!appState.value.userIsAuthed && hasCorrectSubTier(userInfo.value, appState.value.routeRequirement) === false) return true
        } else { // successive navigations
          return appState.value.signDialogDismissed && !appState.value.userIsAuthed
        }
      }
      return false
    })
  
    const showTierPage = computed(() => {
      if (Boolean(appState.value.routeRequirement.auth_required) && appState.value.initAuthCheckFinished && appState.value.userIsAuthed && appState.value.routeRequirement.subscription_required) {
        if (appState.value.routeRequirement.subscription_required === 'tier_0') return false
        if (hasCorrectSubTier(userInfo.value, appState.value.routeRequirement) === false) return true
      }
      return false
    })
  
    const gateCheckingPerms = computed(() => {
      // show loading indicator if we know route is tiered, auth status is unconfirmed, and our cached subscription level does not grant access
      if (Boolean(appState.value.routeRequirement.auth_required) && !appState.value.initAuthCheckFinished &&
          appState.value.routeRequirement.subscription_required && (hasCorrectSubTier(userInfo.value, appState.value.routeRequirement) === false)) {
        return true
      }
      return false
    }) */
    const hasLocalOrInternetConnection = (0,vue__WEBPACK_IMPORTED_MODULE_7__/* .computed */ .EW)(() => {
        if (false)
            {}
        return Boolean(appState.value.network);
    });
    function openHelpDialog(helpDialogPage) {
        appState.value.helpDialogOpen = true;
        appState.value.helpDialgPage = helpDialogPage;
    }
    function openSettingsDialog(settingsDialogPage) {
        appState.value.settingsDialogOpen = true;
        appState.value.settingsDialogPage = settingsDialogPage;
    }
    function closeSettingsDialog() {
        appState.value.settingsDialogOpen = false;
    }
    function setToolbarConfig(toolbarOptions) {
        appState.value.toolbarConfig = (0,_helpers_helpers__WEBPACK_IMPORTED_MODULE_0__/* .copyObject */ .JH)(toolbarOptions);
        appState.value.toolbarConfig.btnCallback = toolbarOptions.btnCallback;
    }
    function setCurrentRoute(daCurrentRoute) {
        appState.value.currentRoute = daCurrentRoute;
    }
    function toggleLeftDrawer() {
        appState.value.drawerOpen = !appState.value.drawerOpen;
    }
    function getFromLocalStorage(storageKey) {
        if (!storageService) {
            throw new Error('global-store.ts: failed to inject storageService');
        }
        const settingsResult = storageService.getValue(storageKey);
        if (settingsResult) {
            return JSON.parse(settingsResult);
        }
        else {
            return null;
        }
    }
    function putIntoLocalStorage(dataToStore, storageKey, storeType = 'merge') {
        if (!storageService) {
            throw new Error('global-store.ts: failed to inject storageService');
        }
        let resultData = getFromLocalStorage(storageKey);
        if (!resultData)
            resultData = {};
        if (storeType === 'merge') {
            lodash_merge__WEBPACK_IMPORTED_MODULE_2___default()(resultData, dataToStore);
        }
        else {
            resultData = dataToStore;
        }
        try {
            storageService.storeValue(storageKey, JSON.stringify(resultData));
        }
        catch (err) {
            console.error(err);
            return false;
        }
        return true;
    }
    function loadGlobalStoreFromLocalStorage() {
        return new Promise((resolve) => {
            var _a;
            const storedVocabSyncStatus = getFromLocalStorage(_enums__WEBPACK_IMPORTED_MODULE_1__/* .STORAGE_KEYS */ .d5.VOCAB_SYNC_STATE);
            if (storedVocabSyncStatus)
                vocabularySyncState.value = storedVocabSyncStatus;
            const storedClientID = getFromLocalStorage(_enums__WEBPACK_IMPORTED_MODULE_1__/* .STORAGE_KEYS */ .d5.CLIENT_ID);
            if (storedClientID)
                clientID.value = storedClientID;
            const storedUserInfo = getFromLocalStorage(_enums__WEBPACK_IMPORTED_MODULE_1__/* .STORAGE_KEYS */ .d5.USER_INFO);
            console.log('storedUserInfo:');
            console.log(storedUserInfo);
            if (storedUserInfo)
                userInfo.silentUpdate(storedUserInfo);
            if (userInfo.value)
                appState.value.userIsAuthed = true; // this is temporarily true until online session is validated
            const storedOfflineState = getFromLocalStorage(_enums__WEBPACK_IMPORTED_MODULE_1__/* .STORAGE_KEYS */ .d5.OFFLINE_STATE);
            if (storedOfflineState)
                offlineState.silentUpdate(storedOfflineState);
            const mergedUserSettings = (0,_helpers_helpers__WEBPACK_IMPORTED_MODULE_0__/* .copyObject */ .JH)(userSettingsDefaults);
            const storedUserSettings = (_a = getFromLocalStorage(_enums__WEBPACK_IMPORTED_MODULE_1__/* .STORAGE_KEYS */ .d5.USER_SETTINGS)) !== null && _a !== void 0 ? _a : {};
            lodash_merge__WEBPACK_IMPORTED_MODULE_2___default()(mergedUserSettings, storedUserSettings);
            userSettings.silentUpdate(mergedUserSettings);
            applyUserSettings();
            resolve(true);
        });
    }
    function applyUserSettings() {
        quasar_src_plugins_dark_Dark_js__WEBPACK_IMPORTED_MODULE_3__/* ["default"] */ .A.set(userSettings.value.darkMode);
        const rootElm = document.querySelector(':root');
        const rootComputedStyle = window.getComputedStyle(rootElm);
        if (rootElm && rootComputedStyle) {
            // user set properties
            rootElm.style.setProperty('--jpFontSizeMultiplier', `${userSettings.value.jpFontSizeMultiplier}`);
            rootElm.style.setProperty('--rubyFontSizeMultiplier', `${userSettings.value.rubyFontSizeMultiplier}`);
            rootElm.style.setProperty('--jpLineSpacingMultiplier', `${userSettings.value.jpLineSpacingMultiplier}`);
            rootElm.style.setProperty('--rubyFontColor', `${userSettings.value.rubyFontColor}`);
            rootElm.style.setProperty('--rubyFontFamily', `${userSettings.value.rubyFontFamily}`);
            rootElm.style.setProperty('--jpFontFamily', `${userSettings.value.jpFontFamily}`);
            // dark/light mode propertiers
            if (userSettings.value.darkMode) {
                rootElm.style.setProperty('--btnFlatColor', rootComputedStyle.getPropertyValue('--btnFlatColorDark'));
                rootElm.style.setProperty('--pageBGColor', rootComputedStyle.getPropertyValue('--pageBGColorDark'));
                rootElm.style.setProperty('--boxedSectionBG', rootComputedStyle.getPropertyValue('--boxedSectionBGDark'));
                rootElm.style.setProperty('--boxedSectionOutline', rootComputedStyle.getPropertyValue('--boxedSectionOutlineDark'));
            }
            else {
                rootElm.style.setProperty('--btnFlatColor', rootComputedStyle.getPropertyValue('--btnFlatColorLight'));
                rootElm.style.setProperty('--pageBGColor', rootComputedStyle.getPropertyValue('--pageBGColorLight'));
                rootElm.style.setProperty('--boxedSectionBG', rootComputedStyle.getPropertyValue('--boxedSectionBGLight'));
                rootElm.style.setProperty('--boxedSectionOutline', rootComputedStyle.getPropertyValue('--boxedSectionOutlineLight'));
            }
        }
        else {
            throw new Error('global-store::applyUserSettings(): Error with root element or root styles.');
        }
    }
    /*   function uploadUserSettings (): Promise<boolean> {
      if (!appState.value.userIsAuthed || !hasLocalOrInternetConnection.value) {
        return Promise.reject(false)
      }
      return new Promise<boolean>((resolve, reject) => {
        if (httpService === null) throw new Error('uploadUserSettings: httpService is missing')
        if (userInfo.value === null) throw new Error('uploadUserSettings: no userInfo object')
        const storedUserSettings = getFromLocalStorage<Partial<UserSettings>>(STORAGE_KEYS.USER_SETTINGS) ?? {}
        const settingsPayload: SettingsUpdateRequest = {
          settings: copyObject<Partial<UserSettings>>(storedUserSettings),
          last_settings_update: userInfo.value.last_settings_update
        }
        httpService.postWithRetry<SettingsUpdateRequest, boolean>(API_SETTINGS_STORE, settingsPayload).then(() => {
          // need to update settings
          resolve(true)
        }).catch((err: Error) => {
          reject(err)
        })
      })
    } */
    userInfo.subscribe({
        next: () => {
            console.log('userInfo next()');
            if (userInfo.value) {
                console.log('saving userInfo');
                putIntoLocalStorage(userInfo.value, _enums__WEBPACK_IMPORTED_MODULE_1__/* .STORAGE_KEYS */ .d5.USER_INFO);
            }
            // if (userInfo.value) userInfo.value.last_settings_update = Date.now() * 1000
            // uploadUserSettings()
        }
    });
    (0,vue__WEBPACK_IMPORTED_MODULE_7__/* .watch */ .wB)(clientID, () => {
        if (clientID.value)
            putIntoLocalStorage(clientID.value, _enums__WEBPACK_IMPORTED_MODULE_1__/* .STORAGE_KEYS */ .d5.CLIENT_ID, 'replace');
    });
    (0,vue__WEBPACK_IMPORTED_MODULE_7__/* .watch */ .wB)(offlineState, () => {
        putIntoLocalStorage(offlineState.value, _enums__WEBPACK_IMPORTED_MODULE_1__/* .STORAGE_KEYS */ .d5.OFFLINE_STATE, 'replace');
    }, { deep: true });
    userSettings.subscribe({
        next: ( /* value: Required<UserSettings> */) => {
            /* const resultSettings: Partial<UserSettings> = omitBy(userSettings.value, (value, key) => {
              const tkey = key as keyof UserSettings
              return userSettings.value[tkey] === userSettingsDefaults[tkey]
            }) */
            const resultSettings = (0,_helpers_helpers__WEBPACK_IMPORTED_MODULE_0__/* .diffObj */ .tZ)(userSettings.value, userSettingsDefaults);
            putIntoLocalStorage(resultSettings, _enums__WEBPACK_IMPORTED_MODULE_1__/* .STORAGE_KEYS */ .d5.USER_SETTINGS, 'merge');
            applyUserSettings();
            if (userInfo.value)
                userInfo.value.last_settings_update = Date.now() * 1000;
            // uploadUserSettings()
        }
    });
    return {
        setStorageService,
        // setHttpService,
        vocabularySyncState,
        sessionRefreshed,
        appState,
        offlineState,
        userSettings,
        userInfo,
        clientID,
        rubyUnderCSSClass,
        isFirstTimeUser,
        hasLocalOrInternetConnection,
        offlineServiceStatus,
        openHelpDialog,
        openSettingsDialog,
        closeSettingsDialog,
        setToolbarConfig,
        setCurrentRoute,
        toggleLeftDrawer,
        loadGlobalStoreFromLocalStorage
    };
});


/***/ }),

/***/ 9887:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  A: () => (/* binding */ GenericCardSkel)
});

// EXTERNAL MODULE: ./node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
var runtime_core_esm_bundler = __webpack_require__(61758);
;// ./node_modules/@quasar/app-webpack/lib/webpack/loader.js.transform-quasar-imports.js!./node_modules/ts-loader/index.js??clonedRuleSet-3.use[0]!./node_modules/@quasar/app-webpack/lib/webpack/loader.vue.auto-import-quasar.js??ruleSet[0].use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[1]!./src/components/loaders/GenericCardSkel.vue?vue&type=script&setup=true&lang=ts


/* harmony default export */ const GenericCardSkelvue_type_script_setup_true_lang_ts = (/*@__PURE__*/(0,runtime_core_esm_bundler/* defineComponent */.pM)({
    __name: 'GenericCardSkel',
    setup(__props) {
        console.log('generic card skellington!');
        return (_ctx, _cache) => {
            const _component_q_skeleton = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-skeleton");
            const _component_q_item_section = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-item-section");
            const _component_q_item_label = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-item-label");
            const _component_q_item = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-item");
            const _component_q_card_actions = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-card-actions");
            const _component_q_card = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-card");
            return ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_card, { style: { "max-width": "300px" } }, {
                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item, null, {
                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, { avatar: "" }, {
                                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_skeleton, { type: "QAvatar" })
                                ]),
                                _: 1
                            }),
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_section, null, {
                                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_label, null, {
                                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_skeleton, { type: "text" })
                                        ]),
                                        _: 1
                                    }),
                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_item_label, { caption: "" }, {
                                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_skeleton, { type: "text" })
                                        ]),
                                        _: 1
                                    })
                                ]),
                                _: 1
                            })
                        ]),
                        _: 1
                    }),
                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_skeleton, {
                        height: "200px",
                        square: ""
                    }),
                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_card_actions, {
                        align: "right",
                        class: "q-gutter-md"
                    }, {
                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_skeleton, { type: "QBtn" }),
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_skeleton, { type: "QBtn" })
                        ]),
                        _: 1
                    })
                ]),
                _: 1
            }));
        };
    }
}));

;// ./src/components/loaders/GenericCardSkel.vue?vue&type=script&setup=true&lang=ts
 
// EXTERNAL MODULE: ./node_modules/quasar/src/components/card/QCard.js
var QCard = __webpack_require__(23316);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/item/QItem.js
var QItem = __webpack_require__(90124);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/item/QItemSection.js
var QItemSection = __webpack_require__(25173);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/skeleton/QSkeleton.js
var QSkeleton = __webpack_require__(43820);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/item/QItemLabel.js
var QItemLabel = __webpack_require__(13796);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/card/QCardActions.js
var QCardActions = __webpack_require__(62669);
// EXTERNAL MODULE: ./node_modules/@quasar/app-webpack/lib/webpack/runtime.auto-import.js
var runtime_auto_import = __webpack_require__(98582);
var runtime_auto_import_default = /*#__PURE__*/__webpack_require__.n(runtime_auto_import);
;// ./src/components/loaders/GenericCardSkel.vue



const __exports__ = GenericCardSkelvue_type_script_setup_true_lang_ts;

/* harmony default export */ const GenericCardSkel = (__exports__);
;






runtime_auto_import_default()(GenericCardSkelvue_type_script_setup_true_lang_ts, 'components', {QCard: QCard/* default */.A,QItem: QItem/* default */.A,QItemSection: QItemSection/* default */.A,QSkeleton: QSkeleton/* default */.Ay,QItemLabel: QItemLabel/* default */.A,QCardActions: QCardActions/* default */.A});


/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			loaded: false,
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Flag the module as loaded
/******/ 		module.loaded = true;
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/chunk loaded */
/******/ 	(() => {
/******/ 		var deferred = [];
/******/ 		__webpack_require__.O = (result, chunkIds, fn, priority) => {
/******/ 			if(chunkIds) {
/******/ 				priority = priority || 0;
/******/ 				for(var i = deferred.length; i > 0 && deferred[i - 1][2] > priority; i--) deferred[i] = deferred[i - 1];
/******/ 				deferred[i] = [chunkIds, fn, priority];
/******/ 				return;
/******/ 			}
/******/ 			var notFulfilled = Infinity;
/******/ 			for (var i = 0; i < deferred.length; i++) {
/******/ 				var [chunkIds, fn, priority] = deferred[i];
/******/ 				var fulfilled = true;
/******/ 				for (var j = 0; j < chunkIds.length; j++) {
/******/ 					if ((priority & 1 === 0 || notFulfilled >= priority) && Object.keys(__webpack_require__.O).every((key) => (__webpack_require__.O[key](chunkIds[j])))) {
/******/ 						chunkIds.splice(j--, 1);
/******/ 					} else {
/******/ 						fulfilled = false;
/******/ 						if(priority < notFulfilled) notFulfilled = priority;
/******/ 					}
/******/ 				}
/******/ 				if(fulfilled) {
/******/ 					deferred.splice(i--, 1)
/******/ 					var r = fn();
/******/ 					if (r !== undefined) result = r;
/******/ 				}
/******/ 			}
/******/ 			return result;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/chunk prefetch function */
/******/ 	(() => {
/******/ 		__webpack_require__.F = {};
/******/ 		__webpack_require__.E = (chunkId) => {
/******/ 			Object.keys(__webpack_require__.F).map((key) => {
/******/ 				__webpack_require__.F[key](chunkId);
/******/ 			});
/******/ 		}
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/ensure chunk */
/******/ 	(() => {
/******/ 		__webpack_require__.f = {};
/******/ 		// This file contains only the entry chunk.
/******/ 		// The chunk loading function for additional chunks
/******/ 		__webpack_require__.e = (chunkId) => {
/******/ 			return Promise.all(Object.keys(__webpack_require__.f).reduce((promises, key) => {
/******/ 				__webpack_require__.f[key](chunkId, promises);
/******/ 				return promises;
/******/ 			}, []));
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/get javascript chunk filename */
/******/ 	(() => {
/******/ 		// This function allow to reference async chunks
/******/ 		__webpack_require__.u = (chunkId) => {
/******/ 			// return url for filenames based on template
/******/ 			return "js/" + (chunkId === 996 ? "chunk-common" : chunkId) + ".js";
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/get mini-css chunk filename */
/******/ 	(() => {
/******/ 		// This function allow to reference async chunks
/******/ 		__webpack_require__.miniCssF = (chunkId) => {
/******/ 			// return url for filenames based on template
/******/ 			return "css/" + chunkId + ".css";
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/load script */
/******/ 	(() => {
/******/ 		var inProgress = {};
/******/ 		var dataWebpackPrefix = "v2-manakyun-webpack:";
/******/ 		// loadScript function to load a script via script tag
/******/ 		__webpack_require__.l = (url, done, key, chunkId) => {
/******/ 			if(inProgress[url]) { inProgress[url].push(done); return; }
/******/ 			var script, needAttach;
/******/ 			if(key !== undefined) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				for(var i = 0; i < scripts.length; i++) {
/******/ 					var s = scripts[i];
/******/ 					if(s.getAttribute("src") == url || s.getAttribute("data-webpack") == dataWebpackPrefix + key) { script = s; break; }
/******/ 				}
/******/ 			}
/******/ 			if(!script) {
/******/ 				needAttach = true;
/******/ 				script = document.createElement('script');
/******/ 		
/******/ 				script.charset = 'utf-8';
/******/ 				script.timeout = 120;
/******/ 				if (__webpack_require__.nc) {
/******/ 					script.setAttribute("nonce", __webpack_require__.nc);
/******/ 				}
/******/ 				script.setAttribute("data-webpack", dataWebpackPrefix + key);
/******/ 		
/******/ 				script.src = url;
/******/ 			}
/******/ 			inProgress[url] = [done];
/******/ 			var onScriptComplete = (prev, event) => {
/******/ 				// avoid mem leaks in IE.
/******/ 				script.onerror = script.onload = null;
/******/ 				clearTimeout(timeout);
/******/ 				var doneFns = inProgress[url];
/******/ 				delete inProgress[url];
/******/ 				script.parentNode && script.parentNode.removeChild(script);
/******/ 				doneFns && doneFns.forEach((fn) => (fn(event)));
/******/ 				if(prev) return prev(event);
/******/ 			}
/******/ 			var timeout = setTimeout(onScriptComplete.bind(null, undefined, { type: 'timeout', target: script }), 120000);
/******/ 			script.onerror = onScriptComplete.bind(null, script.onerror);
/******/ 			script.onload = onScriptComplete.bind(null, script.onload);
/******/ 			needAttach && document.head.appendChild(script);
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/node module decorator */
/******/ 	(() => {
/******/ 		__webpack_require__.nmd = (module) => {
/******/ 			module.paths = [];
/******/ 			if (!module.children) module.children = [];
/******/ 			return module;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		__webpack_require__.p = "";
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/css loading */
/******/ 	(() => {
/******/ 		if (typeof document === "undefined") return;
/******/ 		var createStylesheet = (chunkId, fullhref, oldTag, resolve, reject) => {
/******/ 			var linkTag = document.createElement("link");
/******/ 		
/******/ 			linkTag.rel = "stylesheet";
/******/ 			linkTag.type = "text/css";
/******/ 			if (__webpack_require__.nc) {
/******/ 				linkTag.nonce = __webpack_require__.nc;
/******/ 			}
/******/ 			var onLinkComplete = (event) => {
/******/ 				// avoid mem leaks.
/******/ 				linkTag.onerror = linkTag.onload = null;
/******/ 				if (event.type === 'load') {
/******/ 					resolve();
/******/ 				} else {
/******/ 					var errorType = event && event.type;
/******/ 					var realHref = event && event.target && event.target.href || fullhref;
/******/ 					var err = new Error("Loading CSS chunk " + chunkId + " failed.\n(" + errorType + ": " + realHref + ")");
/******/ 					err.name = "ChunkLoadError";
/******/ 					err.code = "CSS_CHUNK_LOAD_FAILED";
/******/ 					err.type = errorType;
/******/ 					err.request = realHref;
/******/ 					if (linkTag.parentNode) linkTag.parentNode.removeChild(linkTag)
/******/ 					reject(err);
/******/ 				}
/******/ 			}
/******/ 			linkTag.onerror = linkTag.onload = onLinkComplete;
/******/ 			linkTag.href = fullhref;
/******/ 		
/******/ 		
/******/ 			if (oldTag) {
/******/ 				oldTag.parentNode.insertBefore(linkTag, oldTag.nextSibling);
/******/ 			} else {
/******/ 				document.head.appendChild(linkTag);
/******/ 			}
/******/ 			return linkTag;
/******/ 		};
/******/ 		var findStylesheet = (href, fullhref) => {
/******/ 			var existingLinkTags = document.getElementsByTagName("link");
/******/ 			for(var i = 0; i < existingLinkTags.length; i++) {
/******/ 				var tag = existingLinkTags[i];
/******/ 				var dataHref = tag.getAttribute("data-href") || tag.getAttribute("href");
/******/ 				if(tag.rel === "stylesheet" && (dataHref === href || dataHref === fullhref)) return tag;
/******/ 			}
/******/ 			var existingStyleTags = document.getElementsByTagName("style");
/******/ 			for(var i = 0; i < existingStyleTags.length; i++) {
/******/ 				var tag = existingStyleTags[i];
/******/ 				var dataHref = tag.getAttribute("data-href");
/******/ 				if(dataHref === href || dataHref === fullhref) return tag;
/******/ 			}
/******/ 		};
/******/ 		var loadStylesheet = (chunkId) => {
/******/ 			return new Promise((resolve, reject) => {
/******/ 				var href = __webpack_require__.miniCssF(chunkId);
/******/ 				var fullhref = __webpack_require__.p + href;
/******/ 				if(findStylesheet(href, fullhref)) return resolve();
/******/ 				createStylesheet(chunkId, fullhref, null, resolve, reject);
/******/ 			});
/******/ 		}
/******/ 		// object to store loaded CSS chunks
/******/ 		var installedCssChunks = {
/******/ 			524: 0
/******/ 		};
/******/ 		
/******/ 		__webpack_require__.f.miniCss = (chunkId, promises) => {
/******/ 			var cssChunks = {"201":1,"310":1,"510":1,"555":1,"576":1,"900":1,"914":1,"991":1};
/******/ 			if(installedCssChunks[chunkId]) promises.push(installedCssChunks[chunkId]);
/******/ 			else if(installedCssChunks[chunkId] !== 0 && cssChunks[chunkId]) {
/******/ 				promises.push(installedCssChunks[chunkId] = loadStylesheet(chunkId).then(() => {
/******/ 					installedCssChunks[chunkId] = 0;
/******/ 				}, (e) => {
/******/ 					delete installedCssChunks[chunkId];
/******/ 					throw e;
/******/ 				}));
/******/ 			}
/******/ 		};
/******/ 		
/******/ 		// no hmr
/******/ 		
/******/ 		__webpack_require__.F.miniCss = (chunkId) => {
/******/ 			if((!__webpack_require__.o(installedCssChunks, chunkId) || installedCssChunks[chunkId] === undefined) && /^(5(10|24|55|76)|9(00|14|91)|201|310)$/.test(chunkId)) {
/******/ 				installedCssChunks[chunkId] = null;
/******/ 				var link = document.createElement('link');
/******/ 		
/******/ 				if (__webpack_require__.nc) {
/******/ 					link.setAttribute("nonce", __webpack_require__.nc);
/******/ 				}
/******/ 				link.rel = "prefetch";
/******/ 				link.as = "style";
/******/ 				link.href = __webpack_require__.p + __webpack_require__.miniCssF(chunkId);
/******/ 				document.head.appendChild(link);
/******/ 			}
/******/ 		};
/******/ 		
/******/ 		// no preloaded
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		// no baseURI
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		var installedChunks = {
/******/ 			524: 0
/******/ 		};
/******/ 		
/******/ 		__webpack_require__.f.j = (chunkId, promises) => {
/******/ 				// JSONP chunk loading for javascript
/******/ 				var installedChunkData = __webpack_require__.o(installedChunks, chunkId) ? installedChunks[chunkId] : undefined;
/******/ 				if(installedChunkData !== 0) { // 0 means "already installed".
/******/ 		
/******/ 					// a Promise means "currently loading".
/******/ 					if(installedChunkData) {
/******/ 						promises.push(installedChunkData[2]);
/******/ 					} else {
/******/ 						if(!/^9(14|91)$/.test(chunkId)) {
/******/ 							// setup Promise in chunk cache
/******/ 							var promise = new Promise((resolve, reject) => (installedChunkData = installedChunks[chunkId] = [resolve, reject]));
/******/ 							promises.push(installedChunkData[2] = promise);
/******/ 		
/******/ 							// start chunk loading
/******/ 							var url = __webpack_require__.p + __webpack_require__.u(chunkId);
/******/ 							// create error before stack unwound to get useful stacktrace later
/******/ 							var error = new Error();
/******/ 							var loadingEnded = (event) => {
/******/ 								if(__webpack_require__.o(installedChunks, chunkId)) {
/******/ 									installedChunkData = installedChunks[chunkId];
/******/ 									if(installedChunkData !== 0) installedChunks[chunkId] = undefined;
/******/ 									if(installedChunkData) {
/******/ 										var errorType = event && (event.type === 'load' ? 'missing' : event.type);
/******/ 										var realSrc = event && event.target && event.target.src;
/******/ 										error.message = 'Loading chunk ' + chunkId + ' failed.\n(' + errorType + ': ' + realSrc + ')';
/******/ 										error.name = 'ChunkLoadError';
/******/ 										error.type = errorType;
/******/ 										error.request = realSrc;
/******/ 										installedChunkData[1](error);
/******/ 									}
/******/ 								}
/******/ 							};
/******/ 							__webpack_require__.l(url, loadingEnded, "chunk-" + chunkId, chunkId);
/******/ 						} else installedChunks[chunkId] = 0;
/******/ 					}
/******/ 				}
/******/ 		};
/******/ 		
/******/ 		__webpack_require__.F.j = (chunkId) => {
/******/ 			if((!__webpack_require__.o(installedChunks, chunkId) || installedChunks[chunkId] === undefined) && !/^9(14|91)$/.test(chunkId)) {
/******/ 				installedChunks[chunkId] = null;
/******/ 				var link = document.createElement('link');
/******/ 		
/******/ 				if (__webpack_require__.nc) {
/******/ 					link.setAttribute("nonce", __webpack_require__.nc);
/******/ 				}
/******/ 				link.rel = "prefetch";
/******/ 				link.as = "script";
/******/ 				link.href = __webpack_require__.p + __webpack_require__.u(chunkId);
/******/ 				document.head.appendChild(link);
/******/ 			}
/******/ 		};
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		__webpack_require__.O.j = (chunkId) => (installedChunks[chunkId] === 0);
/******/ 		
/******/ 		// install a JSONP callback for chunk loading
/******/ 		var webpackJsonpCallback = (parentChunkLoadingFunction, data) => {
/******/ 			var [chunkIds, moreModules, runtime] = data;
/******/ 			// add "moreModules" to the modules object,
/******/ 			// then flag all "chunkIds" as loaded and fire callback
/******/ 			var moduleId, chunkId, i = 0;
/******/ 			if(chunkIds.some((id) => (installedChunks[id] !== 0))) {
/******/ 				for(moduleId in moreModules) {
/******/ 					if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 						__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 					}
/******/ 				}
/******/ 				if(runtime) var result = runtime(__webpack_require__);
/******/ 			}
/******/ 			if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 			for(;i < chunkIds.length; i++) {
/******/ 				chunkId = chunkIds[i];
/******/ 				if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 					installedChunks[chunkId][0]();
/******/ 				}
/******/ 				installedChunks[chunkId] = 0;
/******/ 			}
/******/ 			return __webpack_require__.O(result);
/******/ 		}
/******/ 		
/******/ 		var chunkLoadingGlobal = globalThis["webpackChunkv2_manakyun_webpack"] = globalThis["webpackChunkv2_manakyun_webpack"] || [];
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/chunk prefetch trigger */
/******/ 	(() => {
/******/ 		var chunkToChildrenMap = {
/******/ 			"510": [
/******/ 				121,
/******/ 				996,
/******/ 				991,
/******/ 				914
/******/ 			],
/******/ 			"900": [
/******/ 				121,
/******/ 				510
/******/ 			]
/******/ 		};
/******/ 		__webpack_require__.f.prefetch = (chunkId, promises) => (Promise.all(promises).then(() => {
/******/ 			var chunks = chunkToChildrenMap[chunkId];
/******/ 			Array.isArray(chunks) && chunks.map(__webpack_require__.E);
/******/ 		}));
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/startup prefetch */
/******/ 	(() => {
/******/ 		__webpack_require__.O(0, [524], () => {
/******/ 			[121,996,278,900,310].map(__webpack_require__.E);
/******/ 		}, 5);
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module depends on other loaded chunks and execution need to be delayed
/******/ 	var __webpack_exports__ = __webpack_require__.O(undefined, [121], () => (__webpack_require__(54461)))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;
//# sourceMappingURL=app.js.map