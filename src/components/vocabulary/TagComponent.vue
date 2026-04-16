<template>
  <div class="fit column justify-start no-wrap" :class="{'q-px-md':!appMode, 'q-pb-sm':!appMode,  'q-pa-sm':appMode, 'q-pt-sm': props.popUpMode}">
    <div class="row items-center justify-center">
      <div class="col tag-list-header">
        <div class="row items-center justify-between">
          <p class="q-my-none ui-fsize-12">{{ props.selectionMode ? $i18n.t('TagComponent.titles.select_tags') : $i18n.t('TagComponent.titles.tag_count', [tagCount]) }}</p>
          <q-btn class="btn-flat" flat dense no-caps color="clickable-widget-color" icon="add" label="New Tag" @click="openTagDialog('new')"/>
        </div>
        <q-input class="" outlined square v-model="searchText" dense placeholder="Search tags..." clearable>
          <template v-slot:prepend>
            <q-icon name="search" />
          </template>
        </q-input>

        <div class="row items-center justify-between">
          <q-btn class="btn-flat" dense flat color="clickable-widget-color" icon="sort" no-caps label="Sort">
            <q-popup-proxy v-model="sortMenu" anchor="bottom left" self="top left">
              <q-card flat bordered>
                <q-list>
                  <q-item tag="label">
                    <q-item-section>
                      <q-item-label>{{ userSettings.tag_display.sortOrder === 'asc' ? $i18n.t('TagComponent.labels.acsending') : $i18n.t('TagComponent.labels.descending') }}</q-item-label>
                    </q-item-section>
                    <q-item-section avatar>
                      <q-toggle v-model="userSettings.tag_display.sortOrder" true-value="asc" false-value="desc" />
                    </q-item-section>
                  </q-item>
                </q-list>
                <q-separator />
                <q-list>
                  <q-item tag="label">
                    <q-item-section avatar>
                      <q-radio v-model="userSettings.tag_display.sortColumn" :val="TAG_SORT_COLUMN.DATE_CREATED" />
                    </q-item-section>
                    <q-item-section>
                      <q-item-label>{{ $i18n.t('TagComponent.labels.created_at') }}</q-item-label>
                    </q-item-section>
                  </q-item>

                  <q-item tag="label">
                    <q-item-section avatar>
                      <q-radio v-model="userSettings.tag_display.sortColumn" :val="TAG_SORT_COLUMN.TITLE"/>
                    </q-item-section>
                    <q-item-section>
                      <q-item-label>{{ $i18n.t('TagComponent.labels.tag_name') }}</q-item-label>
                    </q-item-section>
                  </q-item>

                  <q-item tag="label">
                    <q-item-section avatar>
                      <q-radio v-model="userSettings.tag_display.sortColumn" :val="TAG_SORT_COLUMN.VOCABULARY_COUNT"/>
                    </q-item-section>
                    <q-item-section>
                      <q-item-label>{{ $i18n.t('TagComponent.labels.vocab_count') }}</q-item-label>
                    </q-item-section>
                  </q-item>

                </q-list>
              </q-card>
            </q-popup-proxy>
          </q-btn>
          <q-btn class="btn-flat" dense flat color="clickable-widget-color" no-caps label="More" icon-right="expand_more">
            <q-popup-proxy v-model="moreMenu" auto-close anchor="bottom right" self="top right">
              <q-card flat bordered>
                <q-list>
                  <q-item clickable @click="refreshTags(true)">
                    <q-item-section avatar><q-icon name="refresh"/></q-item-section>
                    <q-item-section>Refresh</q-item-section>
                  </q-item>
                </q-list>
              </q-card>
            </q-popup-proxy>
          </q-btn>
        </div>
      </div>
    </div>

    <OverlayScrollbarsComponent defer :options="scrollbarOptions">
      <div v-if="tagLoading">
        <GenericCardSkel></GenericCardSkel>
      </div>
      <div v-else-if="tagLoadFinished" style="display: grid;" class="fit">
        <q-list v-if="tagData.length > 0" :class="{'no-pointer-events': tagRefreshing}" style="grid-row: 1; grid-column: 1;">
          <q-item v-for="tag in tagData" v-bind:key="tag.local_id" clickable @click="onNodeClicked(tag)" :dense="!appMode">
              <div class="full-width row justify-start items-center" :class="{'text-weight-bold': tag.selected, 'selected-tag': tag.selected, 'text-primary': !props.selectionMode && tag.selected}">
                <q-checkbox v-if="props.selectionMode" v-model="tag.selected" @update:model-value="onNodeSelected(tag)"/>
                <q-icon name="sell" class="q-mr-sm"/>
                <p class="q-my-none" :class="{'text-body1': !tag.selected}">{{ tag.title }}</p>
                <q-btn v-if="!tag.synced" flat round color="grey-6" icon="cloud_upload" class="q-mx-xs" />
                <q-btn class="btn-flat" flat round icon="more_horiz" @click.stop.prevent>
                  <q-popup-proxy v-model="tag.actionMenu" auto-close>
                    <q-card flat bordered>
                        <q-list>

                          <q-item clickable @click="openTagDialog('edit', tag)">
                            <q-item-section avatar><q-icon name="edit"/></q-item-section>
                            <q-item-section>Edit tag</q-item-section>
                          </q-item>

                          <q-item clickable @click="openTagDialog('delete', tag)">
                            <q-item-section avatar><q-icon name="delete"/></q-item-section>
                            <q-item-section>Delete tag</q-item-section>
                          </q-item>

                          <q-item clickable @click="openTagDialog('empty', tag)">
                            <q-item-section avatar><q-icon name="clear_all"/></q-item-section>
                            <q-item-section>Empty tag</q-item-section>
                          </q-item>

                          <q-item clickable @click="openTagDialog('convert', tag)">
                            <q-item-section avatar><q-icon name="new_label"/></q-item-section>
                            <q-item-section>Convert tag to list</q-item-section>
                          </q-item>

                          <q-item clickable @click="openTagDialog('new', tag)">
                            <q-item-section avatar><q-icon name="move_up"/></q-item-section>
                            <q-item-section>Transfer tag</q-item-section>
                          </q-item>

                          <q-item clickable @click="copyTagName(tag)">
                            <q-item-section avatar><q-icon name="content_copy"/></q-item-section>
                            <q-item-section>Copy tag name</q-item-section>
                          </q-item>
                        </q-list>
                    </q-card>
                  </q-popup-proxy>
                </q-btn>
              </div>
          </q-item>
        </q-list>
        <div v-else class="column justify-center items-center fit" style="grid-row: 1; grid-column: 1;">
          <p class="q-py-sm q-my-none text-center text-body1">{{ $i18n.t('TagComponent.no_tags_available') }}</p>
          <q-btn class="q-my-sm" dense color="primary" icon="add" label="New Tag" @click="openTagDialog('new')"/>
        </div>
        <div style="grid-row: 1; grid-column: 1;" class="fit row justify-center items-center" :class="{'dimmed':tagRefreshing}">
          <q-spinner-pie v-show="tagRefreshing" color="primary" size="4em"/>
        </div>
      </div>
    </OverlayScrollbarsComponent>

    <template v-if="props.selectionMode" >
      <div id="tag-footer" style="box-sizing: border-box;">
        <div class="row q-px-sm q-pb-sm items-center justify-between">
          <q-btn flat dense color="red" icon="deselect" :label="clearSelectionLabel" @click="resetTags"/>
        </div>

        <div class="row q-px-sm q-pb-sm justify-around q-pt-sm">
          <q-btn color="primary" label="Apply" @click="onTagOkay" />
          <q-btn color="red" label="Cancel" @click="emit('closeButton')" />
        </div>
      </div>
    </template>
  </div>

  <MKDialoge cardClasses="q-py-sm q-px-md edit-tag-card" v-model="tagDialog"
      square bordered flat @hide="onTagDialogHide">
      <q-form @submit="confirmTagDialog">
        <p class="text-h6 q-mb-sm">{{ tagDialogTitle }}</p>
        <div v-if="tagDialogMode === 'new' || tagDialogMode === 'edit'">
          <p class="q-my-none">Name</p>
          <q-input outlined dense v-model="upsertTagInput.title" :hint="tagNameHint"></q-input>
          <p class="q-mb-none q-mt-md">Description</p>
          <q-input outlined dense v-model="upsertTagInput.description"></q-input>
          <q-checkbox class="q-mt-sm" v-model="upsertTagInput.do_quiz" label="Include vocabulary from this tag in Instant Quizes"/>
          <div class="row justify-around q-my-sm">
            <q-btn color="primary" label="Ok" :loading="tagSavingLoader" type="submit"/>
            <q-btn color="red" label="Cancel" @click="onTagDialogHide"/>
          </div>
        </div>
        <div v-else-if="tagDialogMode === 'delete'">
          <p class="text-body1 q-my-sm">The following tag will be deleted:</p>

          <q-checkbox class="q-mt-sm" v-model="deleteVocabsFromTag" label="Also delete the vocabulary on these tag" />
          <div class="row justify-around q-my-sm">
            <q-btn color="primary" label="Ok" :loading="tagSavingLoader" type="submit"/>
            <q-btn color="red" label="Cancel" @click="onTagDialogHide"/>
          </div>
        </div>
        <div v-else>
          <p>function not implemented yet</p>
        </div>
      </q-form>
  </MKDialoge>
