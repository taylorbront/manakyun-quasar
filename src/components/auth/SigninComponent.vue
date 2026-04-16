<template>
  <q-carousel
    v-model="slide" transition-prev="slide-right" transition-next="slide-left" animated transition-duration="450" class="signin-carousel height-pagesize" keep-alive>
    <q-carousel-slide :name="SIGNIN_COMP_SLIDE.AUTH_PENDING" class="fit column flex-center">
      <div class="row justify-center full-width"><q-spinner-cube color="primary" size="4em"/></div>
      <p class="text-center text-h5">Verifying your sign-in status...</p>
    </q-carousel-slide>
    <q-carousel-slide :name="SIGNIN_COMP_SLIDE.WELCOME" class="fit column flex-center">
      <p class="text-center text-h3 q-mb-md">Sign in/up</p>
      <q-form class="full-width" @submit="submitEmail">
        <p class="text-center text-body1">Enter your email address to continue</p>
        <q-input class="q-mb-md" for="email" outlined type="email" v-model="email" placeholder="Enter your email..." :hint="emailInputHint" clearable/>
        <div class="column justify-center items-center">
          <q-btn class="btn-filled q-my-sm" no-caps label="Next" :loading="loading" type="submit"/>
        </div>
        <div class="full-width row justify-center items-center q-my-sm">
          <q-separator style="flex-grow: 1;" :dark="$q.dark.isActive" /><p class="q-my-none q-px-md">OR</p><q-separator style="flex-grow: 1;" :dark="$q.dark.isActive" />
        </div>
      </q-form>
      <div class="column justify-center items-center" style="height: 60px;">
          <div v-if="$q.platform.is.electron" class="q-my-sm">
            <button class="gsi-material-button" @click="startGoogleSignin">
              <div class="gsi-material-button-state"></div>
              <div class="gsi-material-button-content-wrapper">
                <div class="gsi-material-button-icon">
                  <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" xmlns:xlink="http://www.w3.org/1999/xlink" style="display: block;">
                    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                    <path fill="none" d="M0 0h48v48H0z"></path>
                  </svg>
                </div>
                <span class="gsi-material-button-contents">Continue with Google</span>
                <span style="display: none;">Continue with Google</span>
              </div>
            </button>
          </div>
          <div v-else-if="$q.platform.is.android" class="q-my-sm">

          </div>
          <div v-else class="q-my-sm">
            <!-- https://developers.google.com/identity/gsi/web/guides/personalized-button -->
            <!-- https://developers.google.com/identity/branding-guidelines -->
            <div id="g_id_onload"
                :data-client_id="googleWebClientId"
                data-callback="onGoogleJWTReceived"
                data-auto_prompt="false">
            </div>
            <div class="g_id_signin"
                data-type="standard"
                data-size="large"
                data-theme="outline"
                data-text="sign_in_with"
                data-shape="rectangular"
                data-logo_alignment="left">
            </div>
          </div>
        </div>
    </q-carousel-slide>
    <q-carousel-slide :name="SIGNIN_COMP_SLIDE.SIGNIN_METHOD_CHOICE" class="fit column flex-center">
      <div class="column justify-center items-center">
        <p class="text-center text-h4">Sign into your account</p>
        <q-btn v-if="userHasPassword" class="btn-filled q-my-sm" no-caps icon="password" label="With password" @click="choseSigninMethod('password')"/>
        <q-btn class="btn-filled q-my-sm" no-caps icon="send" label="With sign-in link" @click="choseSigninMethod('link')"/>
        <q-btn class="btn-filled q-my-sm" no-caps icon="lock_reset" label="Forgot password" @click="choseForgotPassword"/>
        <q-btn v-if="debugging" class="q-my-sm" no-caps color="amber-9" label="Request signup link" @click="testRequestAuthLink" />
        <q-separator class="full-width q-my-sm"/>
        <q-btn class="btn-filled negative q-my-sm" no-caps label="Back" @click="cancelSigninMethodChoice"/>
      </div>
    </q-carousel-slide>
    <q-carousel-slide :name="SIGNIN_COMP_SLIDE.REGISTRATION_METHOD_CHOICE" class="fit column flex-center">
      <div class="column flex-center">
        <p class="text-center text-h4">Sign up</p>
        <p class="text-body1">To sign up to Manakyun, choose one of the following:</p>
        <q-btn class="btn-filled q-my-sm" no-caps icon="password" label="Create an account password" @click="chooseSignupMethod('password')"/>
        <q-btn class="btn-filled q-my-sm" no-caps icon="send" label="Passwordless sign-up link" @click="chooseSignupMethod('link')"/>
        <q-separator class="full-width q-mt-lg q-mb-md"/>
        <q-btn class="btn-filled negative" no-caps label="Cancel" @click="cancelSignupMethodChoice"/>
      </div>
    </q-carousel-slide>
    <q-carousel-slide :name="SIGNIN_COMP_SLIDE.PASSWORD_INPUT" class="fit column flex-center">
      <q-form class="full-width" @submit="passwordEntered">
        <div v-if="authType === 'signup'" class="column full-width">
          <p class="text-center text-h4">Create a password</p>
          <p class="text-center text-body1">Create a password for your new account</p>
          <q-input class="q-mb-sm" outlined :type="passwordInputType" for="password" v-model="password1" placeholder="Create password..."
                @click="passwordInputType = passwordInputType === 'password' ? 'text' : 'password'" :hint="passwordInputHint" >
            <template v-slot:append>
              <q-btn round flat :icon="passwordInputType === 'password' ? 'visibility' : 'visibility_off'" @click="passwordInputType = passwordInputType === 'password' ? 'text' : 'password'"></q-btn>
            </template>
          </q-input>
        </div>
        <div v-else-if="authType === 'reset_password' && authLinkVisited" class="column">
          <p class="text-center text-h4">Email successfully verified</p>
          <p class="text-body1 q-my-sm">Please create a new password:</p>
          <!-- <p class="text-body1">Your email has been verified, please create a new password:</p> -->
          <q-input class="q-my-sm full-width" outlined :type="passwordInputType" v-model="password1" for="password" placeholder="Enter new password..." :hint="passwordInputHint">
            <template v-slot:append>
              <q-btn round flat :icon="passwordInputType === 'password' ? 'visibility' : 'visibility_off'" @click="passwordInputType = passwordInputType === 'password' ? 'text' : 'password'"></q-btn>
            </template>
          </q-input>
        </div>
        <div v-else class="column full-width">
          <p class="text-center text-h4">Sign in with your password</p>
          <q-input class="q-my-sm" outlined :type="passwordInputType" v-model="password1" for="password" placeholder="Enter your password..." :hint="passwordInputHint">
            <template v-slot:append>
              <q-btn round flat :icon="passwordInputType === 'password' ? 'visibility' : 'visibility_off'" @click="passwordInputType = passwordInputType === 'password' ? 'text' : 'password'"></q-btn>
            </template>
          </q-input>
          <q-banner v-if="authMessage" inline-actions class="text-white bg-orange q-my-sm">
            {{ $i18n.t('SigninComponent.notifications.password.failed') }}
            <template v-slot:action>
              <q-btn flat color="white" label="Close" @click="authMessage = false"/>
            </template>
          </q-banner>
        </div>
        <div class="column q-my-sm flex-center">
          <div class="row justify-around items-center full-width">
            <q-btn v-if="authType !== 'reset_password' && failedPasswordAttempts > 0" class="btn-filled" no-caps icon="lock_reset" label="Forgot Password" @click="choseForgotPassword"/>
            <q-btn class="btn-filled" no-caps label="Next" :loading="loading" @click="passwordEntered" />
          </div>
          <q-separator class="full-width q-my-md"/>
          <div class="row justify-around items-center">
            <q-btn v-if="authType === 'reset_password' && authLinkVisited" class="btn-filled negative" no-caps label="Cancel" @click="cancelPasswordInput"/>
            <q-btn v-else class="btn-filled negative" no-caps label="Back" @click="cancelPasswordInput"/>
          </div>
          <q-btn class="q-my-sm" flat outline color="primary" icon="help_outline" label="Help"/>
        </div>
      </q-form>
    </q-carousel-slide>
    <q-carousel-slide :name="SIGNIN_COMP_SLIDE.PASSWORDLESS_SIGNUP_EXPLANATION" class="fit column flex-center">
      <p class="text-center text-h4">Passwordless sign-up link</p>
      <p class="text-body1">We will send a sign-up link to your email. Click the link to sign-up. No password needed.</p>
      <q-btn class="btn-filled q-my-sm" no-caps icon="send" label="Send sign-up link" @click="requestAuthLink" :loading="requestingAuthLinkLoading"/>
      <p class="text-body1 q-my-sm"><a href="">How does passwordless sign up/sign in work?</a></p>
      <q-separator class="full-width q-my-sm"/>
      <q-btn class="btn-filled negative q-my-sm" no-caps label="Back" @click="slide = SIGNIN_COMP_SLIDE.REGISTRATION_METHOD_CHOICE"/>
    </q-carousel-slide>
    <q-carousel-slide :name="SIGNIN_COMP_SLIDE.PASSWORDLESS_SIGNIN_EXPLANATION" class="fit column flex-center">
      <p class="text-center text-h4">Passwordless sign-in link</p>
      <p class="text-body1">We will send a sign-in link to your email. Click the link to sign-in. No password needed.</p>
      <q-btn class="btn-filled q-my-sm" no-caps icon="send" label="Send sign-in link" @click="requestAuthLink" :loading="requestingAuthLinkLoading"/>
      <p class="text-body1 q-my-sm"><a href="">How does passwordless sign up/sign in work?</a></p>
      <q-separator class="full-width q-my-sm"/>
      <q-btn class="btn-filled negative q-my-sm" no-caps label="Back" @click="slide = SIGNIN_COMP_SLIDE.SIGNIN_METHOD_CHOICE"/>
    </q-carousel-slide>
    <q-carousel-slide :name="SIGNIN_COMP_SLIDE.EMAIL_VERIFICATION" class="fit column flex-center">
      <p class="text-center text-h5">Password reset</p>
      <p class="q-mb-sm q-mt-none text-body1">To reset your password, we need to verify your email first. We will send a verification link to the following email:</p>
      <q-form class="column flex-center full-width" @submit="requestAuthLink">
        <q-input class="full-width q-my-sm" for="email" outlined type="email" v-model="email" placeholder="Enter your email..." :hint="emailInputHint"/>
        <q-btn class="btn-filled q-my-sm" :disable="!isValidEmail(email)" no-caps icon="send" label="Send verification link" @click="requestAuthLink" :loading="requestingAuthLinkLoading">
          <q-tooltip v-if="!isValidEmail(email)" :delay="TOOLTIP_DELAY">Enter a valid email address to continue.</q-tooltip>
        </q-btn>
        <q-separator class="full-width q-my-sm"/>
        <q-btn class="btn-filled negative q-my-sm" label="Cancel" @click="cancelEmailVerification"/>
        <q-btn class="q-my-sm" flat outlined icon="help" label="help"/>
      </q-form>
    </q-carousel-slide>
    <q-carousel-slide :name="SIGNIN_COMP_SLIDE.CAPTCHA" class="fit column flex-center">
      <p class="text-center text-h5">Let us know you're human</p>
      <p class="text-body1">Before continuing, please let us know that you're not a robot.</p>
      <div class="row justify-center items-center full-width" style="height: 80px;">
        <!-- <form action="?" method="POST">
          <div class="g-recaptcha" data-sitekey="6LfAZrIqAAAAAFGMFhxp_hU0jLfdTpugU4mUTntJ" data-callback="signinComponentCaptchaSubmitted"
            data-expired-callback="signinComponentCaptchaExpired" :data-theme="$q.dark.isActive ? 'dark' : 'light'"></div>
        </form> -->
      </div>
      <q-linear-progress :class="{'invisible': !requestingAuthLinkLoading}" indeterminate class="q-my-md"/>
      <div class="column justify-around items-center">
        <q-btn v-if="showCaptchaSkipButton" class="q-my-sm" label="Skip captcha" color="amber-9" @click="captchaSubmitted('')"/>
        <q-btn label="Back" class="btn-filled negative q-my-sm" @click="cancelCaptcha"/>
      </div>
    </q-carousel-slide>
    <q-carousel-slide :name="SIGNIN_COMP_SLIDE.AWAIT_AUTH_LINK_VISIT" class="fit column flex-center">
      <div v-if="authLinkFailed" class="row justify-start full-width no-wrap">
        <q-icon name="error_outline" color="red" size="2rem"/>
        <p class="q-mb-md text-body1 q-ml-sm">{{ authLinkFailuredMessage }}</p>
      </div>
      <div v-else-if="authLinkExpired" class="row justify-start full-width no-wrap">
        <q-icon name="error_outline" color="red" size="2rem"/>
        <p class="q-mb-md text-body1 q-ml-sm">{{ authLinkExpiredMessage }}</p>
      </div>
      <div v-else class="column">
        <p class="q-mb-sm text-body1">{{ authLinkInstructions }}</p>
        <div class="row justfiy-start items-center q-mt-sm">
          <q-spinner-ball color="primary" size="2.5em" :thickness="3"/>
          <p class="q-my-sm q-ml-md text-body1">{{ authLinkStatusMessage }}</p>
        </div>
      </div>
      <q-btn class="btn-filled q-mb-sm q-mt-md" no-caps :disable="attemptingAuthLink" icon="send" :label="`Send another ${ authType === 'signup' ? 'sign-up' : 'sign-in' } link`" :loading="requestingAuthLinkLoading" @click="requestAuthLink"/>
      <p class="text-body1 q-my-sm"><a href="">{{ authHelpLinkMessage }}</a></p>
      <q-separator class="full-width q-my-sm"/>
      <q-btn class="btn-filled negative" no-caps label="Cancel" @click="cancelLoginLink"/>
      <q-btn v-if="debugging && authLink?.link_token" class="q-my-sm" no-caps color="amber-9" label="Open Link" :href="authLinkURL" target="_blank" />
      <q-btn v-if="debugging && authLink?.link_token" class="" no-caps color="amber-9" label="Copy Link" @click="copyTextToClipboard(appAPI.concat(authLinkURL))" />
    </q-carousel-slide>
    <q-carousel-slide :name="SIGNIN_COMP_SLIDE.SOCIAL_AUTH_PENDING" class="fit column flex-center">
      <div class="row justify-center full-width"><q-spinner-cube color="primary" size="4em"/></div>
      <p class="text-center text-h5">{{ socialAuthPendingMessage }}</p>
    </q-carousel-slide>
    <q-carousel-slide :name="SIGNIN_COMP_SLIDE.AUTHENTICATED" class="fit column flex-center">
      <div class="row justify-center items-center" style="width: 100px; height: 100px;">
        <svg v-if="showCheckMark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 214 214" class="check-circle">
          <g fill="none" stroke="currentColor" stroke-width="2">
            <circle class="semi-transparent" fill="currentColor" opacity="0.15" cx="107" cy="107" r="72"></circle>
            <circle class="colored" fill="currentColor" cx="107" cy="107" r="72" opacity="0.8"></circle>
            <polyline stroke="#fff" stroke-width="10" points="73.5,107.8 93.7,127.9 142.2,79.4"
              style="stroke-dasharray: 50%, 50%; stroke-dashoffset: 100%"/>
          </g>
        </svg>
      </div>
      <div v-if="authType === 'reset_password'">
        <p class="text-center q-mb-sm text-h4">Your password has been changed.</p>
        <p class="text-center q-my-sm text-body1">And we've also signed you in.</p>
      </div>
      <div v-else-if="authType === 'signup'">
        <p class="text-center q-mb-sm text-h4">Registration complete.</p>
        <p class="text-center q-my-sm text-body1">And you are signed in.</p>
      </div>
      <div v-else>
        <p class="text-center q-mb-sm text-h4">Sign in complete</p>
        <p class="text-center q-my-sm text-body1">You are now signed in.</p>
      </div>
      <q-btn class="btn-filled q-my-sm" no-caps label="Continue to Manakyun" @click="router.push({ name: 'home' })"/>
      <q-btn v-if="debugging" class="q-my-sm" no-caps color="amber-9" label="Attempt authlink again" @click="onAuthLinkVisited" />
      <div class="row justify-center items-center">
        <q-btn flat no-caps label="Quick Start Guide" color="primary"/>
        <q-btn flat no-caps label="Account Settings" color="primary"/>
        <q-btn flat no-caps label="Help" color="primary"/>
      </div>
    </q-carousel-slide>
    <q-carousel-slide :name="SIGNIN_COMP_SLIDE.ERROR" class="fit column flex-center">
      <p class="text-h5">Something went wrong.</p>
      <p class="text-body1">{{ authErrorMessage }}</p>
      <q-btn class="btn-filled negative q-my-sm" no-caps flat label="Go Back" @click="resetForm"/>
      <!-- <q-btn class="btn-filled q-my-sm" no-caps label="Contact us" @click="router.push({ name: 'contact' })"/> -->
    </q-carousel-slide>
    <q-carousel-slide :name="SIGNIN_COMP_SLIDE.ALREADY_SIGNED_IN" class="fit column flex-center">
      <p class="text-h5">You are already signed in.</p>
      <q-btn class="btn-filled negative q-my-sm" no-caps flat label="Sign out" @click="router.push({ name: 'signout' })"/>
      <q-btn class="btn-filled q-my-sm" no-caps label="Continue to Manakyun" @click="router.push({ name: 'home' })"/>
    </q-carousel-slide>
  </q-carousel>
