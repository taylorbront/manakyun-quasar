export const enum VOCABULARY_SORT_COLUMN {
  DATE_CREATED = 'created_at',
  JAPANESE = 'text_searchable_kana_only',
  TIMES_QUIZZED = 'times_quizzed',
  LAST_QUIZZED = 'last_quiz',
}

export const enum LIEBIAO_SORT_COLUMN {
  DATE_CREATED = 'created_at',
  TITLE = 'title',
  VOCABULARY_COUNT = 'vocabulary_count',
  TIMES_QUIZZED = 'times_quizzed',
  LAST_QUIZZD = 'last_quizzed',
}

export const enum TAG_SORT_COLUMN {
  DATE_CREATED = 'created_at',
  TITLE = 'title',
  VOCABULARY_COUNT = 'vocabulary_count',
}

export const enum POSTAG_SORT_COLUMN {
  TITLE = 'title',
}

export const enum STORAGE_KEYS {
 USER_SETTINGS = 'user_settings',
 USER_INFO = 'user_info',
 TOKEN = 'token',
 CLIENT_ID = 'client_id',
 OFFLINE_STATE = 'offline_state',
 DEBUG_SETTINGS = 'debug',
 VOCAB_LOCKED_CACHE = 'vocab_locked_cache',
 VOCAB_LAST_SYNC = 'vocab_last_sync'
}

// https://en.wikipedia.org/wiki/Plane_(Unicode)#Basic_Multilingual_Plane
export const enum CJKRANGES {
  KANJI_START = '\u4e00',
  KANJI_END = '\u9faf',
  KANJI_EXTENDED_START = '\u3400',
  KANJI_EXTENDED_END = '\u4dbf',
  HIRAGANA_START = '\u3040',
  HIRAGANA_END = '\u309f',
  KATAKANA_START = '\u30a0',
  KATAKANA_END = '\u30ff',
  CJK_PUNCT_START = '\u3000',
  CJK_PUNCT_END = '\u303f'
}

export const enum VOCABULARY_STATUSES {
  UNFAMILIAR = 'unfamiliar',
  LEARNING = 'learning',
  REVIEWING = 'reviewing',
  MAINTAINING = 'maintaining',
  MASTERED = 'mastered'
}

export const enum SUBSCRIPTION_PACKAGES {
  PREMIUM_1 = 'premium_1'
}

export const enum APP_LANGAUGE {
  ENGLISH = 'en-US',
  CHINESE_TRADITIONAL = 'zh-TW',
  JAPANESE = 'jp'
}
