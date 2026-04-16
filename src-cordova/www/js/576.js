"use strict";
(globalThis["webpackChunkv2_manakyun_webpack"] = globalThis["webpackChunkv2_manakyun_webpack"] || []).push([[576],{

/***/ 13576:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ SigninPage)
});

// EXTERNAL MODULE: ./node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
var runtime_core_esm_bundler = __webpack_require__(61758);
// EXTERNAL MODULE: ./node_modules/@vue/shared/dist/shared.esm-bundler.js
var shared_esm_bundler = __webpack_require__(58790);
// EXTERNAL MODULE: ./node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
var reactivity_esm_bundler = __webpack_require__(38734);
// EXTERNAL MODULE: ./src/services/keys.ts
var keys = __webpack_require__(19462);
// EXTERNAL MODULE: ./src/helpers/helpers.ts
var helpers = __webpack_require__(96436);
// EXTERNAL MODULE: ./node_modules/vue-i18n/dist/vue-i18n.mjs + 3 modules
var vue_i18n = __webpack_require__(23537);
// EXTERNAL MODULE: ./src/stores/global-store.ts
var global_store = __webpack_require__(42335);
// EXTERNAL MODULE: ./node_modules/pinia/dist/pinia.mjs + 1 modules
var pinia = __webpack_require__(15679);
// EXTERNAL MODULE: ./src/applicationSettings.ts
var applicationSettings = __webpack_require__(83128);
// EXTERNAL MODULE: ./node_modules/quasar/src/composables/use-quasar/use-quasar.js
var use_quasar = __webpack_require__(14907);
// EXTERNAL MODULE: ./node_modules/quasar/src/plugins/platform/Platform.js
var Platform = __webpack_require__(41597);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/input/QInput.js + 1 modules
var QInput = __webpack_require__(67837);
// EXTERNAL MODULE: ./src/router/routes.ts + 12 modules
var routes = __webpack_require__(76510);
// EXTERNAL MODULE: ./node_modules/rxjs/dist/esm5/internal/operators/debounceTime.js
var debounceTime = __webpack_require__(79619);
// EXTERNAL MODULE: ./node_modules/rxjs/dist/esm5/internal/observable/interval.js
var interval = __webpack_require__(14668);
// EXTERNAL MODULE: ./node_modules/rxjs/dist/esm5/internal/observable/timer.js + 1 modules
var timer = __webpack_require__(19213);
// EXTERNAL MODULE: ./node_modules/rxjs/dist/esm5/internal/operators/takeUntil.js
var takeUntil = __webpack_require__(31776);
// EXTERNAL MODULE: ./node_modules/rxjs/dist/esm5/internal/operators/concatMap.js
var concatMap = __webpack_require__(83587);
// EXTERNAL MODULE: ./node_modules/rxjs/dist/esm5/internal/observable/defer.js
var defer = __webpack_require__(77677);
// EXTERNAL MODULE: ./node_modules/rxjs/dist/esm5/internal/operators/filter.js
var filter = __webpack_require__(93563);
// EXTERNAL MODULE: ./node_modules/rxjs/dist/esm5/internal/operators/take.js
var take = __webpack_require__(58650);
// EXTERNAL MODULE: ./node_modules/vue-router/dist/vue-router.mjs
var vue_router = __webpack_require__(60455);
;// ./node_modules/@quasar/app-webpack/lib/webpack/loader.js.transform-quasar-imports.js!./node_modules/ts-loader/index.js??clonedRuleSet-3.use[0]!./node_modules/@quasar/app-webpack/lib/webpack/loader.vue.auto-import-quasar.js??ruleSet[0].use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[1]!./src/components/auth/SigninComponent.vue?vue&type=script&setup=true&lang=ts


const _hoisted_1 = { class: "row justify-center full-width" };
const _hoisted_2 = { class: "column justify-center items-center" };
const _hoisted_3 = { class: "full-width row justify-center items-center q-my-sm" };
const _hoisted_4 = {
    class: "column justify-center items-center",
    style: { "height": "60px" }
};
const _hoisted_5 = {
    key: 0,
    class: "q-my-sm"
};
const _hoisted_6 = { class: "gsi-material-button-content-wrapper" };
const _hoisted_7 = { class: "gsi-material-button-icon" };
const _hoisted_8 = {
    version: "1.1",
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 48 48",
    "xmlns:xlink": "http://www.w3.org/1999/xlink",
    style: { "display": "block" }
};
const _hoisted_9 = {
    key: 1,
    class: "q-my-sm"
};
const _hoisted_10 = {
    key: 2,
    class: "q-my-sm"
};
const _hoisted_11 = ["data-client_id"];
const _hoisted_12 = { class: "column justify-center items-center" };
const _hoisted_13 = { class: "column flex-center" };
const _hoisted_14 = {
    key: 0,
    class: "column full-width"
};
const _hoisted_15 = {
    key: 1,
    class: "column"
};
const _hoisted_16 = {
    key: 2,
    class: "column full-width"
};
const _hoisted_17 = { class: "column q-my-sm flex-center" };
const _hoisted_18 = { class: "row justify-around items-center full-width" };
const _hoisted_19 = { class: "row justify-around items-center" };
const _hoisted_20 = { class: "column justify-around items-center" };
const _hoisted_21 = {
    key: 0,
    class: "row justify-start full-width no-wrap"
};
const _hoisted_22 = { class: "q-mb-md text-body1 q-ml-sm" };
const _hoisted_23 = {
    key: 1,
    class: "row justify-start full-width no-wrap"
};
const _hoisted_24 = { class: "q-mb-md text-body1 q-ml-sm" };
const _hoisted_25 = {
    key: 2,
    class: "column"
};
const _hoisted_26 = { class: "q-mb-sm text-body1" };
const _hoisted_27 = { class: "row justfiy-start items-center q-mt-sm" };
const _hoisted_28 = { class: "q-my-sm q-ml-md text-body1" };
const _hoisted_29 = { class: "text-body1 q-my-sm" };
const _hoisted_30 = { href: "" };
const _hoisted_31 = { class: "row justify-center full-width" };
const _hoisted_32 = { class: "text-center text-h5" };
const _hoisted_33 = {
    class: "row justify-center items-center",
    style: { "width": "100px", "height": "100px" }
};
const _hoisted_34 = {
    key: 0,
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 214 214",
    class: "check-circle"
};
const _hoisted_35 = { key: 0 };
const _hoisted_36 = { key: 1 };
const _hoisted_37 = { key: 2 };
const _hoisted_38 = { class: "row justify-center items-center" };
const _hoisted_39 = { class: "text-body1" };











// import { Timeout } from 'node:timers'
var SIGNIN_COMP_SLIDE;
(function (SIGNIN_COMP_SLIDE) {
    SIGNIN_COMP_SLIDE["AUTH_PENDING"] = "auth_pending";
    SIGNIN_COMP_SLIDE["WELCOME"] = "welcome";
    SIGNIN_COMP_SLIDE["REGISTRATION_METHOD_CHOICE"] = "registration_method";
    SIGNIN_COMP_SLIDE["PASSWORD_INPUT"] = "password_input";
    SIGNIN_COMP_SLIDE["CAPTCHA"] = "captcha";
    SIGNIN_COMP_SLIDE["AWAIT_AUTH_LINK_VISIT"] = "login_link";
    SIGNIN_COMP_SLIDE["SOCIAL_AUTH_PENDING"] = "social_auth";
    SIGNIN_COMP_SLIDE["SIGNIN_METHOD_CHOICE"] = "signin_method_choice";
    SIGNIN_COMP_SLIDE["PASSWORDLESS_SIGNUP_EXPLANATION"] = "signup_link_explanation";
    SIGNIN_COMP_SLIDE["PASSWORDLESS_SIGNIN_EXPLANATION"] = "signin_link_explanation";
    SIGNIN_COMP_SLIDE["AUTHENTICATED"] = "authenticated";
    SIGNIN_COMP_SLIDE["ALREADY_SIGNED_IN"] = "already_signed_in";
    SIGNIN_COMP_SLIDE["EMAIL_VERIFICATION"] = "email_verification";
    SIGNIN_COMP_SLIDE["ERROR"] = "error";
})(SIGNIN_COMP_SLIDE || (SIGNIN_COMP_SLIDE = {}));
const loginRequestSub = null;
const registerRequest$ = null;
/* const linkExpireTimerDisplay = computed(() => {
  let majorDigit = Math.floor(authLinktimeRemaining.value / 60)
  let minorDigit = Math.round(authLinktimeRemaining.value % 60)
  if (minorDigit === 60) {
    majorDigit += 1
    minorDigit = 0
  }
  return `${majorDigit}:${minorDigit.toString().padStart(2, '0')}`
}) */
const captchaVerificationRequired = false; // !Platform.is.electron && !Platform.is.nativeMobile
/**
 * About CAPTCHA
 * Captcha was half-implemented here before I realized Manakyun probably doesnt need it
 * Instead, wait and see if Captcha is really necessary after launching Manakyun
 * If captcha is needed, the flow is as follows:
 * 0) Captcha screen
 * 1) Explanation screen (or enter email for password reset screen)
 * 2) Pending screen
 * 3) Captcha key is checked with every auth request
 * 4) If captcha expired, then return go to 0 and repeat
 */