</template>

<script setup lang="ts">
import { inject, ref, Ref, computed, onUnmounted, watch } from 'vue'
import { BROADCAST_SERVICE_KEY, VOCABULARY_SERVICE_KEY, PLATFORM_APP_MODE, UI_SETTING_OVERLAY_SCROLLBARS } from '@/services/keys'
import type { VocabularyService } from '@/services/vocabulary/VocabularyService'
import { BroadcasterService } from '@/services/broadcaster/BroadcasterService'
import { useGlobalStore } from '@/stores/global-store'
import { storeToRefs } from 'pinia'
import { useQuasar } from 'quasar'
import { useI18n } from 'vue-i18n'
import 'overlayscrollbars/overlayscrollbars.css'
import { OverlayScrollbarsComponent } from 'overlayscrollbars-vue'
import { TagListed, EditLiebiaoData, NewTagData, OverlayScrollbarOptions, Nullable, TagQueryParams, TagQueryResult } from '@/types'
import { TAG_DO_QUIZ_DEFAULT } from '@/applicationSettings'
import GenericCardSkel from '@/components/loaders/GenericCardSkel.vue'
import { minDelayIfNotLoaded, gracefulLoad } from '@/helpers/helpers'
import { Subscription, ReplaySubject } from 'rxjs'
import MKDialoge from '@/components/dialogs/MKDialog.vue'
import { TAG_SORT_COLUMN } from '@/enums'