</template>

<script setup lang="ts">
import { inject, ref, nextTick, watch, computed, Ref, onUnmounted } from 'vue'
import { AUTH_SERVICE_KEY, PLATFORM_FINGERPRINT, HTTP_SERVICE_KEY } from '@/services/keys'
import { AuthService } from '@/services/auth/AuthService'
import { HttpService } from '@/services/http/HttpService'
import { gracefulLoad, rxref, isValidEmail, copyTextToClipboard } from '@/helpers/helpers'
import { useI18n } from 'vue-i18n'
import { useGlobalStore } from '@/stores/global-store'
import { storeToRefs } from 'pinia'
import { TOAST_TIMEOUT, PASSWORD_MIN_LENGTH, PASSWORD_MAX_LENGTH, TOOLTIP_DELAY } from '@/applicationSettings'
import { useQuasar, Platform, QInput } from 'quasar'
import { RequiredFields, AuthType, AuthMethod, AuthLinkRequest, AuthLink, Nullable, AuthRequest, GoogleAuthJWT, OauthToken } from '@/types'
import { ROUTES } from '@/router/routes'
import { interval, Subscription, take, debounceTime, timer, concatMap, filter, defer, takeUntil } from 'rxjs'
import { useRouter } from 'vue-router'
// import { Timeout } from 'node:timers'

