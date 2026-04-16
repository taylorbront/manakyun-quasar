// import { AppURL } from './classes/AppURL'
import { VOCABULARY_SORT_COLUMN, LIEBIAO_SORT_COLUMN, TAG_SORT_COLUMN, APP_LANGAUGE } from '@/enums'
import type { AsyncComponentLoader, Component, ComputedOptions, MethodOptions, AsyncComponentOptions } from 'vue'
import { RouteLocationNormalizedLoaded } from 'vue-router'
// import { MkFont } from '@/css/fonts/MkFonts'
// import { RouteRecordRaw } from 'vue-router'
import { QScrollArea } from 'quasar'
import { OverflowBehavior, ScrollbarsVisibilityBehavior, ScrollbarsAutoHideBehavior } from 'overlayscrollbars'
// import { UpdateSpec } from 'dexie'
// import Pusher from 'pusher-js'
// import Echo from 'laravel-echo'
/* eslint no-use-before-define: 0 */

declare global {
  interface Window {
    mkBaseURL?: string
    mkCache?: string
    signinComponentCaptchaSubmitted: (token: string) => void
    signinComponentCaptchaExpired: () => void
    onGoogleJWTReceived: (responseJWT: GoogleAuthJWT) => void
    // Pusher?: typeof Pusher // this is needed for laravel echo
    // Echo?: Echo<'reverb'>
    electronAPI: {
      startGoogleSignin: () => void,
      onAuthTokenRecieved: (val: unknown) => void,
      onAuthTokenError: (val: unknown) => void
    }
    audioCtx: AudioContext
  }
}

export type GoogleAuthJWT = {
  clientId: string
  client_id: string
  credential: string
}

export type Nullable<T> = T | null

export type RecursivePartial<T> = {
  [P in keyof T]?: RecursivePartial<T[P]>;
};

export type RecursiveRequired<T> = {
  [K in keyof T]-?: Required<RecursiveRequired<T[K]>>
}

// make field K optional in type T
export type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>

export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;

export type DeepReadOnly<T> = { readonly [key in keyof T]: DeepReadOnly<T[key]> }

export type Optionable<T> = {
  label: string
  value: T
}

/* export type SyncStatus = 'synced' | 'unsynced'
export type OfflineSyncStatus = {
  vocabulary?: SyncStatus
} */
export type JobStatus = 'running' | 'finished' | 'none' | 'error' | 'pending'

export interface ExportVocabularyJobMeta {
  status: JobStatus
  date_from: string
  date_to: string
  size: number,
  vocabulary: {
    chunks: number
  },
  liebiaos: {
    chunks: number
  },
  tags: {
    chunks: number
  },
  postags: {
    chunks: number
  },
}

export type OfflineServiceStatus = 'okay' | 'error'
export type OfflineDataStatus = 'none' | 'downloading' | 'error' | 'downloaded' | 'deleting' | 'pending' | 'paused'
export type SyncingStatus = 'ready' | 'syncing' | 'unsycned' | 'error' | 'none'

export interface VocabularySyncState {
  current_status: SyncingStatus
  previous_status: SyncingStatus
  last_sync_date: number
  sync_target: number
  silent: boolean // if the current sync should be done silently
  sync_result: {
    new_liebiao_data: boolean
    new_tag_data: boolean
    new_vocabulary_data: boolean
  }
}

export type VocabSyncType = 'vocabularies' | 'liebiaos' | 'tags'

export interface GenericSyncItem {
  local_id: number
  global_id: number
  touched: number
  item: string // JSON data of type VocabSyncType
}

export type LiebiaoSyncItem = GenericSyncItem & {
  depth: number
  parent_local_id: number
  parent_global_id: number
}

export interface DownSyncQeury {
  last_global_id: number
  sync_from: number
  sync_to: number
  client_id: number
  type: VocabSyncType
  page_size: number
  depth?: number
}

export interface DownSyncQeuryResult<T = GenericSyncItem> {
  last_global_id: number
  latest: number
  type: VocabSyncType
  items: Array<T>
}

export interface UpSyncRequest<T = GenericSyncItem> {
  upload_time: number
  type: VocabSyncType
  client_id: number
  items: Array<T>
}