const appMode = inject<boolean>(PLATFORM_APP_MODE)
const broadcasterService = inject<BroadcasterService>(BROADCAST_SERVICE_KEY)
const vocabularyServiceAsync = inject<Promise<VocabularyService>>(VOCABULARY_SERVICE_KEY)
const scrollbarOptions = inject<OverlayScrollbarOptions>(UI_SETTING_OVERLAY_SCROLLBARS)

if (appMode === undefined) {
  throw new Error('appMode injected var is missing')
}
if (scrollbarOptions === undefined) {
  throw new Error('scrollbarOptions not found')
}
if (vocabularyServiceAsync === undefined) {
  throw new Error('vocabularyServiceAsync not found')
}
if (broadcasterService === undefined) {
  throw new Error('broadcasterService not found')
}

interface Props {
  tagLoadingSub?: ReplaySubject<boolean>
  tagDataIsInjected?: boolean
  selectionMode?: boolean,
  popUpMode?: boolean
}
const props = withDefaults(defineProps<Props>(), {
  selectionMode: false,
  popUpMode: false
})

const tagData = inject<Ref<Array<TagListed>>>('tagData', ref([]))
const selectedTags = inject<Ref<Array<TagListed>>>('selectedTags', ref([]))
// let tempSelectedTags: Array<TagListed> = []
let cachedTags: Array<TagListed> = []
let tagLoadingStatusSub: Nullable<Subscription> = null
let tagRefreshingStatusSub: Nullable<Subscription> = null
const tagLoadFinished = ref(false)
const tagLoading = ref(false)
const tagRefreshing = ref(false)
const tagSavingLoader = ref(false)
let tagSavingStatusSub: Nullable<Subscription> = null
const deleteVocabsFromTag = ref(false)
const keepPersistent = ref(false)
const searchText = ref('')
const tagLiebiaoWarning = ref(false)

