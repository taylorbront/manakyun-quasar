import { ref, Ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'
import { RouteLocationNormalizedLoaded } from 'vue-router'
import { VocabLockedItemsCache, DebugSettings, OfflineServiceStatus, OfflineState, DeepReadOnly, RubyMode, UserSettings, Nullable, AppState, UserInfo, HelpDialogPage, SettingsDialogPage, ToolbarConfig, VocabularySyncState, RecursivePartial } from '@/types'
// import mkFonts /*, { MkFont } */ from '@/css/fonts/MkFonts'
// import { LARGEST_FONT } from '@/services/settings/applicationSettings'
import { copyObject, RxRef, rxref, diffObj } from '@/helpers/helpers'
import { StorageService } from '@/services/storage/StorageService'
// import { HttpService } from '@/services/http/HttpService'
import { STORAGE_KEYS, LIEBIAO_SORT_COLUMN, SUBSCRIPTION_PACKAGES, TAG_SORT_COLUMN, APP_LANGAUGE } from '@/enums'
import merge from 'lodash/merge'
import clone from 'lodash/clone'
import { Dark } from 'quasar'
import { ReplaySubject, Subject } from 'rxjs'
/* import Ajv, { JSONSchemaType } from 'ajv'
import addFormats from 'ajv-formats'
import { ValidationFailed } from '@/exceptions' */
// import { API_SETTINGS_STORE } from '@/router/routes'

/* export const userSettingsDataSchema: JSONSchemaType<Partial<UserSettings>> = {
  type: 'object',
  properties: {
    darkMode: { type: 'integer', minimum: 0, maximum: 1, nullable: true },
    jpFontSize: { type: 'string', nullable: true },
    jpFontFamily: { type: 'string', nullable: true },
    rubyMode: { type: 'string', nullable: true },
    syncMode: { type: 'integer', nullable: true },
    lastSettingsUpdate: { type: 'number', nullable: true },
    newVocabAlwaysShowAll: { type: 'boolean', nullable: true }
  }
} */

/* type SettingsUpdateRequest = {
  settings: Partial<UserSettings>
  last_settings_update: number
} */

type DefaultUserSettings = DeepReadOnly<Required<UserSettings>>

export const userSettingsDefaults: DefaultUserSettings = {
  appLang: APP_LANGAUGE.ENGLISH,
  darkMode: false,
  jpFontFamily: 'Roboto',
  rubyFontFamily: 'Roboto',
  jpFontSizeMultiplier: 1,
  uiFontSizeMultiplier: 1,
  jpLineSpacingMultiplier: 1,
  rubyMode: 'top' as RubyMode,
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
      variants: false, // up to two
      examples: true // up to two
    },
    duplicates_warning: true,
    lock_liebiaos: false,
    lock_tags: false
  },
  liebiao_display: {
    sortOrder: 'desc',
    sortColumn: LIEBIAO_SORT_COLUMN.DATE_CREATED
  },
  tag_display: {
    sortOrder: 'desc',
    sortColumn: TAG_SORT_COLUMN.DATE_CREATED
  }
}

type StoreType = 'replace' | 'merge'