export interface UpSyncResult {
  items: Array<{global_id: number, local_id: number, parent_global_id: number, touched: number}>
}

export interface UpstreamDeletesRequest {
  upload_time: number
  type: VocabSyncType
  client_id: number
  items: Array<Omit<DeletedIndexed, 'data_type'>>
}

export interface DownstreamDeletesRequest {
  type: VocabSyncType
  client_id: number
  last_global_id: number
  sync_from: number
  sync_to: number
  page_size: number
}

export interface DownstreamDeletesResponse {
  type: VocabSyncType
  items: Array<Omit<DeletedIndexed, 'data_type'>>
  last_global_id: number
}

export interface UpstreamDeletesResult {
  items: Array<Omit<DeletedIndexed, 'data_type'>>
}

export interface OfflineServiceState {
  enabled: boolean
  status: OfflineDataStatus
  download_progress: number // 4 digits floating percent 99.56%
}

export interface DataTableStatus {
  enabled: boolean
  status: OfflineDataStatus
  download_progress: number // 4 digits floating percent 99.56%
}

export interface DataQueueItem {
  service_name?: OfflineServiceName
  lession_id?: number
}

export type OfflineServiceName = 'vocabulary_suggestions' | 'dictionary'
export type OfflineDataTableName = 'kanjiSearchTerms' | 'kanjisToSuggestions' | 'readingSearchTerms' | 'readingsToSuggestions' | 'vocabularySuggestions' | 'compactEntries'

export type OfflineState = {
  offlineServices: {
    [K in OfflineServiceName]: OfflineServiceState
  }
  dictionary_version: number
  data_tables: {
      [K in OfflineDataTableName]: DataTableStatus
  }
  download_queue: Array<DataQueueItem>
  delete_queue: Array<DataQueueItem>
}

export type ToolbarBtnMode = 'menu' | 'back'
export type ToolbarConfig = {
  /* make sure to update store setter for properties that are functions! */
  title: string
  icon: string
  iconLabel: string
  mode: ToolbarBtnMode
  btnCallback: () => void
  options?: Array<{
    icon: string
    title: string
    btnCallback: () => void
  }>
}

export interface AppState {
  isRefreshing: boolean
  // initAuthCheckFinished: boolean
  userIsAuthed: boolean
  firstPage: boolean // true if user has landed on this page and has not navigated away yet
  history: Array<string>
  drawerOpen: boolean // if the main nav drawer is open
  drawerIsOverlay: boolean // true if the drawer is in overlaymode
  network: boolean // if a network connection is available
  showSigninDialog: boolean
  signinDialogDismissed: boolean
  routeRequirement: RouteRequirement // current route requirement
  appInited: boolean // app init logic has finished (the logic may be ascynchronous, hence a promise)
  scrollBar: Nullable<QScrollArea>
  helpDialogOpen: boolean
  helpDialgPage: Nullable<HelpDialogPage>
  settingsDialogOpen: boolean
  settingsDialogPage: Nullable<SettingsDialogPage>
  currentRoute: Nullable<RouteLocationNormalizedLoaded>
  toolbarConfig: ToolbarConfig
  searchMode: boolean
  timediff_error: boolean // if the client's time differs significantly from the server's time
  doNotSessionRefresh: boolean // sometimes we don't want to refresh the session
  mainPageWidth: number // the width of main page = layout - left navbar
  showAds: boolean
}

export type DebugSettings = {
  showMainPageSizeWidget: boolean
}

export type VocabularyInfoCache = {
  total: number
  progression: {
    unfamiliar: number
    learning: number
    reviewing: number
    maintaining: number
    mastered: number
  }
}

export type VocabLockedItemsCache = {
  locked_tag_ids: Array<number>
  locked_liebiao_ids: Array<number>
}

// export type SettingValue = {[key: string] : undefined | boolean | RubyMode | number | string | SettingValue}

export type ReadingInputMode = 'simple' | 'furigana'