type TagDialogMode = 'copy' | 'new' | 'edit' | 'delete' | 'view' | 'empty' | 'convert' | 'transfer' | 'none'
type EmitTypes = {
  // (e: 'onEditVocabForm', vocab: Vocabulary): void,
  (e: 'okayButton'): void,
  (e: 'closeButton'): void,
}
const emit = defineEmits<EmitTypes>()

const globalStore = useGlobalStore()
const { userSettings } = storeToRefs(globalStore)
const $q = useQuasar()
const $i18n = useI18n()
const upsertTagInput: Ref<TagListed> = ref({
  global_id: 0,
  local_id: 0,
  synced: false,
  created_at: '',
  title: '',
  title_searchable: '',
  description: '',
  vocabulary_count: 0,
  do_quiz: false,
  selected: false,
  actionMenu: false,
  visible: false
})
const sortMenu = ref(false)
// const sortOrder: Ref<SortOrder> = ref('asc')
// const sortColumn: Ref<LIEBIAO_SORT_COLUMN> = ref(LIEBIAO_SORT_COLUMN.DATE_CREATED)
const moreMenu = ref(false)
const tagDialogMode: Ref<TagDialogMode> = ref('none')
const tagCount = ref(0)
const tagDialog = ref(false)
const selectedCount = ref(0)
const clearSelectionLabel = computed(() => {
  return `Clear Selection (${selectedCount.value})`
})
let sortMenuCloseTimer: Nullable<ReturnType<typeof setTimeout>> = null

function isTagNameValid (title: string): boolean {
  return tagTitleValidationRule1(title)
}

function tagTitleValidationRule1 (title: string): boolean {
  return title.length > 0
}

const showTagHint = ref(false)
const tagNameHint = computed(() => {
  if (!showTagHint.value) return ''
  if (tagLiebiaoWarning.value) return 'Tag already exists'
  if (!tagTitleValidationRule1(upsertTagInput.value.title)) return 'Tag name cannot be empty'
  return ''
})

watch(sortMenu, () => {
  if (sortMenu.value && sortMenuCloseTimer) {
    clearTimeout(sortMenuCloseTimer)
  }
})

watch(() => userSettings.value.tag_display.sortOrder, () => {
  sortMenuCloseTimer = setTimeout(() => {
    sortMenu.value = false
  }, 300)
  refreshTags()
})

watch(() => userSettings.value.tag_display.sortColumn, () => {
  sortMenuCloseTimer = setTimeout(() => {
    sortMenu.value = false
  }, 300)
  refreshTags()
})

function copyTagName (selectedTag: TagListed) {
  navigator.clipboard.writeText(selectedTag.title).then(() => {
    $q.notify({
      type: 'positive',
      message: $i18n.t('TagComponent.notifications.tag.copied.success')
    })
  }).catch(err => {
    console.error(err)
    $q.notify({
      type: 'positive',
      message: $i18n.t('TagComponent.notifications.tag.copied.failed')
    })
  })
}

const tagDialogTitle = computed(() => {
  switch (tagDialogMode.value) {
    case 'copy':
      return $i18n.t('TagComponent.titles.copy_tag')
    case 'new':
      return $i18n.t('TagComponent.titles.create_tag')
    case 'edit':
      return $i18n.t('TagComponent.titles.edit_tag')
    case 'delete':
      return $i18n.t('TagComponent.titles.delete_tag')
    case 'view':
      return $i18n.t('TagComponent.titles.view_tag')
    case 'convert':
      return $i18n.t('TagComponent.titles.convert_tag')
    case 'empty':
      return $i18n.t('TagComponent.titles.empty_tag')
    case 'transfer':
      return $i18n.t('TagComponent.titles.transfer_tag')
    default:
      return $i18n.t('TagComponent.titles.tag')
  }
})

watch(() => upsertTagInput.value.title, () => {
  showTagHint.value = true
  tagLiebiaoWarning.value = false
})