export const useGlobalStore = defineStore('global-store', () => {
  let storageService: Nullable<StorageService> = null
  // let httpService: Nullable<HttpService> = null

  const offlineServiceStatus: Ref<OfflineServiceStatus> = ref('okay')

  const offlineState: RxRef<OfflineState> = rxref({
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
  } as OfflineState)

  const vocabularySyncState: Ref<VocabularySyncState> = ref({
    current_status: 'none',
    previous_status: 'none',
    last_sync_date: 0,
    sync_target: 0,
    silent: false,
    sync_result: {
      new_liebiao_data: false,
      new_tag_data: false,
      new_vocabulary_data: false
    }
  })

  const vocabSyncingStatusChange: Subject<VocabularySyncState> = new Subject<VocabularySyncState>()

  watch(() => vocabularySyncState.value.current_status, () => {
    vocabSyncingStatusChange.next(clone(vocabularySyncState.value))
  })

  watch(() => vocabularySyncState.value.last_sync_date, () => {
    console.log('last_synced_at changed')
    putIntoLocalStorage(vocabularySyncState.value.last_sync_date, STORAGE_KEYS.VOCAB_LAST_SYNC, 'replace')
  })

  /*   const vocabularyInfoCache: VocabularyInfoCache = {
    total: 0,
    progression: {
      unfamiliar: 0,
      learning: 0,
      reviewing: 0,
      maintaining: 0,
      mastered: 0
    }
  } */

  let vocabLockedItemsCache: VocabLockedItemsCache = {
    locked_tag_ids: [],
    locked_liebiao_ids: []
  }

  function getVocabLockedItemsCache (): VocabLockedItemsCache {
    return vocabLockedItemsCache
  }

  function saveVocabLockedItemsCache (_vocabLockedItemsCache: VocabLockedItemsCache) {
    vocabLockedItemsCache = _vocabLockedItemsCache
    putIntoLocalStorage(vocabLockedItemsCache, STORAGE_KEYS.VOCAB_LOCKED_CACHE, 'replace')
  }

  const appState: Ref<AppState> = ref({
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
    doNotSessionRefresh: false,
    audioBarControllerOpen: false,
    mainPageWidth: 0,
    showAds: true,
    appLang: APP_LANGAUGE.ENGLISH
  })

  const userSettings: RxRef<Required<UserSettings>> = rxref({
    appLang: userSettingsDefaults.appLang,
    darkMode: userSettingsDefaults.darkMode,
    jpFontFamily: userSettingsDefaults.jpFontFamily,
    rubyFontFamily: userSettingsDefaults.rubyFontFamily,
    jpFontSizeMultiplier: userSettingsDefaults.jpFontSizeMultiplier,
    uiFontSizeMultiplier: userSettingsDefaults.uiFontSizeMultiplier,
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
      duplicates_warning: userSettingsDefaults.new_vocab_form.duplicates_warning,
      lock_liebiaos: userSettingsDefaults.new_vocab_form.lock_liebiaos,
      lock_tags: userSettingsDefaults.new_vocab_form.lock_tags
    },
    liebiao_display: {
      sortOrder: userSettingsDefaults.liebiao_display.sortOrder,
      sortColumn: userSettingsDefaults.liebiao_display.sortColumn
    },
    tag_display: {
      sortOrder: userSettingsDefaults.tag_display.sortOrder,
      sortColumn: userSettingsDefaults.tag_display.sortColumn
    }
  }, { deep: true })

  const userInfo:RxRef<Nullable<UserInfo>> = rxref<Nullable<UserInfo>>(null, { deep: true })

  const clientID: Ref<number> = ref(0)

  const debugSettings = ref<DebugSettings>({
    showMainPageSizeWidget: true
  })

  const sessionRefreshed: ReplaySubject<boolean> = new ReplaySubject(1)

  function setStorageService (inStorageService: StorageService): void {
    storageService = inStorageService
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

  const rubyUnderCSSClass = computed(() => {
    if (userSettings.value.rubyMode === 'top') return 'ruby-over'
    else if (userSettings.value.rubyMode === 'bottom') return 'ruby-under'
    else if (userSettings.value.rubyMode === 'none') return 'no-ruby'
    else return 'ruby-over'
  })

  /*   const jpFontFamilyClass = computed(() => {
    const daFont = mkFonts.get(userSettings.value.jpFontFamily)
    if (daFont) return daFont.cssClass
    throw new Error('global-store: invalid jpFontFamily specified')
  }) */

  const isFirstTimeUser = computed(() => {
    return userInfo.value === null
  })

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

  const hasLocalOrInternetConnection = computed(() => {
    if (process.env.LOCAL_MODE && process.env.NO_WIFI) return true
    return Boolean(appState.value.network)
  })

  const hasPremium1Subscription = computed(() => {
    return Boolean(userInfo?.value?.subscription_packages.includes(SUBSCRIPTION_PACKAGES.PREMIUM_1))
  })

  function openHelpDialog (helpDialogPage: HelpDialogPage) {
    console.log('openHelpDialog')
    appState.value.helpDialogOpen = true
    appState.value.helpDialgPage = helpDialogPage
  }

  function openSettingsDialog (settingsDialogPage: SettingsDialogPage) {
    appState.value.settingsDialogOpen = true
    appState.value.settingsDialogPage = settingsDialogPage
  }

  function closeSettingsDialog () {
    appState.value.settingsDialogOpen = false
  }

  function setToolbarConfig (toolbarOptions: ToolbarConfig): void {
    appState.value.toolbarConfig = copyObject(toolbarOptions)
    appState.value.toolbarConfig.btnCallback = toolbarOptions.btnCallback
  }

  function setCurrentRoute (daCurrentRoute: RouteLocationNormalizedLoaded) {
    appState.value.currentRoute = daCurrentRoute
  }

  function toggleLeftDrawer () {
    appState.value.drawerOpen = !appState.value.drawerOpen
  }

  function getFromLocalStorage<T> (storageKey: STORAGE_KEYS): Nullable<T> {
    if (!storageService) {
      throw new Error('global-store.ts: failed to inject storageService')
    }
    const settingsResult = storageService.getValue(storageKey)
    if (settingsResult) {
      return JSON.parse(settingsResult) as T
    } else {
      return null
    }
  }

  function putIntoLocalStorage<T> (dataToStore: RecursivePartial<T>, storageKey: STORAGE_KEYS, storeType: StoreType = 'merge'): boolean {
    if (!storageService) {
      throw new Error('global-store.ts: failed to inject storageService')
    }

    let resultData: Nullable<RecursivePartial<T>> = getFromLocalStorage(storageKey)
    if (!resultData) resultData = {}

    if (storeType === 'merge') {
      merge(resultData, dataToStore)
    } else {
      resultData = dataToStore
    }

    try {
      storageService.storeValue(storageKey, JSON.stringify(resultData))
    } catch (err) {
      console.error(err)
      return false
    }
    return true
  }

  function loadGlobalStoreFromLocalStorage (): Promise<boolean> {
    return new Promise((resolve) => {
      // const storedVocabSyncStatus = getFromLocalStorage<VocabularySyncState>(STORAGE_KEYS.VOCAB_SYNC_STATE)
      // if (storedVocabSyncStatus) vocabularySyncState.value = storedVocabSyncStatus

      const storedClientID = getFromLocalStorage<number>(STORAGE_KEYS.CLIENT_ID)
      if (storedClientID) clientID.value = storedClientID

      const vocabLastSynced = getFromLocalStorage<number>(STORAGE_KEYS.VOCAB_LAST_SYNC)
      if (vocabLastSynced) vocabularySyncState.value.last_sync_date = vocabLastSynced

      const storedUserInfo = getFromLocalStorage<UserInfo>(STORAGE_KEYS.USER_INFO)
      if (storedUserInfo) userInfo.silentUpdate(storedUserInfo)
      if (userInfo.value) appState.value.userIsAuthed = true // this is temporarily true until online session is validated

      const storedOfflineState = getFromLocalStorage<OfflineState>(STORAGE_KEYS.OFFLINE_STATE)
      if (storedOfflineState) offlineState.silentUpdate(storedOfflineState)

      const mergedUserSettings: Required<UserSettings> = copyObject<Required<UserSettings>>(userSettingsDefaults)
      const storedUserSettings = getFromLocalStorage<Partial<UserSettings>>(STORAGE_KEYS.USER_SETTINGS) ?? {}
      merge(mergedUserSettings, storedUserSettings)

      userSettings.silentUpdate(mergedUserSettings)
      applyUserSettings()

      const storedDebugSettings = getFromLocalStorage<DebugSettings>(STORAGE_KEYS.DEBUG_SETTINGS)
      merge(debugSettings.value, storedDebugSettings)

      const loadedVocabLockedItemsCache = getFromLocalStorage<VocabLockedItemsCache>(STORAGE_KEYS.VOCAB_LOCKED_CACHE)
      if (loadedVocabLockedItemsCache) vocabLockedItemsCache = loadedVocabLockedItemsCache
      resolve(true)
    })
  }

  function applyUserSettings (): void {
    Dark.set(userSettings.value.darkMode)
    const rootElm = document.querySelector(':root') as HTMLElement
    const rootComputedStyle = window.getComputedStyle(rootElm)
    if (rootElm && rootComputedStyle) {
      // user set properties
      rootElm.style.setProperty('--jpFontSizeMultiplier', `${userSettings.value.jpFontSizeMultiplier}`)
      rootElm.style.setProperty('--uiFontSizeMultiplier', `${userSettings.value.uiFontSizeMultiplier}`)
      rootElm.style.setProperty('--rubyFontSizeMultiplier', `${userSettings.value.rubyFontSizeMultiplier}`)
      rootElm.style.setProperty('--jpLineSpacingMultiplier', `${userSettings.value.jpLineSpacingMultiplier}`)
      rootElm.style.setProperty('--rubyFontColor', `${userSettings.value.rubyFontColor}`)
      rootElm.style.setProperty('--rubyFontFamily', `${userSettings.value.rubyFontFamily}`)
      rootElm.style.setProperty('--jpFontFamily', `${userSettings.value.jpFontFamily}`)

      // dark/light mode propertiers
      if (userSettings.value.darkMode) {
        rootElm.style.setProperty('--pageBGColor', rootComputedStyle.getPropertyValue('--pageBGColorDark'))
        rootElm.style.setProperty('--boxedSectionBG', rootComputedStyle.getPropertyValue('--boxedSectionBGDark'))
        rootElm.style.setProperty('--boxedSectionOutline', rootComputedStyle.getPropertyValue('--boxedSectionOutlineDark'))
        rootElm.style.setProperty('--borderColor', rootComputedStyle.getPropertyValue('--borderColorDark'))
        rootElm.style.setProperty('--defaultTextColor', rootComputedStyle.getPropertyValue('--defaultTextColorDark'))
      } else {
        rootElm.style.setProperty('--pageBGColor', rootComputedStyle.getPropertyValue('--pageBGColorLight'))
        rootElm.style.setProperty('--boxedSectionBG', rootComputedStyle.getPropertyValue('--boxedSectionBGLight'))
        rootElm.style.setProperty('--boxedSectionOutline', rootComputedStyle.getPropertyValue('--boxedSectionOutlineLight'))
        rootElm.style.setProperty('--borderColor', rootComputedStyle.getPropertyValue('--borderColorLight'))
        rootElm.style.setProperty('--defaultTextColor', rootComputedStyle.getPropertyValue('--defaultTextColorLight'))
      }
    } else {
      throw new Error('global-store::applyUserSettings(): Error with root element or root styles.')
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
      if (userInfo.value) {
        putIntoLocalStorage(userInfo.value, STORAGE_KEYS.USER_INFO)
      }
      // if (userInfo.value) userInfo.value.last_settings_update = Date.now() * 1000
      // uploadUserSettings()
    }
  })

  watch(clientID, () => {
    if (clientID.value) putIntoLocalStorage(clientID.value, STORAGE_KEYS.CLIENT_ID, 'replace')
  })

  watch(offlineState, () => {
    putIntoLocalStorage(offlineState.value, STORAGE_KEYS.OFFLINE_STATE, 'replace')
  }, { deep: true })

  watch(debugSettings, () => {
    putIntoLocalStorage(debugSettings.value, STORAGE_KEYS.DEBUG_SETTINGS, 'replace')
  }, { deep: true })

  userSettings.subscribe({
    next: (/* value: Required<UserSettings> */) => {
      // merge stored settings over to current settings, then diff to get rid of default values
      const storedUserSettings = getFromLocalStorage<Partial<UserSettings>>(STORAGE_KEYS.USER_INFO)
      if (storedUserSettings) {
        merge(userSettings.value, storedUserSettings)
      }
      const resultSettings: Partial<UserSettings> = diffObj(userSettings.value, userSettingsDefaults)

      putIntoLocalStorage(resultSettings, STORAGE_KEYS.USER_SETTINGS, 'replace')
      applyUserSettings()
      // if (userInfo.value) userInfo.value.last_settings_update = Date.now() * 1000
      // uploadUserSettings()
    }
  })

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
    hasPremium1Subscription,
    offlineServiceStatus,
    debugSettings,
    vocabSyncingStatusChange,
    // vocabularyInfoCache, // doesnt work like this
    getVocabLockedItemsCache,
    saveVocabLockedItemsCache,
    openHelpDialog,
    openSettingsDialog,
    closeSettingsDialog,
    setToolbarConfig,
    setCurrentRoute,
    toggleLeftDrawer,
    loadGlobalStoreFromLocalStorage
  }
})