/* harmony default export */ const SigninComponentvue_type_script_setup_true_lang_ts = (/*@__PURE__*/(0,runtime_core_esm_bundler/* defineComponent */.pM)({
    __name: 'SigninComponent',
    setup(__props) {
        var _a;
        const platformFingerprint = (0,runtime_core_esm_bundler/* inject */.WQ)(keys/* PLATFORM_FINGERPRINT */.tO);
        const authService = (0,runtime_core_esm_bundler/* inject */.WQ)(keys/* AUTH_SERVICE_KEY */.zW);
        const httpService = (0,runtime_core_esm_bundler/* inject */.WQ)(keys/* HTTP_SERVICE_KEY */.Bg);
        if (!authService) {
            throw new Error('Service [AuthService] is missing');
        }
        if (!httpService) {
            throw new Error('Service [httpService] is missing');
        }
        if (!platformFingerprint) {
            throw new Error('platformFingerprint is missing');
        }
        /* type EmitTypes = {
          // (e: 'onSignIn'): void,
          // (e: 'authCheckFinished'): void,
        } */
        // const emit = defineEmits<EmitTypes>()
        const debugging = (0,reactivity_esm_bundler/* ref */.KR)(true);
        const googleWebClientId = "946400049547-7u8f2pkbrbrhp2064jp22o4mob27tpel.apps.googleusercontent.com";
        const appAPI = (_a = "https://pwa.v2.manakyun.com") !== null && _a !== void 0 ? _a : '';
        const socialAuthService = (0,reactivity_esm_bundler/* ref */.KR)('google');
        const $i18n = (0,vue_i18n/* useI18n */.s9)();
        const email = (0,helpers/* rxref */.O4)('');
        const password1 = (0,helpers/* rxref */.O4)('');
        const authMessage = (0,reactivity_esm_bundler/* ref */.KR)(false);
        const globalStore = (0,global_store/* useGlobalStore */.o)();
        const $q = (0,use_quasar/* default */.A)();
        const { clientID, appState } = (0,pinia/* storeToRefs */.bP)(globalStore);
        const slide = (0,reactivity_esm_bundler/* ref */.KR)(appState.value.firstPage ? SIGNIN_COMP_SLIDE.AUTH_PENDING : SIGNIN_COMP_SLIDE.WELCOME);
        const router = (0,vue_router/* useRouter */.rd)();
        const loading = (0,reactivity_esm_bundler/* ref */.KR)(false);
        let linkExpireTime = 0;
        const authLinktimeRemaining = (0,reactivity_esm_bundler/* ref */.KR)(0);
        const authLinkExpired = (0,reactivity_esm_bundler/* ref */.KR)(false);
        const authLink = (0,reactivity_esm_bundler/* ref */.KR)(null);
        const showCheckMark = (0,reactivity_esm_bundler/* ref */.KR)(true);
        let timerExpireSub = null;
        let linkStatusPollSub = null;
        let resetRequestSub = null;
        const userHasPassword = (0,reactivity_esm_bundler/* ref */.KR)(true);
        let linkCreatedAt = 0;
        const passwordInputType = (0,reactivity_esm_bundler/* ref */.KR)('password');
        const failedPasswordAttempts = (0,reactivity_esm_bundler/* ref */.KR)(0);
        const authLinkVisited = (0,reactivity_esm_bundler/* ref */.KR)(false);
        const authLinkFailed = (0,reactivity_esm_bundler/* ref */.KR)(false);
        const requestingAuthLink = (0,reactivity_esm_bundler/* ref */.KR)(false);
        const requestingAuthLinkLoading = (0,reactivity_esm_bundler/* ref */.KR)(false);
        const attemptingAuthLink = (0,reactivity_esm_bundler/* ref */.KR)(false);
        const attemptingAuthLinkLoading = (0,reactivity_esm_bundler/* ref */.KR)(false);
        const authType = (0,reactivity_esm_bundler/* ref */.KR)('none');
        const authMethod = (0,reactivity_esm_bundler/* ref */.KR)('none');
        const captchaState = (0,reactivity_esm_bundler/* ref */.KR)(null);
        const showCaptchaSkipButton = (0,runtime_core_esm_bundler/* computed */.EW)(() => {
            var _a;
            return (_a = false) !== null && _a !== void 0 ? _a : false;
        });
        const authLinkStatusMessage = (0,runtime_core_esm_bundler/* computed */.EW)(() => {
            return requestingAuthLink.value ? 'Sending sign-in link...' : (authLinkVisited.value ? 'Verifying details...' : 'Please open your sign-in link...');
        });
        function passwordValidationRule1(val) {
            return val.length >= applicationSettings/* PASSWORD_MIN_LENGTH */.wz;
        }
        function passwordValidationRule2(val) {
            return val.length <= applicationSettings/* PASSWORD_MAX_LENGTH */.K9;
        }
        function passwordValidationRule3(val) {
            return /[a-zA-Z]/.test(val);
        }
        function passwordValidationRule4(val) {
            return /\d/.test(val);
        }
        const isPasswordValid = (0,runtime_core_esm_bundler/* computed */.EW)(() => {
            if (password1.value.length <= 0)
                return false;
            if (!passwordValidationRule1(password1.value))
                return false;
            if (!passwordValidationRule2(password1.value))
                return false;
            if (!passwordValidationRule3(password1.value))
                return false;
            if (!passwordValidationRule4(password1.value))
                return false;
            return true;
        });
        const passwordInputHint = (0,runtime_core_esm_bundler/* computed */.EW)(() => {
            if (!showPasswordHint.value)
                return '';
            if (!passwordValidationRule1(password1.value))
                return `Passwords must be at ${applicationSettings/* PASSWORD_MIN_LENGTH */.wz} least characters.`;
            if (!passwordValidationRule2(password1.value))
                return `Passwords must be less than ${applicationSettings/* PASSWORD_MAX_LENGTH */.K9} characters.`;
            if (!passwordValidationRule3(password1.value))
                return 'Passwords must have at least one letter.';
            if (!passwordValidationRule4(password1.value))
                return 'Passwords must have at least one number.';
            return '';
        });
        const emailInputHint = (0,runtime_core_esm_bundler/* computed */.EW)(() => {
            if (!showEmailHint.value)
                return '';
            if (!(0,helpers/* isValidEmail */.B9)(email.value)) {
                return 'Please enter a valid email address.';
            }
            return '';
        });
        const authLinkInstructions = (0,runtime_core_esm_bundler/* computed */.EW)(() => {
            if (authType.value === 'signin')
                return 'Please open the sign-in link in your email and then come back here. You may need to check your spam folder.';
            else if (authType.value === 'signup')
                return 'Please open the sign-up link in your email and then come back here. You may need to check your spam folder.';
            else if (authType.value === 'reset_password')
                return 'Please open the password reset link in your email and then come back here. You may need to check your spam folder.';
            else
                return '';
        });
        const authLinkExpiredMessage = (0,runtime_core_esm_bundler/* computed */.EW)(() => {
            if (authType.value === 'signin')
                return 'Your sign-in link has expired. Please click the button below to send another sign-in link.';
            else if (authType.value === 'signup')
                return 'Your sign-up link has expired. Please click the button below to send another sign-in link.';
            else if (authType.value === 'reset_password')
                return 'Your email verification link has expired. Please click the button below to send another email verification link.';
            else
                return '';
        });
        const authLinkFailuredMessage = (0,runtime_core_esm_bundler/* computed */.EW)(() => {
            if (authType.value === 'signin')
                return 'Failed to sign in. Please requeset another sign-in link and try again.';
            else if (authType.value === 'signup')
                return 'Failed to sign up. Please requeset another sign-up link and try again.';
            else if (authType.value === 'reset_password')
                return 'Failed to verify email. Please requeset another email verification link and try again.';
            else
                return '';
        });
        const authHelpLinkMessage = (0,runtime_core_esm_bundler/* computed */.EW)(() => {
            if (authType.value === 'signin')
                return 'Not receiving the sign-in link?';
            else if (authType.value === 'signup')
                return 'Not receiving the sign-up link?';
            else if (authType.value === 'reset_password')
                return 'Not receiving the email verification link?';
            else
                return '';
        });
        const socialAuthPendingMessage = (0,runtime_core_esm_bundler/* computed */.EW)(() => {
            if (socialAuthService.value === 'google')
                return authType.value === 'signin' ? 'Signing you in...' : 'Creating account...';
            else
                return '';
        });
        const authErrorMessage = (0,runtime_core_esm_bundler/* computed */.EW)(() => {
            if (authType.value === 'signin')
                return 'We could not sign you in.';
            else if (authType.value === 'signup')
                return 'We could not sign you up.';
            else if (authType.value === 'reset_password')
                return 'We could not complete your password reset request.';
            else if (authType.value === 'google_auth')
                return 'We could not process your Google authentication result.';
            else
                return '';
        });
        const showEmailHint = (0,reactivity_esm_bundler/* ref */.KR)(false);
        const showPasswordHint = (0,reactivity_esm_bundler/* ref */.KR)(false);
        let emailInput$ = null;
        let passwordInput$ = null;
        (0,helpers/* gracefulLoad */.ap)(globalStore.sessionRefreshed, 0, 2000).subscribe({
            next: (resultEmitted) => {
                if (resultEmitted.emitted) {
                    appState.value.doNotSessionRefresh = true;
                    if (!appState.value.userIsAuthed)
                        slide.value = SIGNIN_COMP_SLIDE.WELCOME;
                    else
                        slide.value = SIGNIN_COMP_SLIDE.ALREADY_SIGNED_IN;
                }
            },
            error: (err) => {
                console.error(err);
                slide.value = SIGNIN_COMP_SLIDE.WELCOME;
            }
        });
        const authLinkURL = (0,runtime_core_esm_bundler/* computed */.EW)(() => {
            if (authLink.value) {
                if (authType.value === 'signin')
                    return `${routes/* ROUTES */.bw.PUB_PAGE_SIGNIN_LINK}?token=${authLink.value.link_token}`;
                if (authType.value === 'signup')
                    return `${routes/* ROUTES */.bw.PUB_PAGE_SIGNUP_LINK}?token=${authLink.value.link_token}`;
                if (authType.value === 'reset_password')
                    return `${routes/* ROUTES */.bw.PUB_PAGE_PASSWORD_RESET_LINK}?token=${authLink.value.link_token}`;
            }
            return '';
        });
        (0,runtime_core_esm_bundler/* watch */.wB)(slide, (newSlide, oldSlide) => {
            if (oldSlide === SIGNIN_COMP_SLIDE.AWAIT_AUTH_LINK_VISIT) {
                clearAllSubscriptions();
            }
            if (slide.value === SIGNIN_COMP_SLIDE.WELCOME) {
                const gScript = document.createElement('script');
                gScript.src = 'https://accounts.google.com/gsi/client';
                document.body.appendChild(gScript);
                emailInput$ = email.pipe((0,debounceTime/* debounceTime */.B)(1800)).subscribe({
                    next: () => {
                        showEmailHint.value = true;
                    }
                });
            }
            if (slide.value === SIGNIN_COMP_SLIDE.EMAIL_VERIFICATION) {
                emailInput$ = email.pipe((0,debounceTime/* debounceTime */.B)(1800)).subscribe({
                    next: () => {
                        showEmailHint.value = true;
                    }
                });
            }
            if (slide.value === SIGNIN_COMP_SLIDE.CAPTCHA) {
                (0,runtime_core_esm_bundler/* nextTick */.dY)(() => {
                    const captchaScript = document.createElement('script');
                    captchaScript.src = 'https://www.google.com/recaptcha/api.js';
                    document.body.appendChild(captchaScript);
                });
            }
            if (slide.value === SIGNIN_COMP_SLIDE.AUTHENTICATED) {
                (0,interval/* interval */.Y)(3000).subscribe({
                    next: () => {
                        showCheckMark.value = false;
                        (0,runtime_core_esm_bundler/* nextTick */.dY)(() => {
                            showCheckMark.value = true;
                        });
                    }
                });
            }
            if (slide.value === SIGNIN_COMP_SLIDE.PASSWORD_INPUT) {
                passwordInput$ = password1.pipe((0,debounceTime/* debounceTime */.B)(1800)).subscribe({
                    next: () => {
                        showPasswordHint.value = true;
                    }
                });
            }
            if (slide.value !== SIGNIN_COMP_SLIDE.PASSWORD_INPUT) {
                failedPasswordAttempts.value = 0;
                showPasswordHint.value = false;
                password1.value = '';
                passwordInput$ === null || passwordInput$ === void 0 ? void 0 : passwordInput$.unsubscribe();
            }
            if (slide.value !== SIGNIN_COMP_SLIDE.WELCOME && slide.value !== SIGNIN_COMP_SLIDE.EMAIL_VERIFICATION) {
                showEmailHint.value = false;
                emailInput$ === null || emailInput$ === void 0 ? void 0 : emailInput$.unsubscribe();
            }
        }, { immediate: true });
        function submitEmail() {
            if (!(0,helpers/* isValidEmail */.B9)(email.value)) {
                showEmailHint.value = true;
                return;
            }
            if (authService) {
                const verifyEmailLoader = (0,helpers/* gracefulLoad */.ap)(authService.emailInquiry(email.value), 0, 1000).subscribe({
                    next: (verifyResult) => {
                        if (verifyResult.emitted !== null) {
                            if (verifyResult.emitted.user_exists === true) {
                                userHasPassword.value = verifyResult.emitted.with_password;
                                authType.value = 'signin';
                                slide.value = SIGNIN_COMP_SLIDE.SIGNIN_METHOD_CHOICE;
                            }
                            else {
                                authType.value = 'signup';
                                slide.value = SIGNIN_COMP_SLIDE.REGISTRATION_METHOD_CHOICE;
                            }
                        }
                        loading.value = verifyResult.loader;
                    },
                    error: (err) => {
                        loading.value = false;
                        verifyEmailLoader.unsubscribe();
                        console.error(err);
                    },
                    complete: () => {
                        loading.value = false;
                        verifyEmailLoader.unsubscribe();
                    }
                });
            }
            else
                throw new Error('Service [AuthService] is missing');
        }
        function choseSigninMethod(signinType) {
            if (signinType === 'password') {
                authMethod.value = 'password';
                if (captchaVerificationRequired) {
                    if (captchaState.value) {
                        slide.value = SIGNIN_COMP_SLIDE.PASSWORD_INPUT;
                    }
                    else {
                        slide.value = SIGNIN_COMP_SLIDE.CAPTCHA;
                    }
                }
                else {
                    slide.value = SIGNIN_COMP_SLIDE.PASSWORD_INPUT;
                }
            }
            else if (signinType === 'link') {
                authMethod.value = 'link';
                slide.value = SIGNIN_COMP_SLIDE.PASSWORDLESS_SIGNIN_EXPLANATION;
            }
        }
        function cancelSigninMethodChoice() {
            authMethod.value = 'none';
            authType.value = 'none';
            slide.value = SIGNIN_COMP_SLIDE.WELCOME;
        }
        function chooseSignupMethod(signupType) {
            if (signupType === 'password') {
                authMethod.value = 'password';
                if (captchaVerificationRequired) {
                    if (captchaState.value) {
                        slide.value = SIGNIN_COMP_SLIDE.PASSWORD_INPUT;
                    }
                    else {
                        slide.value = SIGNIN_COMP_SLIDE.CAPTCHA;
                    }
                }
                else {
                    slide.value = SIGNIN_COMP_SLIDE.PASSWORD_INPUT;
                }
            }
            else if (signupType === 'link') {
                authMethod.value = 'link';
                slide.value = SIGNIN_COMP_SLIDE.PASSWORDLESS_SIGNUP_EXPLANATION;
            }
        }
        function cancelSignupMethodChoice() {
            authMethod.value = 'none';
            authType.value = 'none';
            slide.value = SIGNIN_COMP_SLIDE.WELCOME;
        }
        function choseForgotPassword() {
            authType.value = 'reset_password';
            authMethod.value = 'link';
            if (captchaVerificationRequired) {
                if (captchaState.value) {
                    slide.value = SIGNIN_COMP_SLIDE.EMAIL_VERIFICATION;
                }
                else {
                    slide.value = SIGNIN_COMP_SLIDE.CAPTCHA;
                }
            }
            else {
                slide.value = SIGNIN_COMP_SLIDE.EMAIL_VERIFICATION;
            }
        }
        function captchaSubmitted(token) {
            // TODO need to verify captcha token https://developers.google.com/recaptcha/docs/verify#api-request
            if (!authService)
                throw new Error('Auth service missing');
            console.log('captcha token received:');
            console.log(token);
            /*   if (authType.value === 'forgot_password') {
                slide.value = SIGNIN_COMP_SLIDE.EMAIL_VERIFICATION
              } else if (authType.value === 'signup') {
                requestAuthLink()
              } else if (authType.value === 'signin') {
                requestAuthLink()
              } */
        }
        window.signinComponentCaptchaSubmitted = captchaSubmitted;
        function captchaExpired() {
            console.log('captchaExpired');
        }
        window.signinComponentCaptchaExpired = captchaExpired;
        function cancelEmailVerification() {
            authMethod.value = 'none';
            authLinkVisited.value = false;
            slide.value = SIGNIN_COMP_SLIDE.SIGNIN_METHOD_CHOICE;
            clearAllSubscriptions();
        }
        function cancelCaptcha() {
            if (authType.value === 'signup')
                slide.value = SIGNIN_COMP_SLIDE.REGISTRATION_METHOD_CHOICE;
            else
                slide.value = SIGNIN_COMP_SLIDE.SIGNIN_METHOD_CHOICE;
        }
        function cancelPasswordInput() {
            authMethod.value = 'none';
            authLinkVisited.value = false;
            if (authType.value === 'signup')
                slide.value = SIGNIN_COMP_SLIDE.REGISTRATION_METHOD_CHOICE;
            else
                slide.value = SIGNIN_COMP_SLIDE.SIGNIN_METHOD_CHOICE;
        }
        function cancelLoginLink() {
            if (authType.value === 'signup')
                slide.value = SIGNIN_COMP_SLIDE.REGISTRATION_METHOD_CHOICE;
            else
                slide.value = SIGNIN_COMP_SLIDE.SIGNIN_METHOD_CHOICE;
            clearAllSubscriptions();
        }
        function requestAuthLink() {
            if (!authService)
                throw new Error('Auth service missing');
            const { clientID } = (0,pinia/* storeToRefs */.bP)((0,global_store/* useGlobalStore */.o)());
            const authLinkReq = { email: email.value, client_id: clientID.value, auth_type: authType.value };
            authLink.value = null;
            requestingAuthLink.value = true;
            authLinkFailed.value = false;
            authLinkExpired.value = false;
            resetRequestSub = (0,helpers/* gracefulLoad */.ap)(authService.requestAuthLink(authLinkReq)).subscribe({
                next: (requestResult) => {
                    if (requestResult.emitted) {
                        authLink.value = requestResult.emitted;
                        startLinkExpireTimer();
                        if (slide.value === SIGNIN_COMP_SLIDE.AWAIT_AUTH_LINK_VISIT) {
                            $q.notify({
                                timeout: applicationSettings/* TOAST_TIMEOUT */.gp,
                                type: 'positive',
                                message: $i18n.t('SigninComponent.notifications.signin_link_sent')
                            });
                        }
                        slide.value = SIGNIN_COMP_SLIDE.AWAIT_AUTH_LINK_VISIT;
                    }
                    requestingAuthLinkLoading.value = requestResult.loader;
                },
                error: (err) => {
                    console.error(err);
                    resetRequestSub === null || resetRequestSub === void 0 ? void 0 : resetRequestSub.unsubscribe();
                    requestingAuthLink.value = false;
                    requestingAuthLinkLoading.value = false;
                },
                complete: () => {
                    resetRequestSub === null || resetRequestSub === void 0 ? void 0 : resetRequestSub.unsubscribe();
                    requestingAuthLink.value = false;
                    requestingAuthLinkLoading.value = false;
                }
            });
        }
        function onAuthLinkVisited() {
            if (!authService)
                throw new Error('Auth service missing');
            if (!authLink.value)
                throw new Error('authLink has been unset');
            authLinkFailed.value = false;
            authLinkVisited.value = true;
            attemptingAuthLink.value = true;
            const authRequestData = {
                auth_link: {
                    secret: authLink.value.secret,
                    link_id: authLink.value.link_id
                },
                client_id: clientID.value,
                auth_type: authType.value,
                auth_method: authMethod.value
            };
            const authAction = () => {
                if (authType.value === 'signin') {
                    return authService.signinUserWithLink(authRequestData);
                }
                else if (authType.value === 'signup') {
                    return authService.signupUserWithLink(authRequestData);
                }
                else if (authType.value === 'reset_password') {
                    return Promise.resolve(true);
                    // return authService.resetPassword(authRequestData)
                }
                else {
                    return Promise.resolve(false);
                }
            };
            const authRequest = new Promise((resolve, reject) => {
                authService.prepareAuthSession().then(() => {
                    authAction().then((val) => {
                        resolve(val);
                    }).catch(err => reject(err));
                }).catch(err => reject(err));
            });
            (0,helpers/* gracefulLoad */.ap)(authRequest).subscribe({
                next: (requestResult) => {
                    if (requestResult.emitted !== null && requestResult.emitted) {
                        if (authType.value === 'reset_password') {
                            slide.value = SIGNIN_COMP_SLIDE.PASSWORD_INPUT;
                        }
                        else {
                            slide.value = SIGNIN_COMP_SLIDE.AUTHENTICATED;
                        }
                        attemptingAuthLink.value = false;
                    }
                    attemptingAuthLinkLoading.value = requestResult.loader;
                },
                error: err => {
                    console.error(err);
                    authLinkFailed.value = true;
                    /* $q.notify({
                      timeout: 0,
                      type: 'negative',
                      message: $i18n.t(`SigninComponent.notifications.authlink.${authType.value}.failed`)
                    }) */
                    authLinkVisited.value = false;
                    attemptingAuthLinkLoading.value = false;
                    attemptingAuthLink.value = false;
                    authLink.value = null;
                }
            });
        }
        function startLinkExpireTimer() {
            if (!authLink.value)
                throw new Error('authLink missing');
            if (!authService)
                throw new Error('Auth service missing');
            linkCreatedAt = authLink.value.created_at;
            linkExpireTime = authLink.value.expires;
            linkStatusPollSub === null || linkStatusPollSub === void 0 ? void 0 : linkStatusPollSub.unsubscribe();
            const linkAction = () => {
                if (!authLink.value)
                    throw new Error('authLink missing');
                return authService.getAuthLinkStatus({ link_id: authLink.value.link_id, client_id: clientID.value, auth_type: authType.value });
            };
            authLinkExpired.value = false;
            authLinktimeRemaining.value = linkExpireTime - linkCreatedAt;
            timerExpireSub === null || timerExpireSub === void 0 ? void 0 : timerExpireSub.unsubscribe();
            timerExpireSub = (0,timer/* timer */.O)(1000 * authLinktimeRemaining.value).subscribe({
                complete: () => {
                    authLinkExpired.value = true;
                    timerExpireSub === null || timerExpireSub === void 0 ? void 0 : timerExpireSub.unsubscribe();
                },
                error: (err) => {
                    timerExpireSub === null || timerExpireSub === void 0 ? void 0 : timerExpireSub.unsubscribe();
                    console.error(err);
                }
            });
            /*
           // decided not to display a countdown timer
            timerExpireSub = timer(0, 1000).pipe(
              tap(() => {
                authLinktimeRemaining.value = Math.max(0, linkExpireTime - (Date.now() / 1000))
              }),
              skipWhile(() => authLinktimeRemaining.value > 0),
              take(1),
              delay(800)
            ).subscribe({
              complete: () => {
                authLinkExpired.value = true
                timerExpireSub?.unsubscribe()
              },
              error: (err) => {
                timerExpireSub?.unsubscribe()
                console.error(err)
              }
            }) */
            linkStatusPollSub === null || linkStatusPollSub === void 0 ? void 0 : linkStatusPollSub.unsubscribe();
            linkStatusPollSub = (0,timer/* timer */.O)(0, 1400).pipe((0,takeUntil/* takeUntil */.Q)((0,timer/* timer */.O)((linkExpireTime - linkCreatedAt) * 1000 + 1200)), (0,concatMap/* concatMap */.H)(() => (0,defer/* defer */.v)(() => linkAction())), (0,filter/* filter */.p)((data) => {
                return data.visited;
            }), (0,take/* take */.s)(1)).subscribe({
                next: (response) => {
                    if (response === null || response === void 0 ? void 0 : response.visited) {
                        onAuthLinkVisited();
                    }
                },
                complete: () => {
                    linkStatusPollSub === null || linkStatusPollSub === void 0 ? void 0 : linkStatusPollSub.unsubscribe();
                },
                error: (err) => {
                    linkStatusPollSub === null || linkStatusPollSub === void 0 ? void 0 : linkStatusPollSub.unsubscribe();
                    console.error(err);
                }
            });
        }
        function onGoogleJWTReceived(responseJWT) {
            if (!authService)
                throw new Error('Service [AuthService] is missing');
            socialAuthService.value = 'google';
            authType.value = 'google_auth';
            slide.value = SIGNIN_COMP_SLIDE.SOCIAL_AUTH_PENDING;
            const authAction = new Promise((resolve, reject) => {
                authService.prepareAuthSession().then(() => {
                    authService.authUserWithGoogle({ credential: responseJWT.credential, client_id: clientID.value }).then((val) => {
                        resolve(val);
                    }).catch(err => reject(err));
                }).catch(err => reject(err));
            });
            const loginLoaderSub = (0,helpers/* gracefulLoad */.ap)(authAction).subscribe({
                next: (authActionResult) => {
                    if (authActionResult.emitted !== null) {
                        if (authActionResult.emitted === true) {
                            slide.value = SIGNIN_COMP_SLIDE.AUTHENTICATED;
                        }
                    }
                    loading.value = authActionResult.loader;
                },
                complete: () => {
                    loading.value = false;
                    loginLoaderSub === null || loginLoaderSub === void 0 ? void 0 : loginLoaderSub.unsubscribe();
                },
                error: (err) => {
                    console.error(err);
                    slide.value = SIGNIN_COMP_SLIDE.ERROR;
                    loading.value = false;
                    loginLoaderSub.unsubscribe();
                }
            });
        }
        window.onGoogleJWTReceived = onGoogleJWTReceived;
        function onGoogleOauthTokenReceived(oauthToken) {
            if (!authService)
                throw new Error('Service [AuthService] is missing');
            socialAuthService.value = 'google';
            authType.value = 'google_auth';
            slide.value = SIGNIN_COMP_SLIDE.SOCIAL_AUTH_PENDING;
            const authAction = new Promise((resolve, reject) => {
                authService.prepareAuthSession().then(() => {
                    authService.authUserWithGoogleOauth({ access_token: oauthToken.access_token, token_expires: oauthToken.expiry_date, client_id: clientID.value }).then((val) => {
                        resolve(val);
                    }).catch(err => reject(err));
                }).catch(err => reject(err));
            });
            const loginLoaderSub = (0,helpers/* gracefulLoad */.ap)(authAction).subscribe({
                next: (authActionResult) => {
                    if (authActionResult.emitted !== null) {
                        if (authActionResult.emitted === true) {
                            slide.value = SIGNIN_COMP_SLIDE.AUTHENTICATED;
                        }
                    }
                    loading.value = authActionResult.loader;
                },
                complete: () => {
                    loading.value = false;
                    loginLoaderSub === null || loginLoaderSub === void 0 ? void 0 : loginLoaderSub.unsubscribe();
                },
                error: (err) => {
                    console.error(err);
                    slide.value = SIGNIN_COMP_SLIDE.ERROR;
                    loading.value = false;
                    loginLoaderSub.unsubscribe();
                }
            });
        }
        function startGoogleSignin() {
            window.electronAPI.startGoogleSignin();
        }
        if (Platform/* default */.Ay.is.electron) {
            window.electronAPI.onAuthTokenRecieved((responseToken) => {
                onGoogleOauthTokenReceived(responseToken);
            });
            window.electronAPI.onAuthTokenError((val) => {
                console.error(val);
            });
        }
        function passwordEntered() {
            if (!isPasswordValid.value) {
                showPasswordHint.value = true;
                return;
            }
            if (!authService)
                throw new Error('Service [AuthService] is missing');
            authMessage.value = false;
            const authAction = new Promise((resolve, reject) => {
                if (authType.value === 'reset_password') {
                    if (!authLink.value)
                        throw new Error('authLink is missing');
                    const authReq = {
                        auth_link: {
                            secret: authLink.value.secret,
                            link_id: authLink.value.link_id
                        },
                        new_password: password1.value,
                        client_id: clientID.value,
                        auth_method: 'link',
                        auth_type: 'reset_password'
                    };
                    authService.prepareAuthSession().then(() => {
                        authService.resetPassword(authReq).then((val) => {
                            resolve(val);
                        }).catch(err => reject(err));
                    }).catch(err => reject(err));
                }
                else if (authType.value === 'signin') {
                    authService.prepareAuthSession().then(() => {
                        authService.signinUser({ credentials: { email: email.value, password: password1.value }, client_id: clientID.value, auth_type: 'signin', auth_method: 'password' }).then((val) => {
                            resolve(val);
                        }).catch(err => reject(err));
                    }).catch(err => reject(err));
                }
                else if (authType.value === 'signup') {
                    authService.prepareAuthSession().then(() => {
                        authService.signupUser({ credentials: { email: email.value, password: password1.value }, client_id: clientID.value, auth_type: 'signup', auth_method: 'password' }).then((val) => {
                            resolve(val);
                        }).catch(err => reject(err));
                    }).catch(err => reject(err));
                }
            });
            const loginLoaderSub = (0,helpers/* gracefulLoad */.ap)(authAction).subscribe({
                next: (authActionResult) => {
                    if (authActionResult.emitted !== null) {
                        if (authActionResult.emitted === true) {
                            slide.value = SIGNIN_COMP_SLIDE.AUTHENTICATED;
                        }
                    }
                    loading.value = authActionResult.loader;
                },
                complete: () => {
                    loading.value = false;
                    loginLoaderSub === null || loginLoaderSub === void 0 ? void 0 : loginLoaderSub.unsubscribe();
                },
                error: (err) => {
                    var _a, _b, _c, _d;
                    console.error(err);
                    if (((_a = err.response) === null || _a === void 0 ? void 0 : _a.status) === 422) {
                        if (((_d = (_c = (_b = err.response.data) === null || _b === void 0 ? void 0 : _b.errors) === null || _c === void 0 ? void 0 : _c.email) === null || _d === void 0 ? void 0 : _d.length) > 0) {
                            // console.log(error.response.data.errors.email[0])
                            failedPasswordAttempts.value++;
                            authMessage.value = true;
                        }
                    }
                    loading.value = false;
                    loginLoaderSub.unsubscribe();
                }
            });
        }
        function testRequestAuthLink() {
            if (!authService)
                throw new Error('Auth service missing');
            const { clientID } = (0,pinia/* storeToRefs */.bP)((0,global_store/* useGlobalStore */.o)());
            const authLinkReq = { email: email.value, client_id: clientID.value, auth_type: 'signup' };
            resetRequestSub = (0,helpers/* gracefulLoad */.ap)(authService.requestAuthLink(authLinkReq)).subscribe({
                next: (requestResult) => {
                    if (requestResult.emitted) {
                        $q.notify({
                            timeout: applicationSettings/* TOAST_TIMEOUT */.gp,
                            type: 'positive',
                            message: $i18n.t('SigninComponent.notifications.signin_link_sent')
                        });
                    }
                },
                error: (err) => {
                    console.error(err);
                    $q.notify({
                        timeout: applicationSettings/* TOAST_TIMEOUT */.gp,
                        type: 'negative',
                        message: $i18n.t('Signup authlink request failed')
                    });
                }
            });
        }
        (0,runtime_core_esm_bundler/* onUnmounted */.hi)(() => {
            appState.value.doNotSessionRefresh = false;
            clearAllSubscriptions();
        });
        function resetForm() {
            showEmailHint.value = false;
            authType.value = 'none';
            authMethod.value = 'none';
            authMessage.value = false;
            showPasswordHint.value = false;
            authLinkVisited.value = false;
            authLink.value = null;
            authLinkExpired.value = false;
            password1.value = '';
            socialAuthService.value = 'none';
            clearAllSubscriptions();
            slide.value = SIGNIN_COMP_SLIDE.WELCOME;
        }
        function clearAllSubscriptions() {
            linkStatusPollSub === null || linkStatusPollSub === void 0 ? void 0 : linkStatusPollSub.unsubscribe();
            passwordInput$ === null || passwordInput$ === void 0 ? void 0 : passwordInput$.unsubscribe();
            timerExpireSub === null || timerExpireSub === void 0 ? void 0 : timerExpireSub.unsubscribe();
            loginRequestSub === null || loginRequestSub === void 0 ? void 0 : loginRequestSub.unsubscribe();
            resetRequestSub === null || resetRequestSub === void 0 ? void 0 : resetRequestSub.unsubscribe();
            emailInput$ === null || emailInput$ === void 0 ? void 0 : emailInput$.unsubscribe();
            registerRequest$ === null || registerRequest$ === void 0 ? void 0 : registerRequest$.unsubscribe();
        }
        return (_ctx, _cache) => {
            const _component_q_spinner_cube = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-spinner-cube");
            const _component_q_carousel_slide = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-carousel-slide");
            const _component_q_btn = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-btn");
            const _component_q_separator = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-separator");
            const _component_q_form = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-form");
            const _component_q_banner = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-banner");
            const _component_q_tooltip = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-tooltip");
            const _component_q_linear_progress = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-linear-progress");
            const _component_q_icon = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-icon");
            const _component_q_spinner_ball = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-spinner-ball");
            const _component_q_carousel = (0,runtime_core_esm_bundler/* resolveComponent */.g2)("q-carousel");
            return ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_carousel, {
                height: "600px",
                modelValue: slide.value,
                "onUpdate:modelValue": _cache[21] || (_cache[21] = ($event) => ((slide).value = $event)),
                "transition-prev": "slide-right",
                "transition-next": "slide-left",
                animated: "",
                "transition-duration": "450",
                class: "signin-carousel",
                "keep-alive": ""
            }, {
                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_carousel_slide, {
                        name: SIGNIN_COMP_SLIDE.AUTH_PENDING,
                        class: "fit column flex-center"
                    }, {
                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_1, [
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_spinner_cube, {
                                    color: "primary",
                                    size: "4em"
                                })
                            ]),
                            _cache[22] || (_cache[22] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-center text-h5" }, "Verifying your sign-in status...", -1))
                        ]),
                        _: 1
                    }, 8, ["name"]),
                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_carousel_slide, {
                        name: SIGNIN_COMP_SLIDE.WELCOME,
                        class: "fit column flex-center"
                    }, {
                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                            _cache[30] || (_cache[30] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-center text-h3 q-mb-md" }, "Sign in/up", -1)),
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_form, {
                                class: "full-width",
                                onSubmit: submitEmail
                            }, {
                                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                    _cache[24] || (_cache[24] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-center text-body1" }, "Enter your email address to continue", -1)),
                                    (0,runtime_core_esm_bundler/* createVNode */.bF)((0,reactivity_esm_bundler/* unref */.R1)(QInput/* default */.A), {
                                        class: "q-mb-md",
                                        for: "email",
                                        outlined: "",
                                        type: "email",
                                        modelValue: (0,reactivity_esm_bundler/* unref */.R1)(email),
                                        "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => ((0,reactivity_esm_bundler/* isRef */.i9)(email) ? (email).value = $event : null)),
                                        placeholder: "Enter your email...",
                                        hint: emailInputHint.value,
                                        clearable: ""
                                    }, null, 8, ["modelValue", "hint"]),
                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_2, [
                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                            class: "btn-filled q-my-sm",
                                            "no-caps": "",
                                            label: "Next",
                                            loading: loading.value,
                                            type: "submit"
                                        }, null, 8, ["loading"])
                                    ]),
                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_3, [
                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_separator, {
                                            style: { "flex-grow": "1" },
                                            dark: (0,reactivity_esm_bundler/* unref */.R1)($q).dark.isActive
                                        }, null, 8, ["dark"]),
                                        _cache[23] || (_cache[23] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "q-my-none q-px-md" }, "OR", -1)),
                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_separator, {
                                            style: { "flex-grow": "1" },
                                            dark: (0,reactivity_esm_bundler/* unref */.R1)($q).dark.isActive
                                        }, null, 8, ["dark"])
                                    ])
                                ]),
                                _: 1
                            }),
                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_4, [
                                ((0,reactivity_esm_bundler/* unref */.R1)($q).platform.is.electron)
                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_5, [
                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("button", {
                                            class: "gsi-material-button",
                                            onClick: startGoogleSignin
                                        }, [
                                            _cache[28] || (_cache[28] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", { class: "gsi-material-button-state" }, null, -1)),
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_6, [
                                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_7, [
                                                    ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("svg", _hoisted_8, _cache[25] || (_cache[25] = [
                                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("path", {
                                                            fill: "#EA4335",
                                                            d: "M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                                                        }, null, -1),
                                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("path", {
                                                            fill: "#4285F4",
                                                            d: "M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                                                        }, null, -1),
                                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("path", {
                                                            fill: "#FBBC05",
                                                            d: "M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                                                        }, null, -1),
                                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("path", {
                                                            fill: "#34A853",
                                                            d: "M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                                                        }, null, -1),
                                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("path", {
                                                            fill: "none",
                                                            d: "M0 0h48v48H0z"
                                                        }, null, -1)
                                                    ])))
                                                ]),
                                                _cache[26] || (_cache[26] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("span", { class: "gsi-material-button-contents" }, "Continue with Google", -1)),
                                                _cache[27] || (_cache[27] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("span", { style: { "display": "none" } }, "Continue with Google", -1))
                                            ])
                                        ])
                                    ]))
                                    : ((0,reactivity_esm_bundler/* unref */.R1)($q).platform.is.android)
                                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_9))
                                        : ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_10, [
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
                                                id: "g_id_onload",
                                                "data-client_id": (0,reactivity_esm_bundler/* unref */.R1)(googleWebClientId),
                                                "data-callback": "onGoogleJWTReceived",
                                                "data-auto_prompt": "false"
                                            }, null, 8, _hoisted_11),
                                            _cache[29] || (_cache[29] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
                                                class: "g_id_signin",
                                                "data-type": "standard",
                                                "data-size": "large",
                                                "data-theme": "outline",
                                                "data-text": "sign_in_with",
                                                "data-shape": "rectangular",
                                                "data-logo_alignment": "left"
                                            }, null, -1))
                                        ]))
                            ])
                        ]),
                        _: 1
                    }, 8, ["name"]),
                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_carousel_slide, {
                        name: SIGNIN_COMP_SLIDE.SIGNIN_METHOD_CHOICE,
                        class: "fit column flex-center"
                    }, {
                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_12, [
                                _cache[31] || (_cache[31] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-center text-h4" }, "Sign into your account", -1)),
                                (userHasPassword.value)
                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_btn, {
                                        key: 0,
                                        class: "btn-filled q-my-sm",
                                        "no-caps": "",
                                        icon: "password",
                                        label: "With password",
                                        onClick: _cache[1] || (_cache[1] = ($event) => (choseSigninMethod('password')))
                                    }))
                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                    class: "btn-filled q-my-sm",
                                    "no-caps": "",
                                    icon: "send",
                                    label: "With sign-in link",
                                    onClick: _cache[2] || (_cache[2] = ($event) => (choseSigninMethod('link')))
                                }),
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                    class: "btn-filled q-my-sm",
                                    "no-caps": "",
                                    icon: "lock_reset",
                                    label: "Forgot password",
                                    onClick: choseForgotPassword
                                }),
                                (debugging.value)
                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_btn, {
                                        key: 1,
                                        class: "q-my-sm",
                                        "no-caps": "",
                                        color: "amber-9",
                                        label: "Request signup link",
                                        onClick: testRequestAuthLink
                                    }))
                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_separator, { class: "full-width q-my-sm" }),
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                    class: "btn-filled negative q-my-sm",
                                    "no-caps": "",
                                    label: "Back",
                                    onClick: cancelSigninMethodChoice
                                })
                            ])
                        ]),
                        _: 1
                    }, 8, ["name"]),
                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_carousel_slide, {
                        name: SIGNIN_COMP_SLIDE.REGISTRATION_METHOD_CHOICE,
                        class: "fit column flex-center"
                    }, {
                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_13, [
                                _cache[32] || (_cache[32] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-center text-h4" }, "Sign up", -1)),
                                _cache[33] || (_cache[33] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-body1" }, "To sign up to Manakyun, choose one of the following:", -1)),
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                    class: "btn-filled q-my-sm",
                                    "no-caps": "",
                                    icon: "password",
                                    label: "Create an account password",
                                    onClick: _cache[3] || (_cache[3] = ($event) => (chooseSignupMethod('password')))
                                }),
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                    class: "btn-filled q-my-sm",
                                    "no-caps": "",
                                    icon: "send",
                                    label: "Passwordless sign-up link",
                                    onClick: _cache[4] || (_cache[4] = ($event) => (chooseSignupMethod('link')))
                                }),
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_separator, { class: "full-width q-mt-lg q-mb-md" }),
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                    class: "btn-filled negative",
                                    "no-caps": "",
                                    label: "Cancel",
                                    onClick: cancelSignupMethodChoice
                                })
                            ])
                        ]),
                        _: 1
                    }, 8, ["name"]),
                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_carousel_slide, {
                        name: SIGNIN_COMP_SLIDE.PASSWORD_INPUT,
                        class: "fit column flex-center"
                    }, {
                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_form, {
                                class: "full-width",
                                onSubmit: passwordEntered
                            }, {
                                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                    (authType.value === 'signup')
                                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_14, [
                                            _cache[34] || (_cache[34] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-center text-h4" }, "Create a password", -1)),
                                            _cache[35] || (_cache[35] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-center text-body1" }, "Create a password for your new account", -1)),
                                            (0,runtime_core_esm_bundler/* createVNode */.bF)((0,reactivity_esm_bundler/* unref */.R1)(QInput/* default */.A), {
                                                class: "q-mb-sm",
                                                outlined: "",
                                                type: passwordInputType.value,
                                                for: "password",
                                                modelValue: (0,reactivity_esm_bundler/* unref */.R1)(password1),
                                                "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => ((0,reactivity_esm_bundler/* isRef */.i9)(password1) ? (password1).value = $event : null)),
                                                placeholder: "Create password...",
                                                onClick: _cache[7] || (_cache[7] = ($event) => (passwordInputType.value = passwordInputType.value === 'password' ? 'text' : 'password')),
                                                hint: passwordInputHint.value
                                            }, {
                                                append: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                                        round: "",
                                                        flat: "",
                                                        icon: passwordInputType.value === 'password' ? 'visibility' : 'visibility_off',
                                                        onClick: _cache[5] || (_cache[5] = ($event) => (passwordInputType.value = passwordInputType.value === 'password' ? 'text' : 'password'))
                                                    }, null, 8, ["icon"])
                                                ]),
                                                _: 1
                                            }, 8, ["type", "modelValue", "hint"])
                                        ]))
                                        : (authType.value === 'reset_password' && authLinkVisited.value)
                                            ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_15, [
                                                _cache[36] || (_cache[36] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-center text-h4" }, "Email successfully verified", -1)),
                                                _cache[37] || (_cache[37] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-body1 q-my-sm" }, "Please create a new password:", -1)),
                                                (0,runtime_core_esm_bundler/* createVNode */.bF)((0,reactivity_esm_bundler/* unref */.R1)(QInput/* default */.A), {
                                                    class: "q-my-sm full-width",
                                                    outlined: "",
                                                    type: passwordInputType.value,
                                                    modelValue: (0,reactivity_esm_bundler/* unref */.R1)(password1),
                                                    "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => ((0,reactivity_esm_bundler/* isRef */.i9)(password1) ? (password1).value = $event : null)),
                                                    for: "password",
                                                    placeholder: "Enter new password...",
                                                    hint: passwordInputHint.value
                                                }, {
                                                    append: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                                            round: "",
                                                            flat: "",
                                                            icon: passwordInputType.value === 'password' ? 'visibility' : 'visibility_off',
                                                            onClick: _cache[8] || (_cache[8] = ($event) => (passwordInputType.value = passwordInputType.value === 'password' ? 'text' : 'password'))
                                                        }, null, 8, ["icon"])
                                                    ]),
                                                    _: 1
                                                }, 8, ["type", "modelValue", "hint"])
                                            ]))
                                            : ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_16, [
                                                _cache[38] || (_cache[38] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-center text-h4" }, "Sign in with your password", -1)),
                                                (0,runtime_core_esm_bundler/* createVNode */.bF)((0,reactivity_esm_bundler/* unref */.R1)(QInput/* default */.A), {
                                                    class: "q-my-sm",
                                                    outlined: "",
                                                    type: passwordInputType.value,
                                                    modelValue: (0,reactivity_esm_bundler/* unref */.R1)(password1),
                                                    "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => ((0,reactivity_esm_bundler/* isRef */.i9)(password1) ? (password1).value = $event : null)),
                                                    for: "password",
                                                    placeholder: "Enter your password...",
                                                    hint: passwordInputHint.value
                                                }, {
                                                    append: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                                            round: "",
                                                            flat: "",
                                                            icon: passwordInputType.value === 'password' ? 'visibility' : 'visibility_off',
                                                            onClick: _cache[10] || (_cache[10] = ($event) => (passwordInputType.value = passwordInputType.value === 'password' ? 'text' : 'password'))
                                                        }, null, 8, ["icon"])
                                                    ]),
                                                    _: 1
                                                }, 8, ["type", "modelValue", "hint"]),
                                                (authMessage.value)
                                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_banner, {
                                                        key: 0,
                                                        "inline-actions": "",
                                                        class: "text-white bg-orange q-my-sm"
                                                    }, {
                                                        action: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                                                flat: "",
                                                                color: "white",
                                                                label: "Close",
                                                                onClick: _cache[12] || (_cache[12] = ($event) => (authMessage.value = false))
                                                            })
                                                        ]),
                                                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                                            (0,runtime_core_esm_bundler/* createTextVNode */.eW)((0,shared_esm_bundler/* toDisplayString */.v_)((0,reactivity_esm_bundler/* unref */.R1)($i18n).t('SigninComponent.notifications.password.failed')) + " ", 1)
                                                        ]),
                                                        _: 1
                                                    }))
                                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                                            ])),
                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_17, [
                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_18, [
                                            (authType.value !== 'reset_password' && failedPasswordAttempts.value > 0)
                                                ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_btn, {
                                                    key: 0,
                                                    class: "btn-filled",
                                                    "no-caps": "",
                                                    icon: "lock_reset",
                                                    label: "Forgot Password",
                                                    onClick: choseForgotPassword
                                                }))
                                                : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                                class: "btn-filled",
                                                "no-caps": "",
                                                label: "Next",
                                                loading: loading.value,
                                                onClick: passwordEntered
                                            }, null, 8, ["loading"])
                                        ]),
                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_separator, { class: "full-width q-my-md" }),
                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_19, [
                                            (authType.value === 'reset_password' && authLinkVisited.value)
                                                ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_btn, {
                                                    key: 0,
                                                    class: "btn-filled negative",
                                                    "no-caps": "",
                                                    label: "Cancel",
                                                    onClick: cancelPasswordInput
                                                }))
                                                : ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_btn, {
                                                    key: 1,
                                                    class: "btn-filled negative",
                                                    "no-caps": "",
                                                    label: "Back",
                                                    onClick: cancelPasswordInput
                                                }))
                                        ]),
                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                            class: "q-my-sm",
                                            flat: "",
                                            outline: "",
                                            color: "primary",
                                            icon: "help_outline",
                                            label: "Help"
                                        })
                                    ])
                                ]),
                                _: 1
                            })
                        ]),
                        _: 1
                    }, 8, ["name"]),
                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_carousel_slide, {
                        name: SIGNIN_COMP_SLIDE.PASSWORDLESS_SIGNUP_EXPLANATION,
                        class: "fit column flex-center"
                    }, {
                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                            _cache[39] || (_cache[39] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-center text-h4" }, "Passwordless sign-up link", -1)),
                            _cache[40] || (_cache[40] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-body1" }, "We will send a sign-up link to your email. Click the link to sign-up. No password needed.", -1)),
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                class: "btn-filled q-my-sm",
                                "no-caps": "",
                                icon: "send",
                                label: "Send sign-up link",
                                onClick: requestAuthLink,
                                loading: requestingAuthLinkLoading.value
                            }, null, 8, ["loading"]),
                            _cache[41] || (_cache[41] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-body1 q-my-sm" }, [
                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("a", { href: "" }, "How does passwordless sign up/sign in work?")
                            ], -1)),
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_separator, { class: "full-width q-my-sm" }),
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                class: "btn-filled negative q-my-sm",
                                "no-caps": "",
                                label: "Back",
                                onClick: _cache[13] || (_cache[13] = ($event) => (slide.value = SIGNIN_COMP_SLIDE.REGISTRATION_METHOD_CHOICE))
                            })
                        ]),
                        _: 1
                    }, 8, ["name"]),
                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_carousel_slide, {
                        name: SIGNIN_COMP_SLIDE.PASSWORDLESS_SIGNIN_EXPLANATION,
                        class: "fit column flex-center"
                    }, {
                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                            _cache[42] || (_cache[42] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-center text-h4" }, "Passwordless sign-in link", -1)),
                            _cache[43] || (_cache[43] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-body1" }, "We will send a sign-in link to your email. Click the link to sign-in. No password needed.", -1)),
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                class: "btn-filled q-my-sm",
                                "no-caps": "",
                                icon: "send",
                                label: "Send sign-in link",
                                onClick: requestAuthLink,
                                loading: requestingAuthLinkLoading.value
                            }, null, 8, ["loading"]),
                            _cache[44] || (_cache[44] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-body1 q-my-sm" }, [
                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("a", { href: "" }, "How does passwordless sign up/sign in work?")
                            ], -1)),
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_separator, { class: "full-width q-my-sm" }),
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                class: "btn-filled negative q-my-sm",
                                "no-caps": "",
                                label: "Back",
                                onClick: _cache[14] || (_cache[14] = ($event) => (slide.value = SIGNIN_COMP_SLIDE.SIGNIN_METHOD_CHOICE))
                            })
                        ]),
                        _: 1
                    }, 8, ["name"]),
                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_carousel_slide, {
                        name: SIGNIN_COMP_SLIDE.EMAIL_VERIFICATION,
                        class: "fit column flex-center"
                    }, {
                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                            _cache[46] || (_cache[46] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-center text-h5" }, "Password reset", -1)),
                            _cache[47] || (_cache[47] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "q-mb-sm q-mt-none text-body1" }, "To reset your password, we need to verify your email first. We will send a verification link to the following email:", -1)),
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_form, {
                                class: "column flex-center full-width",
                                onSubmit: requestAuthLink
                            }, {
                                default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                    (0,runtime_core_esm_bundler/* createVNode */.bF)((0,reactivity_esm_bundler/* unref */.R1)(QInput/* default */.A), {
                                        class: "full-width q-my-sm",
                                        for: "email",
                                        outlined: "",
                                        type: "email",
                                        modelValue: (0,reactivity_esm_bundler/* unref */.R1)(email),
                                        "onUpdate:modelValue": _cache[15] || (_cache[15] = ($event) => ((0,reactivity_esm_bundler/* isRef */.i9)(email) ? (email).value = $event : null)),
                                        placeholder: "Enter your email...",
                                        hint: emailInputHint.value
                                    }, null, 8, ["modelValue", "hint"]),
                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                        class: "btn-filled q-my-sm",
                                        disable: !(0,reactivity_esm_bundler/* unref */.R1)(helpers/* isValidEmail */.B9)((0,reactivity_esm_bundler/* unref */.R1)(email)),
                                        "no-caps": "",
                                        icon: "send",
                                        label: "Send verification link",
                                        onClick: requestAuthLink,
                                        loading: requestingAuthLinkLoading.value
                                    }, {
                                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                                            (!(0,reactivity_esm_bundler/* unref */.R1)(helpers/* isValidEmail */.B9)((0,reactivity_esm_bundler/* unref */.R1)(email)))
                                                ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_tooltip, {
                                                    key: 0,
                                                    delay: (0,reactivity_esm_bundler/* unref */.R1)(applicationSettings/* TOOLTIP_DELAY */.w3)
                                                }, {
                                                    default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => _cache[45] || (_cache[45] = [
                                                        (0,runtime_core_esm_bundler/* createTextVNode */.eW)("Enter a valid email address to continue.")
                                                    ])),
                                                    _: 1
                                                }, 8, ["delay"]))
                                                : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                                        ]),
                                        _: 1
                                    }, 8, ["disable", "loading"]),
                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_separator, { class: "full-width q-my-sm" }),
                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                        class: "btn-filled negative q-my-sm",
                                        label: "Cancel",
                                        onClick: cancelEmailVerification
                                    }),
                                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                        class: "q-my-sm",
                                        flat: "",
                                        outlined: "",
                                        icon: "help",
                                        label: "help"
                                    })
                                ]),
                                _: 1
                            })
                        ]),
                        _: 1
                    }, 8, ["name"]),
                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_carousel_slide, {
                        name: SIGNIN_COMP_SLIDE.CAPTCHA,
                        class: "fit column flex-center"
                    }, {
                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                            _cache[48] || (_cache[48] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-center text-h5" }, "Let us know you're human", -1)),
                            _cache[49] || (_cache[49] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-body1" }, "Before continuing, please let us know that you're not a robot.", -1)),
                            _cache[50] || (_cache[50] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", {
                                class: "row justify-center items-center full-width",
                                style: { "height": "80px" }
                            }, null, -1)),
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_linear_progress, {
                                class: (0,shared_esm_bundler/* normalizeClass */.C4)([{ 'invisible': !requestingAuthLinkLoading.value }, "q-my-md"]),
                                indeterminate: ""
                            }, null, 8, ["class"]),
                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_20, [
                                (showCaptchaSkipButton.value)
                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_btn, {
                                        key: 0,
                                        class: "q-my-sm",
                                        label: "Skip captcha",
                                        color: "amber-9",
                                        onClick: _cache[16] || (_cache[16] = ($event) => (captchaSubmitted('')))
                                    }))
                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                    label: "Back",
                                    class: "btn-filled negative q-my-sm",
                                    onClick: cancelCaptcha
                                })
                            ])
                        ]),
                        _: 1
                    }, 8, ["name"]),
                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_carousel_slide, {
                        name: SIGNIN_COMP_SLIDE.AWAIT_AUTH_LINK_VISIT,
                        class: "fit column flex-center"
                    }, {
                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => {
                            var _a, _b;
                            return [
                                (authLinkFailed.value)
                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_21, [
                                        (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, {
                                            name: "error_outline",
                                            color: "red",
                                            size: "2rem"
                                        }),
                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", _hoisted_22, (0,shared_esm_bundler/* toDisplayString */.v_)(authLinkFailuredMessage.value), 1)
                                    ]))
                                    : (authLinkExpired.value)
                                        ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_23, [
                                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_icon, {
                                                name: "error_outline",
                                                color: "red",
                                                size: "2rem"
                                            }),
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", _hoisted_24, (0,shared_esm_bundler/* toDisplayString */.v_)(authLinkExpiredMessage.value), 1)
                                        ]))
                                        : ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_25, [
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", _hoisted_26, (0,shared_esm_bundler/* toDisplayString */.v_)(authLinkInstructions.value), 1),
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_27, [
                                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_spinner_ball, {
                                                    color: "primary",
                                                    size: "2.5em",
                                                    thickness: 3
                                                }),
                                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", _hoisted_28, (0,shared_esm_bundler/* toDisplayString */.v_)(authLinkStatusMessage.value), 1)
                                            ])
                                        ])),
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                    class: "btn-filled q-mb-sm q-mt-md",
                                    "no-caps": "",
                                    disable: attemptingAuthLink.value,
                                    icon: "send",
                                    label: `Send another ${authType.value === 'signup' ? 'sign-up' : 'sign-in'} link`,
                                    loading: requestingAuthLinkLoading.value,
                                    onClick: requestAuthLink
                                }, null, 8, ["disable", "label", "loading"]),
                                (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", _hoisted_29, [
                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("a", _hoisted_30, (0,shared_esm_bundler/* toDisplayString */.v_)(authHelpLinkMessage.value), 1)
                                ]),
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_separator, { class: "full-width q-my-sm" }),
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                    class: "btn-filled negative",
                                    "no-caps": "",
                                    label: "Cancel",
                                    onClick: cancelLoginLink
                                }),
                                (debugging.value && ((_a = authLink.value) === null || _a === void 0 ? void 0 : _a.link_token))
                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_btn, {
                                        key: 3,
                                        class: "q-my-sm",
                                        "no-caps": "",
                                        color: "amber-9",
                                        label: "Open Link",
                                        href: authLinkURL.value,
                                        target: "_blank"
                                    }, null, 8, ["href"]))
                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                                (debugging.value && ((_b = authLink.value) === null || _b === void 0 ? void 0 : _b.link_token))
                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_btn, {
                                        key: 4,
                                        class: "",
                                        "no-caps": "",
                                        color: "amber-9",
                                        label: "Copy Link",
                                        onClick: _cache[17] || (_cache[17] = ($event) => ((0,reactivity_esm_bundler/* unref */.R1)(helpers/* copyTextToClipboard */.eM)((0,reactivity_esm_bundler/* unref */.R1)(appAPI).concat(authLinkURL.value))))
                                    }))
                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                            ];
                        }),
                        _: 1
                    }, 8, ["name"]),
                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_carousel_slide, {
                        name: SIGNIN_COMP_SLIDE.SOCIAL_AUTH_PENDING,
                        class: "fit column flex-center"
                    }, {
                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_31, [
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_spinner_cube, {
                                    color: "primary",
                                    size: "4em"
                                })
                            ]),
                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", _hoisted_32, (0,shared_esm_bundler/* toDisplayString */.v_)(socialAuthPendingMessage.value), 1)
                        ]),
                        _: 1
                    }, 8, ["name"]),
                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_carousel_slide, {
                        name: SIGNIN_COMP_SLIDE.AUTHENTICATED,
                        class: "fit column flex-center"
                    }, {
                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_33, [
                                (showCheckMark.value)
                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("svg", _hoisted_34, _cache[51] || (_cache[51] = [
                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("g", {
                                            fill: "none",
                                            stroke: "currentColor",
                                            "stroke-width": "2"
                                        }, [
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("circle", {
                                                class: "semi-transparent",
                                                fill: "currentColor",
                                                opacity: "0.15",
                                                cx: "107",
                                                cy: "107",
                                                r: "72"
                                            }),
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("circle", {
                                                class: "colored",
                                                fill: "currentColor",
                                                cx: "107",
                                                cy: "107",
                                                r: "72",
                                                opacity: "0.8"
                                            }),
                                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("polyline", {
                                                stroke: "#fff",
                                                "stroke-width": "10",
                                                points: "73.5,107.8 93.7,127.9 142.2,79.4",
                                                style: { "stroke-dasharray": "50%, 50%", "stroke-dashoffset": "100%" }
                                            })
                                        ], -1)
                                    ])))
                                    : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true)
                            ]),
                            (authType.value === 'reset_password')
                                ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_35, _cache[52] || (_cache[52] = [
                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-center q-mb-sm text-h4" }, "Your password has been changed.", -1),
                                    (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-center q-my-sm text-body1" }, "And we've also signed you in.", -1)
                                ])))
                                : (authType.value === 'signup')
                                    ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_36, _cache[53] || (_cache[53] = [
                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-center q-mb-sm text-h4" }, "Registration complete.", -1),
                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-center q-my-sm text-body1" }, "And you are signed in.", -1)
                                    ])))
                                    : ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", _hoisted_37, _cache[54] || (_cache[54] = [
                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-center q-mb-sm text-h4" }, "Sign in complete", -1),
                                        (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-center q-my-sm text-body1" }, "You are now signed in.", -1)
                                    ]))),
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                class: "btn-filled q-my-sm",
                                "no-caps": "",
                                label: "Continue to Manakyun",
                                onClick: _cache[18] || (_cache[18] = ($event) => ((0,reactivity_esm_bundler/* unref */.R1)(router).push({ name: 'home' })))
                            }),
                            (debugging.value)
                                ? ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createBlock */.Wv)(_component_q_btn, {
                                    key: 3,
                                    class: "q-my-sm",
                                    "no-caps": "",
                                    color: "amber-9",
                                    label: "Attempt authlink again",
                                    onClick: onAuthLinkVisited
                                }))
                                : (0,runtime_core_esm_bundler/* createCommentVNode */.Q3)("", true),
                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_38, [
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                    flat: "",
                                    "no-caps": "",
                                    label: "Quick Start Guide",
                                    color: "primary"
                                }),
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                    flat: "",
                                    "no-caps": "",
                                    label: "Account Settings",
                                    color: "primary"
                                }),
                                (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                    flat: "",
                                    "no-caps": "",
                                    label: "Help",
                                    color: "primary"
                                })
                            ])
                        ]),
                        _: 1
                    }, 8, ["name"]),
                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_carousel_slide, {
                        name: SIGNIN_COMP_SLIDE.ERROR,
                        class: "fit column flex-center"
                    }, {
                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                            _cache[55] || (_cache[55] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-h5" }, "Something went wrong.", -1)),
                            (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", _hoisted_39, (0,shared_esm_bundler/* toDisplayString */.v_)(authErrorMessage.value), 1),
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                class: "btn-filled negative q-my-sm",
                                "no-caps": "",
                                flat: "",
                                label: "Go Back",
                                onClick: resetForm
                            })
                        ]),
                        _: 1
                    }, 8, ["name"]),
                    (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_carousel_slide, {
                        name: SIGNIN_COMP_SLIDE.ALREADY_SIGNED_IN,
                        class: "fit column flex-center"
                    }, {
                        default: (0,runtime_core_esm_bundler/* withCtx */.k6)(() => [
                            _cache[56] || (_cache[56] = (0,runtime_core_esm_bundler/* createElementVNode */.Lk)("p", { class: "text-h5" }, "You are already signed in.", -1)),
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                class: "btn-filled negative q-my-sm",
                                "no-caps": "",
                                flat: "",
                                label: "Sign out",
                                onClick: _cache[19] || (_cache[19] = ($event) => ((0,reactivity_esm_bundler/* unref */.R1)(router).push({ name: 'signout' })))
                            }),
                            (0,runtime_core_esm_bundler/* createVNode */.bF)(_component_q_btn, {
                                class: "btn-filled q-my-sm",
                                "no-caps": "",
                                label: "Continue to Manakyun",
                                onClick: _cache[20] || (_cache[20] = ($event) => ((0,reactivity_esm_bundler/* unref */.R1)(router).push({ name: 'home' })))
                            })
                        ]),
                        _: 1
                    }, 8, ["name"])
                ]),
                _: 1
            }, 8, ["modelValue"]));
        };
    }
}));