// https://stackoverflow.com/questions/45258216/property-is-not-assignable-to-string-index-in-interface
export interface UserSettings {
  appLang: APP_LANGAUGE
  darkMode: boolean
  jpFontSizeMultiplier: number
  uiFontSizeMultiplier: number
  rubyFontSizeMultiplier: number
  jpFontFamily: string
  rubyFontFamily: string
  jpLineSpacingMultiplier: number
  rubyFontColor: string
  rubyMode: RubyMode
  new_vocab_form: {
    alwaysShowMore: boolean
    readingMode: ReadingInputMode
    vocab_suggestions: boolean
    suggestions_autofill: {
      tags: boolean
      reading: boolean
      variants: boolean // up to two
      examples: boolean // up to two
      englishes: boolean // up to two
    },
    duplicates_warning: boolean
    lock_liebiaos: boolean
    lock_tags: boolean
  }
  liebiao_display: {
    sortOrder: SortOrder
    sortColumn: LIEBIAO_SORT_COLUMN
  },
  tag_display: {
    sortOrder: SortOrder
    sortColumn: TAG_SORT_COLUMN
  }
}

export type UserRole = 'admin' | 'user' | 'tester'

export type SubscriptionPackages = 'premium_0' | 'premium_1'

// The user cannot modify this data
export interface UserInfo {
  username: string
  joined: string
  roles: Array<UserRole>
  last_auth: number
  last_settings_update: number
  subscription_packages: Array<SubscriptionPackages>
  api_token: string
}

export interface OauthToken {
  access_token: string
  scope: string
  token_type: 'Bearer'
  id_token: string
  expiry_date: number
}

export interface AuthRequest {
  credentials?: {
    email: string
    password: string
  }
  auth_link?: {
    link_id: string
    secret: string
  }
  lastSettingsUpdate?: string
  client_id: number
  auth_type: AuthType
  auth_method: AuthMethod
  new_password?: string
}

export type AuthType = 'signin' | 'signup' | 'reset_password' | 'none' | 'google_auth'
export type AuthMethod = 'link' | 'password' | 'none'

export interface AuthLinkRequest {
  email: string
  client_id: number
  auth_type: AuthType
}

export interface AuthLinkStatusRequest {
  client_id: number
  link_id: string
  auth_type: AuthType
}

export interface AuthLink {
  link_id: string
  secret: string
  created_at: number
  expires: number
  link_token?: string // for debugging purposes only, dont send during production!
}

export type CJKSentence = {
  token_stream: Array<JPToken>
}

export type CJKSentenceIndexed = {
  token_stream: string // this is a Array<JPToken> that has been JSON.stringified
  text_searchable_kanji: string // this field is indexed in the db
  text_searchable_kana_only: string // this field is indexed in the db
}

export type Example = CJKSentence & {translation: string}
export type ExampleIndexed = CJKSentenceIndexed & {translation: string}

/** *************************************** */
/** Dictionary types */
export type DictionaryReading = {
  reading_uid: number,
  binraw: string,
  re_inf: Array<string>,
  re_pri: Array<string>,
  re_nokanji?: true,
  sense: Array<DictionarySense>
}

export type DictionaryKanji = {
  kanji_uid: number,
  binraw: string,
  furigana?: Array<Array<JPToken>>
  ke_inf: Array<string>,
  ke_pri: Array<string>,
  r_ele: Array<DictionaryReading>,
  sense: Array<DictionarySense>
}

export type DictionaryGloss = {
  binraw: string,
  gende: string,
  lang: string,
  gloss_type: string
}

export type DictionarySense = {
  sense_uid: number,
  xref: Array<
    {
      ke_ele: DictionaryKanji,
      re_ele: DictionaryReading,
      sense: DictionarySense,
      entry_uid: number
    }
  >,
  ant: [
    {
      ke_ele: DictionaryKanji,
      re_ele: DictionaryReading,
      sense: DictionarySense,
      entry_uid: number
    },
  ],
  field: Array<string>,
  pos: Array<string>,
  misc: Array<string>,
  s_inf: Array<string>,
  dial: Array<string>,
  lsource: Array<
    {
      binraw: string,
      lang: string,
      ls_type: string,
      ls_wasei?: true
    }
  >,
  gloss: Array<DictionaryGloss>
}

