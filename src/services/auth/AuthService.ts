import { useGlobalStore } from '@/stores/global-store'
import { HttpService } from '@/services/http/HttpService'
import { StorageService } from '@/services/storage/StorageService'
import { AuthRequest, AuthLinkRequest, UserInfo, Nullable, AuthLink, AuthLinkStatusRequest, RequiredFields } from '@/types'
// import { STORAGE_KEYS } from '@/enums'
import { ROUTES } from '@/router/routes'
import Ajv /*, { JSONSchemaType } */ from 'ajv'
import addFormats from 'ajv-formats'
// import { ValidationFailed } from '@/exceptions'
import { storeToRefs } from 'pinia'
// import { defer, from, retry, Subscription } from 'rxjs'
import { Notify, Platform } from 'quasar'
import { i18n } from '@/boot/i18n'
import merge from 'lodash/merge'

type SessionRefreshResponse = {
  userInfo: UserInfo
  last_user_settings_update?: number
  last_vocab_update?: number
  last_user_info_updated?: number // if user some userinfo from another device
}

type SessionRefreshRequest = {
  last_user_settings_update?: string
  last_vocab_sync_date?: string
}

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

const ajv = new Ajv()
addFormats(ajv)
// const userInfoDataAalidator = ajv.compile<UserSessionInfo>(userInfoDataSchema)

export class AuthService {
  private httpService: HttpService
  private globalStore: ReturnType<typeof useGlobalStore>
  // public hasSanctumToken: Promise<boolean>
  // private notSignedInNotice: Nullable<ReturnType<typeof Notify.create>> = null
  // private router: Router
  private storageService: StorageService

  constructor (/* router: Router, */ httpService: HttpService, storageService: StorageService) {
    this.httpService = httpService
    this.storageService = storageService
    this.globalStore = useGlobalStore()
    // this.router = router

    // this.hasSanctumToken = Promise.resolve(false)
  }

  public emailInquiry (email: string): Promise<{user_exists: boolean, with_password: boolean}> {
    return new Promise<{user_exists: boolean, with_password: boolean}>((resolve, reject) => {
      this.httpService.postWithRetry<{email:string}, {user_exists: boolean, with_password: boolean}>(ROUTES.PUB_USERS_EMAIL_INQUIRY, { email }).then((verifyResponse) => {
        resolve(verifyResponse)
      }).catch(err => reject(err))
    })
  }