;// ./src/components/auth/SigninComponent.vue?vue&type=script&setup=true&lang=ts
 
// EXTERNAL MODULE: ./node_modules/vue-loader/dist/exportHelper.js
var exportHelper = __webpack_require__(12807);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/carousel/QCarousel.js
var QCarousel = __webpack_require__(49652);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/carousel/QCarouselSlide.js
var QCarouselSlide = __webpack_require__(8951);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/spinner/QSpinnerCube.js
var QSpinnerCube = __webpack_require__(72363);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/form/QForm.js
var QForm = __webpack_require__(49200);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/btn/QBtn.js
var QBtn = __webpack_require__(56384);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/separator/QSeparator.js
var QSeparator = __webpack_require__(10386);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/banner/QBanner.js
var QBanner = __webpack_require__(46868);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/tooltip/QTooltip.js
var QTooltip = __webpack_require__(97410);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/linear-progress/QLinearProgress.js
var QLinearProgress = __webpack_require__(35859);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/icon/QIcon.js
var QIcon = __webpack_require__(50492);
// EXTERNAL MODULE: ./node_modules/quasar/src/components/spinner/QSpinnerBall.js
var QSpinnerBall = __webpack_require__(87175);
// EXTERNAL MODULE: ./node_modules/@quasar/app-webpack/lib/webpack/runtime.auto-import.js
var runtime_auto_import = __webpack_require__(98582);
var runtime_auto_import_default = /*#__PURE__*/__webpack_require__.n(runtime_auto_import);
;// ./src/components/auth/SigninComponent.vue