const enum SIGNIN_COMP_SLIDE {
  AUTH_PENDING = 'auth_pending',
  WELCOME = 'welcome',
  REGISTRATION_METHOD_CHOICE = 'registration_method',
  PASSWORD_INPUT = 'password_input',
  CAPTCHA = 'captcha', // not used
  AWAIT_AUTH_LINK_VISIT = 'login_link',
  SOCIAL_AUTH_PENDING = 'social_auth',
  SIGNIN_METHOD_CHOICE = 'signin_method_choice',
  PASSWORDLESS_SIGNUP_EXPLANATION = 'signup_link_explanation',
  PASSWORDLESS_SIGNIN_EXPLANATION = 'signin_link_explanation',
  AUTHENTICATED = 'authenticated',
  ALREADY_SIGNED_IN = 'already_signed_in',
  EMAIL_VERIFICATION = 'email_verification',
  ERROR = 'error'
}

type InputType = 'text' | 'password'
type SocialAuthServiceName = 'google' | 'facebook' | 'none'

interface CaptchaState {
  expires: number
  token: string
}

const platformFingerprint = inject<string>(PLATFORM_FINGERPRINT)
const authService = inject<AuthService>(AUTH_SERVICE_KEY)
const httpService = inject<HttpService>(HTTP_SERVICE_KEY)
if (!authService) {
  throw new Error('Service [AuthService] is missing')
}
if (!httpService) {
  throw new Error('Service [httpService] is missing')
}
if (!platformFingerprint) {
  throw new Error('platformFingerprint is missing')
}

