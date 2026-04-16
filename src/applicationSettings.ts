// indexedDB database settings
// https://dexie.org/docs/Tutorial/Design#database-versioning
export const DATABASE_VERSION = 1

export const MAX_HISTORY_SAVED = 10
export const TOAST_TIMEOUT = 4000
export const AUDIO_FILE_CHUNK_SIZE = 30
export const VOCABULARY_MAX_VARIANTS = 3
export const VOCABULARY_MAX_ENGLISHES = 6
export const VOCABULARY_MAX_EXAMPLES = 20
export const VOCABULARY_MAX_AUDIO_FILE_SIZE = 5000000 // 3 MB = 3000 kB = 3000000 B
export const VOCABULARY_MAX_AUDIO_FILE_COUNT = 6
export const MAX_LIEBIAO_DEPTH = 12
export const SYNC_CHUNK_SIZE = 3
export const USER_INPUT_SEP_CHAR = '⚔⚘♷'
export const ID_LIST_SEP_CHAR = '>'
export const FURIGANA_PLACEHOLDER = '??'

export const LIEBIAO_DO_QUIZ_DEFAULT = true
export const TAG_DO_QUIZ_DEFAULT = true
export const TOOLTIP_DELAY = 700
export const TOOLTIP_DELAY_SHORTER = 300
export const TOOLTIP_DELAY_LONGER = 850

// Audio player settings
export const AUDIO_PLAYER_JUMP_SIZE = 5 // in seconds

export const PASSWORD_MIN_LENGTH = 6
export const PASSWORD_MAX_LENGTH = 24

export const DATABASE_SIZE_VOCABULARY_SUGGESTIONS = '~ 130 MB (0.13 GB)'
export const DATABASE_SIZE_DICTIONARY = '~ 130 MB (0.1 GB)'

export const DICTIONARY_DOWNLOAD_PACKET_SIZE = 2000
export const DICTIONARY_DOWNLOAD_CHUNK_SIZE = 200
export const MISSING_TEXT_TOKEN = '[Missing Text]'