  public refreshUserSession (): Promise<Nullable<SessionRefreshResponse>> {
    const { appState, userInfo } = storeToRefs(this.globalStore)
    if (!this.globalStore.hasLocalOrInternetConnection) return Promise.resolve(null)
    if (this.globalStore.appState.isRefreshing) return Promise.resolve(null)

    this.globalStore.appState.isRefreshing = true

    const refreshRequst: SessionRefreshRequest = {}
    /*     if (userSettings.value.syncMode && userSettings.value.lastSettingsUpdate) {
      // refreshRequst.lastSettingsUpdate = userSettings.value.lastSettingsUpdate
    } */
    /* if (offlineState.value.offlineMode && offlineState.value.offlineServices.vocabulary.enabled && offlineState.value.offlineServices.vocabulary.last_synced) {
      refreshRequst.last_vocab_sync_date = offlineState.value.offlineServices.vocabulary.last_synced
    } */

    // confirm login status with server
    return new Promise<SessionRefreshResponse>((resolve, reject) => {
      this.httpService.postWithRetry<SessionRefreshRequest, SessionRefreshResponse>(ROUTES.API_USER_SESSION_INFO, refreshRequst).then((sessionRefreshResponse: SessionRefreshResponse) => {
        appState.value.userIsAuthed = true
        if (userInfo.value) merge(userInfo.value, sessionRefreshResponse.userInfo)
        this.globalStore.appState.isRefreshing = false
        resolve(sessionRefreshResponse)
      }).catch((error) => {
        // if response is 401, or 419, then we are likely signed out.
        if ((error.response?.status === 401 || error.response?.status === 419) && !this.globalStore.isFirstTimeUser) {
          // this.globalStore.requestSigninDialog(true)
          appState.value.userIsAuthed = false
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
        this.globalStore.appState.isRefreshing = false
        reject(error)
      })
    })
  }

  public prepareAuthSession (): Promise<boolean> {
    if (Platform.is.electron) {
      return Promise.resolve(true)
    }
    return this.fetchSanctumToken()
  }

  public fetchSanctumToken (): Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      this.httpService.getWithRetry<boolean>(ROUTES.WEB_GET_SANCTUM_COOKIE).then(() => {
        resolve(true)
      }).catch((error) => {
        reject(error)
      })
    })
  }

  /*
  public closeSignInNotice (): void {
    if (this.notSignedInNotice) this.notSignedInNotice()
    this.notSignedInNotice = null
  }
  */

  public signinUser (userCred: AuthRequest): Promise<boolean> {
    const { appState } = storeToRefs(this.globalStore)
    /* if (platformCordova) {
      loginRoute = API_LOGIN_ROUTE_MOBILE
      const clientId = this.storageService.getValue(STORAGE_KEYS.CLEINT_ID)
      if (clientId === null) throw new Error('Device ID has not be created')
      userCred.client_id = parseInt(clientId)
    } */
    const signinRoute = Platform.is.electron ? ROUTES.PUB_BEARER_USERS_SIGNIN : ROUTES.WEB_USERS_SIGNIN
    return new Promise<boolean>((resolve, reject) => {
      this.httpService.postWithRetry<AuthRequest, UserInfo>(signinRoute, userCred).then((userInfoReponse: UserInfo) => {
        /*         if (process.env.DEBUGGING) {
          if (!userInfoDataAalidator(userSessionInfo)) {
            throw new ValidationFailed(userInfoDataAalidator.errors)
          }
        } */
        this.onSignedIn(userInfoReponse)
        resolve(true)
      }).catch((error) => {
        appState.value.userIsAuthed = false
        if (error.response?.status !== 422) { // 422's will occur when users submits wrong password, its not a server error
          Notify.create({
            timeout: 0,
            type: 'negative',
            message: i18n.global.t('Auth.notifications.auth.errors.unkonwn'),
            actions: [
              { label: 'Dismiss', color: 'white', handler: () => { /* ... */ } }
            ]
          })
        }
        reject(error)
      })
    })
  }

  public signupUser (newAccountRequest: AuthRequest): Promise<boolean> {
    const { appState } = storeToRefs(this.globalStore)
    const authRoute = Platform.is.electron ? ROUTES.PUB_BEARER_USERS_SIGNUP : ROUTES.WEB_USERS_SIGNUP
    return new Promise<boolean>((resolve, reject) => {
      this.httpService.postWithRetry<AuthRequest, UserInfo>(authRoute, newAccountRequest).then((userInfoReponse: UserInfo) => {
        this.onSignedIn(userInfoReponse)
        resolve(true)
      }).catch((error) => {
        appState.value.userIsAuthed = false
        Notify.create({
          timeout: 0,
          type: 'negative',
          message: i18n.global.t('Auth.notifications.auth.errors.unkonwn'),
          actions: [
            { label: 'Dismiss', color: 'white', handler: () => { /* ... */ } }
          ]
        })
        reject(error)
      })
    })
  }

  public signoutUser (): Promise<boolean> {
    const authRoute = Platform.is.electron ? ROUTES.API_BEARER_USER_SIGNOUT : ROUTES.API_USER_SIGNOUT
    return new Promise<boolean>((resolve, reject) => {
      this.httpService.postWithRetry<unknown, {result: boolean}>(authRoute).then(() => {
        this.onSignedOut()
        resolve(true)
      }).catch((error) => {
        Notify.create({
          timeout: 0,
          type: 'negative',
          message: i18n.global.t('Auth.notifications.auth.errors.unkonwn'),
          actions: [
            { label: 'Dismiss', color: 'white', handler: () => { /* ... */ } }
          ]
        })
        reject(error)
      })
    })
  }

  public authUserWithGoogle (authReq: { credential: string, client_id: number }): Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      this.httpService.postWithRetry<{ credential: string, client_id: number }, UserInfo>(ROUTES.WEB_USERS_GOOGLE_AUTH, authReq).then((userInfoReponse: UserInfo) => {
        this.onSignedIn(userInfoReponse)
        resolve(true)
      }).catch((error) => {
        reject(error)
      })
    })
  }

  public authUserWithGoogleOauth (authReq: { access_token: string, token_expires: number, client_id: number }): Promise<boolean> {
    return new Promise<boolean>((resolve, reject) => {
      this.httpService.postWithRetry<{ access_token: string, token_expires: number, client_id: number }, UserInfo>(ROUTES.PUB_BEARER_USERS_GOOGLE_AUTH, authReq).then((userInfoReponse: UserInfo) => {
        this.onSignedIn(userInfoReponse)
        resolve(true)
      }).catch((error) => {
        reject(error)
      })
    })
  }

  private onSignedOut () {
    const { appState, userInfo } = storeToRefs(this.globalStore)
    console.log('signing user out. clearing api_token...')
    if (userInfo.value) userInfo.value.api_token = ''
    appState.value.userIsAuthed = false
  }

  private onSignedIn (userInfoResult: UserInfo) {
    const { userInfo, appState } = storeToRefs(this.globalStore)
    console.log('onSignedIn:')
    console.log(userInfoResult)
    if (userInfo.value) {
      merge(userInfo.value, userInfoResult)
    } else {
      console.log('userInfo == null')
      userInfo.value = {
        username: '',
        joined: '',
        roles: [],
        last_auth: 0,
        last_settings_update: 0,
        subscription_packages: [],
        api_token: ''
      }
      merge(userInfo.value, userInfoResult)
    }
    appState.value.userIsAuthed = true
    appState.value.showSigninDialog = false
    /* if (showNotification) {
      Notify.create({
        type: 'info',
        message: i18n.global.t('Auth.notifications.auth.success')
      })
    } */
  }

  public requestClientID (platformFingerprint: string): Promise<number> {
    return new Promise<number>((resolve, reject) => {
      this.httpService.postWithRetry<{platformFingerprint: string}, {client_id: number}>(ROUTES.PUB_USERS_REQUEST_CLIENT_ID, { platformFingerprint }).then((response) => {
        if (response.client_id) {
          return resolve(response.client_id)
        } else {
          reject('Failed to get clientId')
        }
      })
    })
  }

  public requestAuthLink (authLinkRequest: AuthLinkRequest): Promise<AuthLink> {
    return new Promise<AuthLink>((resolve, reject) => {
      this.httpService.postWithRetry<AuthLinkRequest, AuthLink>(ROUTES.PUB_USERS_REQUEST_AUTH_LINK, authLinkRequest).then((response) => {
        if (!process.env.DEBUGGING && response.link_token) return reject('Warning! AuthLink.link_token should only be set in debug mode. You must resolve this issue!')
        resolve(response)
      }).catch(err => reject(err))
    })
  }

  public getAuthLinkStatus (authLinkStatusRequest: AuthLinkStatusRequest): Promise<{visited: boolean}> {
    return new Promise<{visited: boolean}>((resolve, reject) => {
      this.httpService.post<AuthLinkStatusRequest, {visited: boolean}>(ROUTES.PUB_USERS_GET_AUTH_LINK_STATUS, authLinkStatusRequest).then((loginLinkStatus) => {
        resolve(loginLinkStatus.data)
      }).catch(err => reject(err))
    })
  }

  public signinUserWithLink (signinLinkActivation: RequiredFields<AuthRequest, 'auth_link'>): Promise<boolean> {
    const authRoute = Platform.is.electron ? ROUTES.PUB_BEARER_USERS_SIGNIN_WITH_LINK : ROUTES.WEB_USERS_SIGNIN_WITH_LINK
    return new Promise<boolean>((resolve, reject) => {
      this.httpService.postWithRetry<RequiredFields<AuthRequest, 'auth_link'>, UserInfo>(authRoute, signinLinkActivation).then((userInfoReponse) => {
        this.onSignedIn(userInfoReponse)
        resolve(true)
      }).catch(err => reject(err))
    })
  }

  public signupUserWithLink (registerLinkActivation: RequiredFields<AuthRequest, 'auth_link'>): Promise<boolean> {
    const authRoute = Platform.is.electron ? ROUTES.PUB_BEARER_USERS_SIGNUP_WITH_LINK : ROUTES.WEB_USERS_SIGNUP_WITH_LINK
    return new Promise<boolean>((resolve, reject) => {
      this.httpService.postWithRetry<RequiredFields<AuthRequest, 'auth_link'>, UserInfo>(authRoute, registerLinkActivation).then((userInfoReponse) => {
        this.onSignedIn(userInfoReponse)
        resolve(true)
      }).catch(err => reject(err))
    })
  }

  public resetPassword (passwordResetRequest: RequiredFields<AuthRequest, 'auth_link'>): Promise<boolean> {
    const authRoute = Platform.is.electron ? ROUTES.PUB_BEARER_USERS_RESET_PASSWORD : ROUTES.WEB_USERS_RESET_PASSWORD
    return new Promise<boolean>((resolve, reject) => {
      this.httpService.post<RequiredFields<AuthRequest, 'auth_link'>, UserInfo>(authRoute, passwordResetRequest).then((userInfoReponse) => {
        this.onSignedIn(userInfoReponse.data)
        resolve(true)
      }).catch(err => reject(err))
    })
  }
}