export type DictionaryWord = {
  entry_uid: number,
  ent_seq: number,
  k_ele?: Array<DictionaryKanji>
  r_ele: Array<DictionaryReading>
  sense: Array<DictionarySense>
}

export type KanjiSearchTermRecord = {
  kanji_uid: number
  entry_uid: number
  binary_reduced: string
  furiganas: string
  priority: number
}

export type ReadingSearchTermRecord = {
  reading_uid: number
  entry_uid: number
  binary_reduced: string
  furiganas: string
  priority: number
}

export type KanjiToSuggestionRecord = {
  ks_id: number
  kanji_uid: number
  sense_uid: number
}

export type ReadingToSuggestionRecord = {
  rs_id: number
  reading_uid: number
  sense_uid: number
}

export type VocabSuggestionRecord = {
  sense_uid: number
  suggestion: string
}

export type CompactEntryRecord = {
  entry_uid: number
  entry: string
}

type DictionaryDBRecordType = KanjiSearchTermRecord | KanjiToSuggestionRecord | ReadingSearchTermRecord | ReadingToSuggestionRecord | VocabSuggestionRecord | CompactEntryRecord

/** *************************************** */
/** Indexed Audio type */
export type AudioData = {
  global_id: number
  local_id: number
  audioFileID: string
  synced: boolean
  deleted: boolean
  touched: number
  filename: string
  audio_blob: Blob
  speedMultiplier: number
  volumeMultipler: number
  enabled: boolean
  duration: number
  pauseTime: number
  playRange: {min: number, max: number}
  note: string
  order: number
}

export type AudioFileInfo = {
  audioFile?: File
  audioFileName: string
  audioFileID: string
  speedMultiplier: number
  volumeMultipler: number
  enabled: boolean
  duration: number
  pauseTime: number
  playRange: {min: number, max: number}
  note: string
  order: number
}

export type AudioActionRequest = {
  action: AudioAction
  jumpSeek?: number
  freeSeek?: number
  openAudioBarController?: boolean
  audioFileInfo?: AudioFileInfo
  vocabLocalID?: number
}

export type AudioAction = 'play' | 'pause' | 'stop' | 'none' | 'freeSeek' | 'closePlayer' | 'jumpSeek' | 'stopIfNeeded'
export type AudioState = 'playing' | 'stopped' | 'paused' | 'pausing'

/*
    word_id: 348360,
    word_type: 'KNOWN',
    word_position: 12,
    surface_form: '統計',
    pos: '名詞',
    pos_detail_1: 'サ変接続',
    pos_detail_2: '*',
    pos_detail_3: '*',
    conjugated_type: '*',
    conjugated_form: '*',
    basic_form: '統計',
    reading: 'トウケイ',
    pronunciation: 'トーケイ'
*/

export type FuriganaType = 'hiragana' | 'katakana' | 'empty'
// see getCJKComposition() in helpers
// CJKComposition is 'kana' if every char is kana and not kanji
export type CJKComposition = 'kana' | 'kanji' | 'mixed' | 'unknown' | 'notCJK'

export type JPToken = {
  base: string
  furigana?: string
}

export type JPTokenStreamData = {
  tokens: Array<JPToken>
  rubyResult: string
  kanaResult?: string
  category: CJKComposition
}

export type JPTokenStream = JPTokenStreamData & {
  readingInput: string
}

export type FuriganafyRequest = {
  jpText: string
  furiganaType: FuriganaType
}

export type FuriganafyResult = {
  tokenStream: JPTokenStreamData
}

export type DictionarySearchMode = 'exact' | 'starts_with' | 'ends_with' | 'like'
export type VocabularySuggestionsRequest = {
  query_params: {page: number, page_size: number, search_mode: DictionarySearchMode}
  jpText: string
  furiganaType: FuriganaType
}

export type VocabularySuggestion = {
  head: string
  glosses: Array<DictionaryGloss>
  postags?: Array<PosTag>
  furiganas?: Array<{furigana: Array<JPToken>, uc?: boolean}>
}

export type VocabularySuggestionsResponse = {
  total: number
  suggestions: Array<VocabularySuggestion>
}

export type ItemizedPageResult = {
  total: number
  page: number
  taken: number
}