/* type EmitTypes = {
  // (e: 'onSignIn'): void,
  // (e: 'authCheckFinished'): void,
} */

// const emit = defineEmits<EmitTypes>()
const debugging = ref(process.env.DEBUGGING)
const googleWebClientId = process.env.GOOGLE_WEB_CLIENT_ID
const appAPI = process.env.API ?? ''
const socialAuthService: Ref<SocialAuthServiceName> = ref('google')
const $i18n = useI18n()
const email = rxref('')
const password1 = rxref('')
const authMessage = ref(false)
const globalStore = useGlobalStore()
const $q = useQuasar()
const { clientID, appState } = storeToRefs(globalStore)
const slide = ref(appState.value.firstPage ? SIGNIN_COMP_SLIDE.AUTH_PENDING : SIGNIN_COMP_SLIDE.WELCOME)
const router = useRouter()
const loading = ref(false)
let linkExpireTime = 0
const authLinktimeRemaining = ref(0)
const authLinkExpired = ref(false)
const authLink: Ref<Nullable<AuthLink>> = ref(null)
const showCheckMark = ref(true)
let timerExpireSub: Nullable<Subscription> = null
let linkStatusPollSub: Nullable<Subscription> = null
let resetRequestSub: Nullable<Subscription> = null
const loginRequestSub: Nullable<Subscription> = null
const registerRequest$: Nullable<Subscription> = null
/* const linkExpireTimerDisplay = computed(() => {
  let majorDigit = Math.floor(authLinktimeRemaining.value / 60)
  let minorDigit = Math.round(authLinktimeRemaining.value % 60)
  if (minorDigit === 60) {
    majorDigit += 1
    minorDigit = 0
  }
  return `${majorDigit}:${minorDigit.toString().padStart(2, '0')}`
}) */
const userHasPassword = ref(true)
let linkCreatedAt = 0
const passwordInputType: Ref<InputType> = ref('password')
const failedPasswordAttempts = ref(0)
const authLinkVisited = ref(false)
const authLinkFailed = ref(false)
const requestingAuthLink = ref(false)
const requestingAuthLinkLoading = ref(false)
const attemptingAuthLink = ref(false)
const attemptingAuthLinkLoading = ref(false)
const authType: Ref<AuthType> = ref('none')
const authMethod: Ref<AuthMethod> = ref('none')
const captchaState: Ref<Nullable<CaptchaState>> = ref(null)
const captchaVerificationRequired = false // !Platform.is.electron && !Platform.is.nativeMobile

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

const showCaptchaSkipButton = computed(() => {
  return process.env.DEV ?? false
})

const authLinkStatusMessage = computed(() => {
  return requestingAuthLink.value ? 'Sending sign-in link...' : (authLinkVisited.value ? 'Verifying details...' : 'Please open your sign-in link...')
})

function passwordValidationRule1 (val: string): boolean {
  return val.length >= PASSWORD_MIN_LENGTH
}

function passwordValidationRule2 (val: string): boolean {
  return val.length <= PASSWORD_MAX_LENGTH
}

function passwordValidationRule3 (val: string): boolean {
  return /[a-zA-Z]/.test(val)
}

function passwordValidationRule4 (val: string): boolean {
  return /\d/.test(val)
}

const isPasswordValid = computed(() => {
  if (password1.value.length <= 0) return false
  if (!passwordValidationRule1(password1.value)) return false
  if (!passwordValidationRule2(password1.value)) return false
  if (!passwordValidationRule3(password1.value)) return false
  if (!passwordValidationRule4(password1.value)) return false
  return true
})

const passwordInputHint = computed(() => {
  if (!showPasswordHint.value) return ''
  if (!passwordValidationRule1(password1.value)) return `Passwords must be at ${PASSWORD_MIN_LENGTH} least characters.`
  if (!passwordValidationRule2(password1.value)) return `Passwords must be less than ${PASSWORD_MAX_LENGTH} characters.`
  if (!passwordValidationRule3(password1.value)) return 'Passwords must have at least one letter.'
  if (!passwordValidationRule4(password1.value)) return 'Passwords must have at least one number.'
  return ''
})

const emailInputHint = computed(() => {
  if (!showEmailHint.value) return ''
  if (!isValidEmail(email.value)) {
    return 'Please enter a valid email address.'
  }
  return ''
})

const authLinkInstructions = computed(() => {
  if (authType.value === 'signin') return 'Please open the sign-in link in your email and then come back here. You may need to check your spam folder.'
  else if (authType.value === 'signup') return 'Please open the sign-up link in your email and then come back here. You may need to check your spam folder.'
  else if (authType.value === 'reset_password') return 'Please open the password reset link in your email and then come back here. You may need to check your spam folder.'
  else return ''
})

const authLinkExpiredMessage = computed(() => {
  if (authType.value === 'signin') return 'Your sign-in link has expired. Please click the button below to send another sign-in link.'
  else if (authType.value === 'signup') return 'Your sign-up link has expired. Please click the button below to send another sign-in link.'
  else if (authType.value === 'reset_password') return 'Your email verification link has expired. Please click the button below to send another email verification link.'
  else return ''
})

const authLinkFailuredMessage = computed(() => {
  if (authType.value === 'signin') return 'Failed to sign in. Please requeset another sign-in link and try again.'
  else if (authType.value === 'signup') return 'Failed to sign up. Please requeset another sign-up link and try again.'
  else if (authType.value === 'reset_password') return 'Failed to verify email. Please requeset another email verification link and try again.'
  else return ''
})

const authHelpLinkMessage = computed(() => {
  if (authType.value === 'signin') return 'Not receiving the sign-in link?'
  else if (authType.value === 'signup') return 'Not receiving the sign-up link?'
  else if (authType.value === 'reset_password') return 'Not receiving the email verification link?'
  else return ''
})

const socialAuthPendingMessage = computed(() => {
  if (socialAuthService.value === 'google') return 'Authenticating your account with Google...'
  else return ''
})

const authErrorMessage = computed(() => {
  if (authType.value === 'signin') return 'We could not sign you in.'
  else if (authType.value === 'signup') return 'We could not sign you up.'
  else if (authType.value === 'reset_password') return 'We could not complete your password reset request.'
  else if (authType.value === 'google_auth') return 'We could not process your Google authentication result.'
  else return ''
})

const showEmailHint = ref(false)
const showPasswordHint = ref(false)
let emailInput$: Nullable<Subscription> = null
let passwordInput$: Nullable<Subscription> = null

gracefulLoad(globalStore.sessionRefreshed, 0, 2000).subscribe({
  next: (resultEmitted) => {
    if (resultEmitted.emitted) {
      appState.value.doNotSessionRefresh = true
      if (!appState.value.userIsAuthed) slide.value = SIGNIN_COMP_SLIDE.WELCOME
      else slide.value = SIGNIN_COMP_SLIDE.ALREADY_SIGNED_IN
    }
  },
  error: (err) => {
    console.error(err)
    slide.value = SIGNIN_COMP_SLIDE.WELCOME
  }
})