function openTagDialog (dialogMode: TagDialogMode, selectedNode?: TagListed) {
  tagDialogMode.value = dialogMode
  tagDialog.value = true
  cachedTags = []
  switch (tagDialogMode.value) {
    case 'copy':
      break
    case 'new':
      break
    case 'edit':
      if (selectedNode) {
        cachedTags = [selectedNode]
        upsertTagInput.value.title = selectedNode.title
        upsertTagInput.value.description = selectedNode.description ?? ''
        upsertTagInput.value.do_quiz = selectedNode.do_quiz
      } else throw new Error('No node was selected for edit')
      break
    case 'delete':
      if (!selectedNode) throw new Error('')
      cachedTags = [selectedNode]
      break
    case 'view':
      break
    case 'convert':
      break
    case 'empty':
      break
    case 'transfer':
      break
    default:
      break
  }
}

function onTagOkay () {
  selectedTags.value = []
  tagData.value.forEach((selectedTag) => {
    if (selectedTag.selected) selectedTags.value.push(selectedTag)
  })
  emit('okayButton')
}

function resetTags () {
  tagData.value.forEach(daTag => {
    daTag.selected = false
  })
  selectedCount.value = 0
}

function onNodeClicked (tag: TagListed) {
  tag.selected = !tag.selected
  onNodeSelected(tag)
}

function onNodeSelected (tag: TagListed) {
  keepPersistent.value = true

  if (!props.selectionMode) {
    // if not in selectionMode, then ensure only one tag is selected at a time
    if (tag.selected) {
      tagData.value.forEach(daTag => {
        if (daTag.local_id !== tag.local_id) {
          daTag.selected = false
        }
      })
    }
  } else {
    for (let i = 0; i < tagData.value.length; i++) {
      if (tagData.value[i].local_id === tag.local_id) {
        tagData.value[i].selected = tag.selected
        break
      }
    }
    selectedCount.value += tag.selected ? 1 : -1
  }
}

// form calls this one
function confirmTagDialog () {
  tagLiebiaoWarning.value = false
  const tagAction = new Promise<boolean>((resolve, reject) => {
    validateTagDialog().then(() => {
      submitTagDialog().then(() => {
        if (!vocabularyServiceAsync) throw new Error('refreshTags() - vocabularyServiceAsync not found')

        const tagQueryParams: Nullable<TagQueryParams> = {
          query_page: {
            sort_order: 'asc',
            sort_column: TAG_SORT_COLUMN.DATE_CREATED,
            page: 0,
            page_size: 10,
            title: searchText.value
          }
        }

        vocabularyServiceAsync.then((vocabularyService) => {
          vocabularyService.getTags(tagQueryParams).then((tagQueryResult: TagQueryResult) => {
            if (tagQueryResult.tag_data) {
              tagCount.value = tagQueryResult.tag_data.length
              tagData.value = tagQueryResult.tag_data
              resolve(true)
            } else {
              console.error('Tag data not found')
            }
          }).catch(err => {
            console.error(err)
            reject(err)
          })
        })
      }).catch(err => reject(err))
    }).catch(err => reject(err))
  })

  tagSavingStatusSub = gracefulLoad(tagAction).subscribe({
    next: ({ loader }) => {
      tagSavingLoader.value = loader
    },
    error: (err) => {
      console.error(err)
      tagSavingLoader.value = false
      tagSavingStatusSub?.unsubscribe()
    },
    complete: () => {
      showTagHint.value = false
      tagSavingLoader.value = false
      tagSavingStatusSub?.unsubscribe()
      onTagDialogHide()
    }
  })
}

