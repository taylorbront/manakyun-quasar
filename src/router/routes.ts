import { RouteRecordRaw } from 'vue-router'
import MainPage from '@/pages/MainPage.vue'

// every name must be unique
export const enum ROUTE_NAMES {
  HOME = 'home',
  DICTIONARY = 'dictionary',
  GETTING_STARTED = 'getting_started',
  SIGN_IN = 'signin',
  VOCABULARY = 'vocabulary',
  SEARCH = 'search',
  SIGN_OUT = 'signout',
  ACHIEVEMENTS = 'achievements',
  ACCOUNT = 'account',
  HELP = 'help',
  CONTACT = 'contact',
  DEBUG = 'debug',
  VOCABULARY_LISTS = 'vocabulary.lists',
  VOCABULARY_TAGS = 'vocabulary.tags',
  VOCABULARY_QUIZ = 'vocabulary.quiz',
  VOCABULARY_SUMMARY = 'vocabulary.summary',
  LESSONS_CURRENT = 'lessons.current',
  LESSONS_BEGINNER_I = 'lessons.beginnerI',
  LESSONS_BEGINNER_II = 'lessons.beginnerII',
  LESSONS_INTERMEDIATE_I = 'lessons.intermediateI',
  LESSONS_INTERMEDIATE_II = 'lessons.intermediateII',
  LESSONS_ADVANCED_I = 'lessons.advancedI',
  LESSONS_ADVANCED_II = 'lessons.advancedII',
  LESSONS_PROGRESS = 'lessons.progress',
  PRACTICE_KANJI = 'practice.kanji',
  PRACTICE_KATKANA = 'practice.katakana',
  PRACTICE_HIRAGANA = 'practice.hiragana',
  PRACTICE_PRONUNCIATION = 'practice.pronunciation',
  PRACTICE_JLPT1 = 'practice.jlpt.n1',
  PRACTICE_JLPT2 = 'practice.jlpt.n2',
  PRACTICE_JLPT3 = 'practice.jlpt.n3',
  PRACTICE_JLPT4 = 'practice.jlpt.n4',
  PRACTICE_JLPT5 = 'practice.jlpt.n5',
  REFERENCE_PHRASEBOOK = 'reference.phrasebook',
  REFERENCE_GRAMMAR = 'reference.grammar',
  REFERENCE_IDIOMS = 'reference.idioms',
  REFERENCE_NUMBERS = 'reference.numbers',
  REFERENCE_DATETIME = 'reference.datetime',
  REFERENCE_CALENDAR = 'reference.calendar',
  SETTINGS_APPEARANCE = 'settings.appearance',
  SETTINGS_OFFLINE = 'settings.offline',
  SETTINGS_SEARCH = 'settings.search',
  SETTINGS_NOTIFICATIONS = 'settings.notifications',
  SETTINGS_PROGRESS = 'settings.progress',
}

const clientRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      { name: ROUTE_NAMES.HOME, path: '', component: MainPage },
      { name: ROUTE_NAMES.DICTIONARY, path: 'dictionary', component: MainPage, props: true, meta: { } },
      { name: ROUTE_NAMES.GETTING_STARTED, path: 'getting-started', component: MainPage, props: true, meta: { } },
      { name: ROUTE_NAMES.SIGN_IN, path: 'signin', component: MainPage },

      { name: ROUTE_NAMES.SEARCH, path: 'search', component: MainPage },
      { name: ROUTE_NAMES.SIGN_OUT, path: 'signout', component: MainPage },
      { name: ROUTE_NAMES.ACHIEVEMENTS, path: 'achievements', component: MainPage, props: true, meta: { } },
      { name: ROUTE_NAMES.ACCOUNT, path: 'account', component: MainPage, props: true, meta: { } },
      { name: ROUTE_NAMES.HELP, path: 'help', component: MainPage },
      { name: ROUTE_NAMES.CONTACT, path: 'contact', component: MainPage },
      { name: ROUTE_NAMES.DEBUG, path: 'debug', component: MainPage },
      {
        path: 'lessons',
        children: [
          { name: ROUTE_NAMES.LESSONS_CURRENT, path: 'current', component: MainPage, props: true, meta: { } },
          { name: ROUTE_NAMES.LESSONS_BEGINNER_I, path: 'beginnerI', component: MainPage, props: true, meta: { } },
          { name: ROUTE_NAMES.LESSONS_BEGINNER_II, path: 'beginnerII', component: MainPage, props: true, meta: { } },
          { name: ROUTE_NAMES.LESSONS_INTERMEDIATE_I, path: 'intermediateI', component: MainPage, props: true, meta: { } },
          { name: ROUTE_NAMES.LESSONS_INTERMEDIATE_II, path: 'intermediateII', component: MainPage, props: true, meta: { } },
          { name: ROUTE_NAMES.LESSONS_ADVANCED_I, path: 'advancedI', component: MainPage, props: true, meta: { } },
          { name: ROUTE_NAMES.LESSONS_ADVANCED_II, path: 'advancedII', component: MainPage, props: true, meta: { } },
          { name: ROUTE_NAMES.LESSONS_PROGRESS, path: 'progress', component: MainPage, props: true, meta: { } }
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
            meta: { }
          },
          { name: ROUTE_NAMES.VOCABULARY_LISTS, path: 'lists', component: MainPage, props: true, meta: { } },
          { name: ROUTE_NAMES.VOCABULARY_TAGS, path: 'tags', component: MainPage, props: true, meta: { } },
          { name: ROUTE_NAMES.VOCABULARY_QUIZ, path: 'quiz', component: MainPage, props: true, meta: { } },
          { name: ROUTE_NAMES.VOCABULARY_SUMMARY, path: 'summary', component: MainPage, props: true, meta: { } }
        ]
      },
      {
        path: 'practice',
        children: [
          { name: ROUTE_NAMES.PRACTICE_KANJI, path: 'kanji', component: MainPage, props: true, meta: { } },
          { name: ROUTE_NAMES.PRACTICE_KATKANA, path: 'katakana', component: MainPage, props: true, meta: { } },
          { name: ROUTE_NAMES.PRACTICE_HIRAGANA, path: 'hiragana', component: MainPage, props: true, meta: { } },
          { name: ROUTE_NAMES.PRACTICE_HIRAGANA, path: 'pronunciation', component: MainPage, props: true, meta: { } },
          {
            path: 'jlpt',
            children: [
              { name: ROUTE_NAMES.PRACTICE_JLPT1, path: 'n1', component: MainPage, props: true, meta: { } },
              { name: ROUTE_NAMES.PRACTICE_JLPT2, path: 'n2', component: MainPage, props: true, meta: { } },
              { name: ROUTE_NAMES.PRACTICE_JLPT3, path: 'n3', component: MainPage, props: true, meta: { } },
              { name: ROUTE_NAMES.PRACTICE_JLPT4, path: 'n4', component: MainPage, props: true, meta: { } },
              { name: ROUTE_NAMES.PRACTICE_JLPT5, path: 'n5', component: MainPage, props: true, meta: { } }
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
          { name: ROUTE_NAMES.SETTINGS_OFFLINE, path: 'offline', component: MainPage, props: true, meta: { } },
          { name: ROUTE_NAMES.SETTINGS_SEARCH, path: 'search', component: MainPage, props: true, meta: { } },
          { name: ROUTE_NAMES.SETTINGS_NOTIFICATIONS, path: 'notifications', component: MainPage, props: true, meta: { } },
          { name: ROUTE_NAMES.SETTINGS_PROGRESS, path: 'progress', component: MainPage, props: true, meta: { } }
        ]
      }
    ]
  },
  // Always leave this as last one, but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('@/pages/error/ErrorNotFoundPage.vue')
  }
]

/**
 * Backend routes
 * web - laravels default web middleware
 * pub - all default web middleware removed (ie no sessions)
 * api - laravels default api middleware
 */
const ROOT_APP_PATH = '/app/'
export const ROUTES = {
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
  API_VOCABULARY_GET_DOWNSTREAM: `${ROOT_APP_PATH}api/vocabulary/get-downstream`,
  API_VOCABULARY_GET_DOWNSTREAM_DELETES: `${ROOT_APP_PATH}api/vocabulary/get-downstream-deletes`,
  API_VOCABULARY_PUSH_UPSTREAM: `${ROOT_APP_PATH}api/vocabulary/push-upstream`,
  API_VOCABULARY_PUSH_UPSTREAM_DELETES: `${ROOT_APP_PATH}api/vocabulary/push-upstream-deletes`,
  API_VOCABULARY_SYNC_STATUS: `${ROOT_APP_PATH}api/vocabulary/check-sync-status`,
  API_VOCABULARY_GET_MAX_LIEBIAO_DEPTH: `${ROOT_APP_PATH}api/vocabulary/get-max-lieibao-depth`,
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
}

export { clientRoutes }