const authLinkURL = computed(() => {
  if (authLink.value) {
    if (authType.value === 'signin') return `${ROUTES.PUB_PAGE_SIGNIN_LINK}?token=${authLink.value.link_token}`
    if (authType.value === 'signup') return `${ROUTES.PUB_PAGE_SIGNUP_LINK}?token=${authLink.value.link_token}`
    if (authType.value === 'reset_password') return `${ROUTES.PUB_PAGE_PASSWORD_RESET_LINK}?token=${authLink.value.link_token}`
  }
  return ''
})

watch(slide, (newSlide, oldSlide) => {
  if (oldSlide === SIGNIN_COMP_SLIDE.AWAIT_AUTH_LINK_VISIT) {
    clearAllSubscriptions()
  }
  if (slide.value === SIGNIN_COMP_SLIDE.WELCOME) {
    const gScript = document.createElement('script')
    gScript.src = 'https://accounts.google.com/gsi/client'
    document.body.appendChild(gScript)

    emailInput$ = email.pipe(
      debounceTime(1800)
    ).subscribe({
      next: () => {
        showEmailHint.value = true
      }
    })
  }
  if (slide.value === SIGNIN_COMP_SLIDE.EMAIL_VERIFICATION) {
    emailInput$ = email.pipe(
      debounceTime(1800)
    ).subscribe({
      next: () => {
        showEmailHint.value = true
      }
    })
  }
  if (slide.value === SIGNIN_COMP_SLIDE.CAPTCHA) {
    nextTick(() => {
      const captchaScript = document.createElement('script')
      captchaScript.src = 'https://www.google.com/recaptcha/api.js'
      document.body.appendChild(captchaScript)
    })
  }
  if (slide.value === SIGNIN_COMP_SLIDE.AUTHENTICATED) {
    interval(3000).subscribe({
      next: () => {
        showCheckMark.value = false
        nextTick(() => {
          showCheckMark.value = true
        })
      }
    })
  }
  if (slide.value === SIGNIN_COMP_SLIDE.PASSWORD_INPUT) {
    passwordInput$ = password1.pipe(
      debounceTime(1800)
    ).subscribe({
      next: () => {
        showPasswordHint.value = true
      }
    })
  }
  if (slide.value !== SIGNIN_COMP_SLIDE.PASSWORD_INPUT) {
    failedPasswordAttempts.value = 0
    showPasswordHint.value = false
    password1.value = ''
    passwordInput$?.unsubscribe()
  }
  if (slide.value !== SIGNIN_COMP_SLIDE.WELCOME && slide.value !== SIGNIN_COMP_SLIDE.EMAIL_VERIFICATION) {
    showEmailHint.value = false
    emailInput$?.unsubscribe()
  }
}, { immediate: true })

function submitEmail () {
  if (!isValidEmail(email.value)) {
    showEmailHint.value = true
    return
  }
  if (authService) {
    const verifyEmailLoader = gracefulLoad(authService.emailInquiry(email.value), 0, 1000).subscribe({
      next: (verifyResult) => {
        if (verifyResult.emitted !== null) {
          if (verifyResult.emitted.user_exists === true) {
            userHasPassword.value = verifyResult.emitted.with_password
            authType.value = 'signin'
            slide.value = SIGNIN_COMP_SLIDE.SIGNIN_METHOD_CHOICE
          } else {
            authType.value = 'signup'
            slide.value = SIGNIN_COMP_SLIDE.REGISTRATION_METHOD_CHOICE
          }
        }
        loading.value = verifyResult.loader
      },
      error: (err) => {
        loading.value = false
        verifyEmailLoader.unsubscribe()
        console.error(err)
      },
      complete: () => {
        loading.value = false
        verifyEmailLoader.unsubscribe()
      }
    })
  } else throw new Error('Service [AuthService] is missing')
}

function choseSigninMethod (signinType: AuthMethod) {
  if (signinType === 'password') {
    authMethod.value = 'password'
    if (captchaVerificationRequired) {
      if (captchaState.value) {
        slide.value = SIGNIN_COMP_SLIDE.PASSWORD_INPUT
      } else {
        slide.value = SIGNIN_COMP_SLIDE.CAPTCHA
      }
    } else {
      slide.value = SIGNIN_COMP_SLIDE.PASSWORD_INPUT
    }
  } else if (signinType === 'link') {
    authMethod.value = 'link'
    slide.value = SIGNIN_COMP_SLIDE.PASSWORDLESS_SIGNIN_EXPLANATION
  }
}

function cancelSigninMethodChoice () {
  authMethod.value = 'none'
  authType.value = 'none'
  slide.value = SIGNIN_COMP_SLIDE.WELCOME
}

function chooseSignupMethod (signupType:AuthMethod) {
  if (signupType === 'password') {
    authMethod.value = 'password'
    if (captchaVerificationRequired) {
      if (captchaState.value) {
        slide.value = SIGNIN_COMP_SLIDE.PASSWORD_INPUT
      } else {
        slide.value = SIGNIN_COMP_SLIDE.CAPTCHA
      }
    } else {
      slide.value = SIGNIN_COMP_SLIDE.PASSWORD_INPUT
    }
  } else if (signupType === 'link') {
    authMethod.value = 'link'
    slide.value = SIGNIN_COMP_SLIDE.PASSWORDLESS_SIGNUP_EXPLANATION
  }
}

function cancelSignupMethodChoice () {
  authMethod.value = 'none'
  authType.value = 'none'
  slide.value = SIGNIN_COMP_SLIDE.WELCOME
}

function choseForgotPassword (): void {
  authType.value = 'reset_password'
  authMethod.value = 'link'
  if (captchaVerificationRequired) {
    if (captchaState.value) {
      slide.value = SIGNIN_COMP_SLIDE.EMAIL_VERIFICATION
    } else {
      slide.value = SIGNIN_COMP_SLIDE.CAPTCHA
    }
  } else {
    slide.value = SIGNIN_COMP_SLIDE.EMAIL_VERIFICATION
  }
}

function captchaSubmitted (token: string) {
  // TODO need to verify captcha token https://developers.google.com/recaptcha/docs/verify#api-request
  if (!authService) throw new Error('Auth service missing')
  console.log('captcha token received:')
  console.log(token)

/*   if (authType.value === 'forgot_password') {
    slide.value = SIGNIN_COMP_SLIDE.EMAIL_VERIFICATION
  } else if (authType.value === 'signup') {
    requestAuthLink()
  } else if (authType.value === 'signin') {
    requestAuthLink()
  } */
}
window.signinComponentCaptchaSubmitted = captchaSubmitted

function captchaExpired () {
  console.log('captchaExpired')
}
window.signinComponentCaptchaExpired = captchaExpired