function validateTagDialog (): Promise<boolean> {
  showTagHint.value = true
  if (tagDialogMode.value === 'edit' || tagDialogMode.value === 'new') {
    if (!isTagNameValid(upsertTagInput.value.title)) {
      return Promise.reject('Tag name not valid')
    }
    return new Promise<boolean>((resolve, reject) => {
      const tagQueryParams: TagQueryParams = {
        query_page: {
          sort_order: 'asc',
          sort_column: TAG_SORT_COLUMN.DATE_CREATED,
          page: 0,
          page_size: 10,
          title: upsertTagInput.value.title
        }
      }
      if (!vocabularyServiceAsync) throw new Error('vocabularyServiceAsync is missing')
      vocabularyServiceAsync.then((vocabularyService) => {
        vocabularyService.getTags(tagQueryParams).then((results) => {
          if (tagDialogMode.value === 'new') {
            if (results.query_result.taken > 0) {
              tagLiebiaoWarning.value = true
              reject('Tag already exists')
            } else {
              resolve(true)
            }
          } else if (tagDialogMode.value === 'edit') {
            if (cachedTags.length <= 0) throw new Error('cachedTags missing')
            if (results.tag_data && results.tag_data.length > 0) {
              for (let i = 0; i < results.tag_data.length; i++) {
                if (results.tag_data[i].local_id !== cachedTags[0].local_id) {
                  tagLiebiaoWarning.value = true
                  reject('Tag already exists')
                  break
                }
              }
              resolve(true)
            } else {
              resolve(true)
            }
          }
        })
      })
    })
  }
  return Promise.resolve(true)
}

function submitTagDialog (): Promise<boolean> {
  console.log('submitTagDialog')
  let tagAction = Promise.resolve(true)
  switch (tagDialogMode.value) {
    case 'new': {
      const tagUpsertData: NewTagData = {
        title: upsertTagInput.value.title,
        description: upsertTagInput.value.description ?? '',
        do_quiz: upsertTagInput.value.do_quiz === undefined ? TAG_DO_QUIZ_DEFAULT : upsertTagInput.value.do_quiz
      }
      if (!vocabularyServiceAsync) throw new Error('vocabularyServiceAsync is missing')
      tagAction = new Promise<boolean>((resolve, reject) => {
        vocabularyServiceAsync.then((vocabularyService) => {
          vocabularyService.addTags([tagUpsertData]).then(() => {
            $q.notify({
              type: 'positive',
              message: $i18n.t('TagComponent.notifications.tag.created.success')
            })
            resolve(true)
          }).catch(err => {
            $q.notify({
              type: 'negative',
              message: $i18n.t('TagComponent.notifications.tag.created.failed')
            })
            reject(err)
          })
        })
      })
      break
    }
    case 'edit': {
      if (cachedTags.length <= 0) throw new Error('confirmTagDialog() - cachedTag is empty')
      const tagUpsertData: EditLiebiaoData = {
        key: cachedTags[0].local_id,
        changes: {
          title: upsertTagInput.value.title,
          description: upsertTagInput.value.description,
          do_quiz: upsertTagInput.value.do_quiz
        }
      }
      tagAction = new Promise<boolean>((resolve, reject) => {
        vocabularyServiceAsync?.then((vocabService) => {
          vocabService.updateTags([tagUpsertData]).then(() => {
            $q.notify({
              type: 'positive',
              message: $i18n.t('TagComponent.notifications.tag.edited.success')
            })
            resolve(true)
          }).catch(err => {
            $q.notify({
              type: 'negative',
              message: $i18n.t('TagComponent.notifications.tag.edited.failed')
            })
            reject(err)
          })
        }).catch(err => console.error(err))
      })
      break
    }
    case 'delete': {
      tagAction = new Promise<boolean>((resolve, reject) => {
        vocabularyServiceAsync?.then((vocabService) => {
          vocabService.deleteTags(cachedTags).then(() => {
            $q.notify({
              type: 'positive',
              message: $i18n.t('TagComponent.notifications.tag.deleted.success.singular')
            })
            resolve(true)
          }).catch(err => {
            $q.notify({
              type: 'positive',
              message: $i18n.t('TagComponent.notifications.tag.deleted.failed.singular')
            })
            reject(err)
          })
        })
      })
      break
    }
    case 'view':
      console.log('ffew')
      break
    case 'convert':
      console.log('ffew')
      break
    case 'empty':
      console.log('ffew')
      break
    case 'transfer':
      console.log('ffew')
      break
    default:
      console.log('ffew')
      break
  }

  return tagAction
}

function onTagDialogHide () {
  tagDialog.value = false
  upsertTagInput.value = {
    global_id: 0,
    local_id: 0,
    synced: false,
    created_at: '',
    title: '',
    title_searchable: '',
    description: '',
    vocabulary_count: 0,
    do_quiz: false,
    selected: false,
    actionMenu: false,
    visible: false
  }
  tagDialogMode.value = 'none'
  cachedTags = []
  tagLiebiaoWarning.value = false
  showTagHint.value = false
}