export type DataTree<DataType> = DataType & {children: Array<DataTree<DataType>>, parent: Nullable<DataTree<DataType>>}

export type SortOrder = 'desc' | 'asc'

/** *************************************** */
/** Vocabulary types */

export type DeletedIndexed = {
  id: number
  data_type: VocabSyncType
  global_id: number
  local_id: number
  deleted_at: number
}

export type VocabularyStatus = 'unfamiliar' | 'learning' | 'reviewing' | 'maintaining' | 'mastered'

export interface Vocabulary {
  global_id: number
  local_id: number
  head: CJKSentence
  created_at: string
  status: VocabularyStatus
  synced: boolean
  variants?: Array<CJKSentence>
  last_quiz?: string
  audio_file_local_ids?: Array<number> // local_ids
  translations?: Array<string>
  examples?: Array<Example>
  tags?: Array<Tag>
  postags?: Array<PosTag>
  note?: string
  liebiaos?: Array<Liebiao>
  hint?: string
  no_quiz?: boolean
}

// vocabs are stored in IndexedDB in this type. the other vocab type is for run-time usage
export interface VocabularyIndexed {
  global_id: number
  local_id: number
  synced: number
  head: CJKSentenceIndexed
  created_at: number
  touched: number
  status: VocabularyStatus
  variants?: Array<CJKSentenceIndexed>
  last_quiz?: string
  times_quized?: number
  audio_file_local_ids?: Array<number> // local_ids
  translations?: Array<string>
  examples?: Array<ExampleIndexed>
  tags?: Array<number>
  postags?: Array<number>
  note?: string
  liebiaos?: Array<number>
  hint?: string
  no_quiz?: boolean
}

export type VocabularyQueryParams = {
  sort_order: SortOrder
  sort_column: VOCABULARY_SORT_COLUMN
  page: number
  page_size: number
  query_count: 'all_vocab' | 'queried_only' | 'none'
  search_text_kanji?: string
  search_text_kana?: string
  date_to?: string
  date_from?: string
  tags_include?: Array<number>
  tags_exclude?: Array<number>
  liebiaos_include?: Array<number>
  liebiaos_exclude?: Array<number>
  statuses_include?: Array<string>
  statuses_exclude?: Array<string>
  touched_to?: number
  touched_from?: number
}

export type VocabularyQueryResult = {
  query_result: ItemizedPageResult
  vocabulary_data: Array<Vocabulary>
}

// when creating or editing vocabulary
export type NewVocabularyData = {
  head: CJKSentence
  variants?: Array<CJKSentence>
  status: VocabularyStatus
  audio_files?: Array<AudioFileInfo>
  translations?: Array<string>
  examples?: Array<Example>
  tags?: Array<number>
  postags?: Array<number>
  note?: string
  liebiaos?: Array<number>
  hint?: string
  no_quiz?: boolean
  audio_index?: number
}

export type EditVocabularyData = NewVocabularyData & {
  global_id: number
  local_id: number
  created_at: number
}

export type VocabularySelectionRecord = {
  selection_id: number
  vocab_local_id: number
}

/** *************************************** */
/** Liebiao types */

export interface Liebiao {
  global_id: number
  local_id: number
  synced: boolean
  title: string
  title_path: Array<string>
  created_at: number
  parent_local_id: number
  parent_global_id: number
  depth: number
  vocabulary_count?: number
  total_quizzed?: number
  description?: string
  last_quizzed?: number
  do_quiz?: boolean
}

// https://mikehillyer.com/articles/managing-hierarchical-data-in-mysql/
export interface LiebiaoListed extends Liebiao {
  title_searchable: string
  selected: boolean
  leaves_selected: number
  disabled: boolean
  actionMenu: boolean
}

export interface LiebiaoIndexed extends Omit<Liebiao, 'synced'> {
  title_searchable: string
  touched: number
  synced: number
}

export type LiebiaoQueryParams = {
  query_tree?: {
    type: 'all' | 'branch',
    sort_order: SortOrder
    sort_column: LIEBIAO_SORT_COLUMN
    nodeID?: number
  }
  query_page?: {
    sort_order: SortOrder
    sort_column: LIEBIAO_SORT_COLUMN
    page: number
    page_size: number
    title?: string
    parent_local_id: number
  },
  local_ids?: Array<number>
}