;


const __exports__ = /*#__PURE__*/(0,exportHelper/* default */.A)(SigninComponentvue_type_script_setup_true_lang_ts, [['__scopeId',"data-v-34e26399"]])

/* harmony default export */ const SigninComponent = (__exports__);
;












runtime_auto_import_default()(SigninComponentvue_type_script_setup_true_lang_ts, 'components', {QCarousel: QCarousel/* default */.A,QCarouselSlide: QCarouselSlide/* default */.A,QSpinnerCube: QSpinnerCube/* default */.A,QForm: QForm/* default */.A,QInput: QInput/* default */.A,QBtn: QBtn/* default */.A,QSeparator: QSeparator/* default */.A,QBanner: QBanner/* default */.A,QTooltip: QTooltip/* default */.A,QLinearProgress: QLinearProgress/* default */.A,QIcon: QIcon/* default */.A,QSpinnerBall: QSpinnerBall/* default */.A});

;// ./node_modules/@quasar/app-webpack/lib/webpack/loader.js.transform-quasar-imports.js!./node_modules/ts-loader/index.js??clonedRuleSet-3.use[0]!./node_modules/@quasar/app-webpack/lib/webpack/loader.vue.auto-import-quasar.js??ruleSet[0].use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[1]!./src/pages/auth/SigninPage.vue?vue&type=script&setup=true&lang=ts