if (props.tagLoadingSub) {
  tagLoadingStatusSub = minDelayIfNotLoaded(props.tagLoadingSub).subscribe({
    next: (val: boolean) => {
      tagLoading.value = val
    },
    error: () => {
      tagLoading.value = false
      tagLoadingStatusSub?.unsubscribe()
    },
    complete: () => {
      selectedCount.value = 0
      selectedTags.value.forEach((selectedTag) => {
        onNodeSelected(selectedTag)
      })
      tagLoadFinished.value = true
      tagLoading.value = false
      tagLoadingStatusSub?.unsubscribe()
    }
  })
} else {
  const tagQueryParams: TagQueryParams = {
    query_page: {
      sort_order: 'asc',
      sort_column: TAG_SORT_COLUMN.DATE_CREATED,
      page: 0,
      page_size: 10
    }
  }

  const initialTagLoad = new Promise<boolean>((resolve, reject) => {
    vocabularyServiceAsync.then((vocabularyService) => {
      vocabularyService.getTags(tagQueryParams).then((tagQueryResult) => {
        if (tagQueryResult.query_result) {
          tagCount.value = tagQueryResult.tag_data.length
          tagData.value = tagQueryResult.tag_data
          selectedCount.value = 0
          selectedTags.value.forEach((selectedTag) => {
            onNodeSelected(selectedTag)
          })
          resolve(true)
        } else {
          console.error('tag data not found')
        }
      }).catch(err => {
        console.error(err)
        reject(err)
      })
    })
  })

  tagLoadingStatusSub = gracefulLoad(initialTagLoad).subscribe({
    next: ({ loader }) => {
      tagLoading.value = loader
    },
    error: err => {
      console.error(err)
      tagLoadingStatusSub?.unsubscribe()
    },
    complete: () => {
      tagLoadFinished.value = true
      tagLoading.value = false
      tagLoadingStatusSub?.unsubscribe()
    }
  })
}

function refreshTags (forceRefreshIcon = false) {
  if (!vocabularyServiceAsync) throw new Error('refreshTags() - vocabularyServiceAsync not found')

  const tagQueryParams: Nullable<TagQueryParams> = {
    query_page: {
      sort_order: 'asc',
      sort_column: TAG_SORT_COLUMN.DATE_CREATED,
      page: 0,
      page_size: 10,
      title: searchText.value
    }
  }

  const refreshAction = new Promise<boolean>((resolve, reject) => {
    vocabularyServiceAsync.then((vocabularyService) => {
      vocabularyService.getTags(tagQueryParams).then((tagQueryResult: TagQueryResult) => {
        if (tagQueryResult.tag_data) {
          tagCount.value = tagQueryResult.tag_data.length
          tagData.value = tagQueryResult.tag_data
          resolve(true)
        } else {
          console.error('Tag data not found')
        }
      }).catch(err => {
        console.error(err)
        reject(err)
      })
    })
  })

  const gracefullRefreshAction = () => {
    if (forceRefreshIcon) return gracefulLoad(refreshAction, 0)
    else return gracefulLoad(refreshAction)
  }

  tagRefreshingStatusSub = gracefullRefreshAction().subscribe({
    next: ({ loader }) => {
      tagRefreshing.value = loader
    },
    error: (err) => {
      console.error(err)
      tagRefreshing.value = false
      tagRefreshingStatusSub?.unsubscribe()
    },
    complete: () => {
      tagRefreshing.value = false
      tagRefreshingStatusSub?.unsubscribe()
    }
  })
}

defineExpose({
  keepPersistent,
  tagCount
})

onUnmounted(() => {
  // TODO
})

</script>

<style>
.edit-tag-card {
  width: 400px;
  max-width: 80vw;
}
</style>

<style scoped>
.scrollbars-delete-dialog {
  height: auto;
  max-height: calc((100vh - 24px - 24px) * 0.7);
  max-width: calc(100vw - 24px - 24px - 8px - 8px);
}
.options-menu {
  width: 120px;
}
.tag-list-header {
  max-width: 500px;
}
.selected-tag {
  font-size: 1.12rem;
}
</style>