function cancelEmailVerification () {
  authMethod.value = 'none'
  authLinkVisited.value = false
  slide.value = SIGNIN_COMP_SLIDE.SIGNIN_METHOD_CHOICE
  clearAllSubscriptions()
}

function cancelCaptcha () {
  if (authType.value === 'signup') slide.value = SIGNIN_COMP_SLIDE.REGISTRATION_METHOD_CHOICE
  else slide.value = SIGNIN_COMP_SLIDE.SIGNIN_METHOD_CHOICE
}

function cancelPasswordInput (): void {
  authMethod.value = 'none'
  authLinkVisited.value = false
  if (authType.value === 'signup') slide.value = SIGNIN_COMP_SLIDE.REGISTRATION_METHOD_CHOICE
  else slide.value = SIGNIN_COMP_SLIDE.SIGNIN_METHOD_CHOICE
}

function cancelLoginLink (): void {
  if (authType.value === 'signup') slide.value = SIGNIN_COMP_SLIDE.REGISTRATION_METHOD_CHOICE
  else slide.value = SIGNIN_COMP_SLIDE.SIGNIN_METHOD_CHOICE
  clearAllSubscriptions()
}

function requestAuthLink (): void {
  if (!authService) throw new Error('Auth service missing')
  const { clientID } = storeToRefs(useGlobalStore())
  const authLinkReq: AuthLinkRequest = { email: email.value, client_id: clientID.value, auth_type: authType.value }
  authLink.value = null
  requestingAuthLink.value = true
  authLinkFailed.value = false
  authLinkExpired.value = false
  resetRequestSub = gracefulLoad(authService.requestAuthLink(authLinkReq)).subscribe({
    next: (requestResult) => {
      if (requestResult.emitted) {
        authLink.value = requestResult.emitted
        startLinkExpireTimer()
        if (slide.value === SIGNIN_COMP_SLIDE.AWAIT_AUTH_LINK_VISIT) {
          $q.notify({
            timeout: TOAST_TIMEOUT,
            type: 'positive',
            message: $i18n.t('SigninComponent.notifications.signin_link_sent')
          })
        }
        slide.value = SIGNIN_COMP_SLIDE.AWAIT_AUTH_LINK_VISIT
      }
      requestingAuthLinkLoading.value = requestResult.loader
    },
    error: (err) => {
      console.error(err)
      resetRequestSub?.unsubscribe()
      requestingAuthLink.value = false
      requestingAuthLinkLoading.value = false
    },
    complete: () => {
      resetRequestSub?.unsubscribe()
      requestingAuthLink.value = false
      requestingAuthLinkLoading.value = false
    }
  })
}

function onAuthLinkVisited () {
  if (!authService) throw new Error('Auth service missing')
  if (!authLink.value) throw new Error('authLink has been unset')
  authLinkFailed.value = false
  authLinkVisited.value = true
  attemptingAuthLink.value = true
  const authRequestData: RequiredFields<AuthRequest, 'auth_link'> = {
    auth_link: {
      secret: authLink.value.secret,
      link_id: authLink.value.link_id
    },
    client_id: clientID.value,
    auth_type: authType.value,
    auth_method: authMethod.value
  }
  const authAction: () => Promise<boolean> = () => {
    if (authType.value === 'signin') {
      return authService.signinUserWithLink(authRequestData)
    } else if (authType.value === 'signup') {
      return authService.signupUserWithLink(authRequestData)
    } else if (authType.value === 'reset_password') {
      return Promise.resolve(true)
      // return authService.resetPassword(authRequestData)
    } else {
      return Promise.resolve(false)
    }
  }
  const authRequest = new Promise((resolve, reject) => {
    authService.prepareAuthSession().then(() => {
      authAction().then((val) => {
        resolve(val)
      }).catch(err => reject(err))
    }).catch(err => reject(err))
  })
  gracefulLoad(authRequest).subscribe({
    next: (requestResult) => {
      if (requestResult.emitted !== null && requestResult.emitted) {
        if (authType.value === 'reset_password') {
          slide.value = SIGNIN_COMP_SLIDE.PASSWORD_INPUT
        } else {
          slide.value = SIGNIN_COMP_SLIDE.AUTHENTICATED
        }
        attemptingAuthLink.value = false
      }
      attemptingAuthLinkLoading.value = requestResult.loader
    },
    error: err => {
      console.error(err)
      authLinkFailed.value = true
      /* $q.notify({
        timeout: 0,
        type: 'negative',
        message: $i18n.t(`SigninComponent.notifications.authlink.${authType.value}.failed`)
      }) */
      authLinkVisited.value = false
      attemptingAuthLinkLoading.value = false
      attemptingAuthLink.value = false
      authLink.value = null
    }
  })
}

function startLinkExpireTimer () {
  if (!authLink.value) throw new Error('authLink missing')
  if (!authService) throw new Error('Auth service missing')

  linkCreatedAt = authLink.value.created_at
  linkExpireTime = authLink.value.expires

  linkStatusPollSub?.unsubscribe()

  const linkAction = () => {
    if (!authLink.value) throw new Error('authLink missing')
    return authService.getAuthLinkStatus({ link_id: authLink.value.link_id, client_id: clientID.value, auth_type: authType.value })
  }

  authLinkExpired.value = false
  authLinktimeRemaining.value = linkExpireTime - linkCreatedAt

  timerExpireSub?.unsubscribe()
  timerExpireSub = timer(1000 * authLinktimeRemaining.value).subscribe({
    complete: () => {
      authLinkExpired.value = true
      timerExpireSub?.unsubscribe()
    },
    error: (err) => {
      timerExpireSub?.unsubscribe()
      console.error(err)
    }
  })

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

  linkStatusPollSub?.unsubscribe()
  linkStatusPollSub = timer(0, 1400).pipe(
    takeUntil(timer((linkExpireTime - linkCreatedAt) * 1000 + 1200)),
    concatMap(() => defer(() => linkAction())),
    filter((data: {visited: boolean}) => {
      return data.visited
    }),
    take(1)
  ).subscribe({
    next: (response) => {
      if (response?.visited) {
        onAuthLinkVisited()
      }
    },
    complete: () => {
      linkStatusPollSub?.unsubscribe()
    },
    error: (err) => {
      linkStatusPollSub?.unsubscribe()
      console.error(err)
    }
  })
}