// import { useRouter } from 'vue-router'
// import { useGlobalStore } from '@/stores/global-store'
// import { storeToRefs } from 'pinia'
// import { rxref2, minDelayPiped } from '@/helpers/helpers'
// import { take } from 'rxjs'

// const router = useRouter()
// const globalStore = useGlobalStore()
// const { appState } = storeToRefs(globalStore)
/* harmony default export */ const SigninPagevue_type_script_setup_true_lang_ts = (/*@__PURE__*/(0,runtime_core_esm_bundler/* defineComponent */.pM)({
    __name: 'SigninPage',
    setup(__props) {
        const $q = (0,use_quasar/* default */.A)();
        /*
        const initAuthCheckFinishedWatcher = watch(() => appState.value.initAuthCheckFinished, () => {
          if (appState.value.userIsAuthed) {
            onSignIn()
            initAuthCheckFinishedWatcher()
          }
        }, { immediate: true })
        */
        /*
        const userIsAuthedWatcher = watch(() => appState.value.userIsAuthed, () => {
          if (appState.value.userIsAuthed) {
            onSignIn()
            userIsAuthedWatcher()
          }
        }, { immediate: true })
        */
        /*
        // this works
        const authCheckSub = rxref2(() => appState.value.userIsAuthed).pipe(minDelayPiped(600), take(1)).subscribe({
          complete: () => {
            onSignIn()
            authCheckSub.unsubscribe()
          }
        })
        */
        return (_ctx, _cache) => {
            return ((0,runtime_core_esm_bundler/* openBlock */.uX)(), (0,runtime_core_esm_bundler/* createElementBlock */.CE)("div", {
                class: (0,shared_esm_bundler/* normalizeClass */.C4)(["fit column items-center justify-center", { 'q-dark': (0,reactivity_esm_bundler/* unref */.R1)($q).dark.isActive }])
            }, [
                (0,runtime_core_esm_bundler/* createVNode */.bF)(SigninComponent)
            ], 2));
        };
    }
}));

;// ./src/pages/auth/SigninPage.vue?vue&type=script&setup=true&lang=ts
 
;// ./src/pages/auth/SigninPage.vue



const SigninPage_exports_ = SigninPagevue_type_script_setup_true_lang_ts;

/* harmony default export */ const SigninPage = (SigninPage_exports_);

/***/ })

}]);
//# sourceMappingURL=576.js.map