export type LiebiaoQueryResult = {
  query_result: ItemizedPageResult
  liebiao_data?: Array<LiebiaoIndexed>
  liebiao_tree?: Array<DataTree<LiebiaoListed>>
}

export type LiebiaoPreview = Liebiao & {
  vocabularies: Array<Vocabulary>
}

// when creating or editing liebiaos
export type NewLiebiaoData = {
  parent_local_id: number
  parent_global_id: number
  title: string
  title_path: Array<string>
  do_quiz: boolean
  description?: string
  depth: number
  touched: number
  synced: number
}

export type EditLiebiaoData = {
  key: number // local_id of liebiao
  changes: Partial<NewLiebiaoData>
}

/** *************************************** */
/** Tag types */
export interface Tag {
  global_id: number
  local_id: number
  synced: boolean
  created_at: string
  title: string
  description?: string
  vocabulary_count?: number
  do_quiz?: boolean
}

export interface TagIndexed extends Omit<Tag, 'created_at' | 'synced'> {
  title_searchable: string
  touched: number
  created_at: number
  synced: number
}

export interface TagListed extends Tag {
  selected: boolean
  actionMenu: boolean
  title_searchable: string
  visible: boolean
}

export type TagQueryParams = {
  query_page?: {
    sort_order: SortOrder
    sort_column: TAG_SORT_COLUMN
    page: number
    page_size: number
    title?: string
  },
  local_ids?: Array<number>
}

export type TagQueryResult = {
  query_result: ItemizedPageResult
  tag_data: Array<TagListed>
}

// when creating or editing tags
export type NewTagData = {
  title: string
  description?: string
  do_quiz?: boolean
}

export type EditTagData = {
  key: number // local_id of tag
  changes: Partial<NewTagData>
}

/** *************************************** */
/** Postag types */

export interface PosTag {
  id: number
  title: string
  title_raw: string
  description_raw: string
  category: 'SIMPLE' | 'JMDICT' | 'TEXTBOOK'
}

export type RubyMode = 'top' | 'bottom' | 'none'

export type FetchType = 'blob' | 'text'

export type HelpDialogPage = 'new_vocabulary' | 'vocabulary' | 'audio_files'
export type SettingsDialogPage = 'new_vocabulary' | 'vocabulary'

/* eslint-disable-next-line @typescript-eslint/no-explicit-any */
export type ImportedComponent = AsyncComponentLoader<Component<any, any, any, ComputedOptions, MethodOptions>> | AsyncComponentOptions<Component<any, any, any, ComputedOptions, MethodOptions>>

export type RouteRequirement = {
  auth_required?: boolean
  role_requirements?: {
    all_of?: Array<UserRole>
    one_of?: Array<UserRole>
  }
  subscription_package_requirements?: {
    one_of?: Array<SubscriptionPackages>
  }
}

export type OverlayScrollbarOptions = false | {
  paddingAbsolute?: boolean | undefined;
  showNativeOverlaidScrollbars?: boolean | undefined;
  update?: {
      elementEvents?: [elementSelector: string, eventNames: string][] | null | undefined;
      debounce?: number | [timeout: number, maxWait: number] | null | undefined;
      attributes?: string[] | null | undefined;
      ignoreMutation?: ((mutation: MutationRecord) => unknown) | null | undefined;
  } | undefined;
  overflow?: {
      x?: OverflowBehavior | undefined;
      y?: OverflowBehavior | undefined;
  } | undefined;
  scrollbars?: {
      theme?: string | null | undefined;
      visibility?: ScrollbarsVisibilityBehavior | undefined;
      autoHide?: ScrollbarsAutoHideBehavior | undefined;
      autoHideDelay?: number | undefined;
      autoHideSuspend?: boolean | undefined;
      dragScroll?: boolean | undefined;
      clickScroll?: boolean | undefined;
      pointers?: string[] | null | undefined;
  } | undefined;
} | null | undefined

export type BroadcastMessage = {
  timestamp: number
}