function onGoogleJWTReceived (responseJWT: GoogleAuthJWT) {
  if (!authService) throw new Error('Service [AuthService] is missing')
  socialAuthService.value = 'google'
  authType.value = 'google_auth'

  slide.value = SIGNIN_COMP_SLIDE.SOCIAL_AUTH_PENDING
  const authAction = new Promise<boolean>((resolve, reject) => {
    authService.prepareAuthSession().then(() => {
      authService.authUserWithGoogle({ credential: responseJWT.credential, client_id: clientID.value }).then((val) => {
        resolve(val)
      }).catch(err => reject(err))
    }).catch(err => reject(err))
  })

  const loginLoaderSub = gracefulLoad(authAction).subscribe({
    next: (authActionResult) => {
      if (authActionResult.emitted !== null) {
        if (authActionResult.emitted === true) {
          slide.value = SIGNIN_COMP_SLIDE.AUTHENTICATED
        }
      }
      loading.value = authActionResult.loader
    },
    complete: () => {
      loading.value = false
      loginLoaderSub?.unsubscribe()
    },
    error: (err) => {
      console.error(err)
      slide.value = SIGNIN_COMP_SLIDE.ERROR
      loading.value = false
      loginLoaderSub.unsubscribe()
    }
  })
}
window.onGoogleJWTReceived = onGoogleJWTReceived

function onGoogleOauthTokenReceived (oauthToken: OauthToken) {
  if (!authService) throw new Error('Service [AuthService] is missing')
  socialAuthService.value = 'google'
  authType.value = 'google_auth'

  slide.value = SIGNIN_COMP_SLIDE.SOCIAL_AUTH_PENDING
  const authAction = new Promise<boolean>((resolve, reject) => {
    authService.prepareAuthSession().then(() => {
      authService.authUserWithGoogleOauth({ access_token: oauthToken.access_token, token_expires: oauthToken.expiry_date, client_id: clientID.value }).then((val) => {
        resolve(val)
      }).catch(err => reject(err))
    }).catch(err => reject(err))
  })

  const loginLoaderSub = gracefulLoad(authAction).subscribe({
    next: (authActionResult) => {
      if (authActionResult.emitted !== null) {
        if (authActionResult.emitted === true) {
          slide.value = SIGNIN_COMP_SLIDE.AUTHENTICATED
        }
      }
      loading.value = authActionResult.loader
    },
    complete: () => {
      loading.value = false
      loginLoaderSub?.unsubscribe()
    },
    error: (err) => {
      console.error(err)
      slide.value = SIGNIN_COMP_SLIDE.ERROR
      loading.value = false
      loginLoaderSub.unsubscribe()
    }
  })
}

function startGoogleSignin () {
  window.electronAPI.startGoogleSignin()
}

if (Platform.is.electron) {
  window.electronAPI.onAuthTokenRecieved((responseToken: OauthToken) => {
    onGoogleOauthTokenReceived(responseToken)
  })
  window.electronAPI.onAuthTokenError((val: unknown) => {
    console.error(val)
  })
}

function passwordEntered () {
  if (!isPasswordValid.value) {
    showPasswordHint.value = true
    return
  }
  if (!authService) throw new Error('Service [AuthService] is missing')
  authMessage.value = false

  const authAction = new Promise<boolean>((resolve, reject) => {
    if (authType.value === 'reset_password') {
      if (!authLink.value) throw new Error('authLink is missing')
      const authReq: RequiredFields<AuthRequest, 'auth_link'> = {
        auth_link: {
          secret: authLink.value.secret,
          link_id: authLink.value.link_id
        },
        new_password: password1.value,
        client_id: clientID.value,
        auth_method: 'link',
        auth_type: 'reset_password'
      }

      authService.prepareAuthSession().then(() => {
        authService.resetPassword(authReq).then((val) => {
          resolve(val)
        }).catch(err => reject(err))
      }).catch(err => reject(err))
    } else if (authType.value === 'signin') {
      authService.prepareAuthSession().then(() => {
        authService.signinUser({ credentials: { email: email.value, password: password1.value }, client_id: clientID.value, auth_type: 'signin', auth_method: 'password' }).then((val) => {
          resolve(val)
        }).catch(err => reject(err))
      }).catch(err => reject(err))
    } else if (authType.value === 'signup') {
      authService.prepareAuthSession().then(() => {
        authService.signupUser({ credentials: { email: email.value, password: password1.value }, client_id: clientID.value, auth_type: 'signup', auth_method: 'password' }).then((val) => {
          resolve(val)
        }).catch(err => reject(err))
      }).catch(err => reject(err))
    }
  })

  const loginLoaderSub = gracefulLoad(authAction).subscribe({
    next: (authActionResult) => {
      if (authActionResult.emitted !== null) {
        if (authActionResult.emitted === true) {
          slide.value = SIGNIN_COMP_SLIDE.AUTHENTICATED
        }
      }
      loading.value = authActionResult.loader
    },
    complete: () => {
      loading.value = false
      loginLoaderSub?.unsubscribe()
    },
    error: (err) => {
      console.error(err)
      if (err.response?.status === 422) {
        if (err.response.data?.errors?.email?.length > 0) {
          // console.log(error.response.data.errors.email[0])
          failedPasswordAttempts.value++
          authMessage.value = true
        }
      }
      loading.value = false
      loginLoaderSub.unsubscribe()
    }
  })
}

function testRequestAuthLink () {
  if (!authService) throw new Error('Auth service missing')
  const { clientID } = storeToRefs(useGlobalStore())
  const authLinkReq: AuthLinkRequest = { email: email.value, client_id: clientID.value, auth_type: 'signup' }
  resetRequestSub = gracefulLoad(authService.requestAuthLink(authLinkReq)).subscribe({
    next: (requestResult) => {
      if (requestResult.emitted) {
        $q.notify({
          timeout: TOAST_TIMEOUT,
          type: 'positive',
          message: $i18n.t('SigninComponent.notifications.signin_link_sent')
        })
      }
    },
    error: (err) => {
      console.error(err)
      $q.notify({
        timeout: TOAST_TIMEOUT,
        type: 'negative',
        message: $i18n.t('Signup authlink request failed')
      })
    }
  })
}

onUnmounted(() => {
  appState.value.doNotSessionRefresh = false
  clearAllSubscriptions()
})

function resetForm () {
  showEmailHint.value = false
  authType.value = 'none'
  authMethod.value = 'none'
  authMessage.value = false
  showPasswordHint.value = false
  authLinkVisited.value = false
  authLink.value = null
  authLinkExpired.value = false
  password1.value = ''
  socialAuthService.value = 'none'
  clearAllSubscriptions()
  slide.value = SIGNIN_COMP_SLIDE.WELCOME
}

function clearAllSubscriptions (): void {
  linkStatusPollSub?.unsubscribe()
  passwordInput$?.unsubscribe()
  timerExpireSub?.unsubscribe()
  loginRequestSub?.unsubscribe()
  resetRequestSub?.unsubscribe()
  emailInput$?.unsubscribe()
  registerRequest$?.unsubscribe()
}

</script>

<style lang="scss" scoped>
body.body--light {
  .gsi-material-button {
    -moz-user-select: none;
    -webkit-user-select: none;
    -ms-user-select: none;
    -webkit-appearance: none;
    background-color: WHITE;
    background-image: none;
    border: 1px solid #747775;
    -webkit-border-radius: 4px;
    border-radius: 4px;
    -webkit-box-sizing: border-box;
    box-sizing: border-box;
    color: #1f1f1f;
    cursor: pointer;
    font-family: 'Roboto', arial, sans-serif;
    font-size: 14px;
    height: 40px;
    letter-spacing: 0.25px;
    outline: none;
    overflow: hidden;
    padding: 0 12px;
    position: relative;
    text-align: center;
    -webkit-transition: background-color .218s, border-color .218s, box-shadow .218s;
    transition: background-color .218s, border-color .218s, box-shadow .218s;
    vertical-align: middle;
    white-space: nowrap;
    width: auto;
    max-width: 400px;
    min-width: min-content;
  }

  .gsi-material-button .gsi-material-button-icon {
    height: 20px;
    margin-right: 12px;
    min-width: 20px;
    width: 20px;
  }

  .gsi-material-button .gsi-material-button-content-wrapper {
    -webkit-align-items: center;
    align-items: center;
    display: flex;
    -webkit-flex-direction: row;
    flex-direction: row;
    -webkit-flex-wrap: nowrap;
    flex-wrap: nowrap;
    height: 100%;
    justify-content: space-between;
    position: relative;
    width: 100%;
  }

  .gsi-material-button .gsi-material-button-contents {
    -webkit-flex-grow: 1;
    flex-grow: 1;
    font-family: 'Roboto', arial, sans-serif;
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    vertical-align: top;
  }

  .gsi-material-button .gsi-material-button-state {
    -webkit-transition: opacity .218s;
    transition: opacity .218s;
    bottom: 0;
    left: 0;
    opacity: 0;
    position: absolute;
    right: 0;
    top: 0;
  }

  .gsi-material-button:disabled {
    cursor: default;
    background-color: #ffffff61;
    border-color: #1f1f1f1f;
  }

  .gsi-material-button:disabled .gsi-material-button-contents {
    opacity: 38%;
  }

  .gsi-material-button:disabled .gsi-material-button-icon {
    opacity: 38%;
  }

  .gsi-material-button:not(:disabled):active .gsi-material-button-state,
  .gsi-material-button:not(:disabled):focus .gsi-material-button-state {
    background-color: #303030;
    opacity: 12%;
  }

  .gsi-material-button:not(:disabled):hover {
    -webkit-box-shadow: 0 1px 2px 0 rgba(60, 64, 67, .30), 0 1px 3px 1px rgba(60, 64, 67, .15);
    box-shadow: 0 1px 2px 0 rgba(60, 64, 67, .30), 0 1px 3px 1px rgba(60, 64, 67, .15);
  }

  .gsi-material-button:not(:disabled):hover .gsi-material-button-state {
    background-color: #303030;
    opacity: 8%;
  }
}

body.body--dark {
  .gsi-material-button {
    -moz-user-select: none;
    -webkit-user-select: none;
    -ms-user-select: none;
    -webkit-appearance: none;
    background-color: #131314;
    background-image: none;
    border: 1px solid #747775;
    -webkit-border-radius: 4px;
    border-radius: 4px;
    -webkit-box-sizing: border-box;
    box-sizing: border-box;
    color: #e3e3e3;
    cursor: pointer;
    font-family: 'Roboto', arial, sans-serif;
    font-size: 14px;
    height: 40px;
    letter-spacing: 0.25px;
    outline: none;
    overflow: hidden;
    padding: 0 12px;
    position: relative;
    text-align: center;
    -webkit-transition: background-color .218s, border-color .218s, box-shadow .218s;
    transition: background-color .218s, border-color .218s, box-shadow .218s;
    vertical-align: middle;
    white-space: nowrap;
    width: auto;
    max-width: 400px;
    min-width: min-content;
    border-color: #8e918f;
  }

  .gsi-material-button .gsi-material-button-icon {
    height: 20px;
    margin-right: 12px;
    min-width: 20px;
    width: 20px;
  }

  .gsi-material-button .gsi-material-button-content-wrapper {
    -webkit-align-items: center;
    align-items: center;
    display: flex;
    -webkit-flex-direction: row;
    flex-direction: row;
    -webkit-flex-wrap: nowrap;
    flex-wrap: nowrap;
    height: 100%;
    justify-content: space-between;
    position: relative;
    width: 100%;
  }

  .gsi-material-button .gsi-material-button-contents {
    -webkit-flex-grow: 1;
    flex-grow: 1;
    font-family: 'Roboto', arial, sans-serif;
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    vertical-align: top;
  }

  .gsi-material-button .gsi-material-button-state {
    -webkit-transition: opacity .218s;
    transition: opacity .218s;
    bottom: 0;
    left: 0;
    opacity: 0;
    position: absolute;
    right: 0;
    top: 0;
  }

  .gsi-material-button:disabled {
    cursor: default;
    background-color: #13131461;
    border-color: #8e918f1f;
  }

  .gsi-material-button:disabled .gsi-material-button-state {
    background-color: #e3e3e31f;
  }

  .gsi-material-button:disabled .gsi-material-button-contents {
    opacity: 38%;
  }

  .gsi-material-button:disabled .gsi-material-button-icon {
    opacity: 38%;
  }

  .gsi-material-button:not(:disabled):active .gsi-material-button-state,
  .gsi-material-button:not(:disabled):focus .gsi-material-button-state {
    background-color: white;
    opacity: 12%;
  }

  .gsi-material-button:not(:disabled):hover {
    -webkit-box-shadow: 0 1px 2px 0 rgba(60, 64, 67, .30), 0 1px 3px 1px rgba(60, 64, 67, .15);
    box-shadow: 0 1px 2px 0 rgba(60, 64, 67, .30), 0 1px 3px 1px rgba(60, 64, 67, .15);
  }

  .gsi-material-button:not(:disabled):hover .gsi-material-button-state {
    background-color: white;
    opacity: 8%;
  }
}

.signin-carousel {
  width: 80%;
  max-width: 500px;
}
svg.check-circle {
  color: #17c964;
}

/* BELOW IS THE ESSENTIAL CODE FOR THE ANIMATION */
@keyframes checkmark {
  0% {
    stroke-dashoffset: 50%;
  }

  100% {
    stroke-dashoffset: 0px;
  }
}

@keyframes grow-circle {
  0% {
    r: 0;
  }
}
@keyframes grow-circle-bigger {
  50% {
    opacity: 0.11;
  }
  100% {
    r: 100;
    opacity: 0;
  }
}

svg.check-circle polyline {
  animation: checkmark 0.5s cubic-bezier(0.55, 0.2, 0.71, -0.04) 0.7s backwards;
}

svg.check-circle circle.semi-transparent {
  animation: grow-circle 0.45s cubic-bezier(0.66, 0.23, 0.51, 1.23) backwards, grow-circle-bigger 0.9s linear 1.1s forwards;
}

svg.check-circle circle.colored {
  animation: grow-circle 0.5s cubic-bezier(0.66, 0.23, 0.51, 1.23) 0.25s backwards;
}
</style>
