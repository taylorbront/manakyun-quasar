<template>
  <div id="sub-liebiao-wrapper" class="fit column no-wrap" :class="{'q-px-md':!appMode, 'q-pb-sm':!appMode,  'q-pa-sm':appMode, 'q-pt-sm': props.popUpMode}">
    <div id="liebiao-header" class="row items-center justify-center">
      <div class="col liebiao-header">
        <div class="row items-center justify-between">
          <p class="q-my-none text-h6">{{ props.selectionMode ? $i18n.t('LiebiaoComponent.titles.select_lists') : $i18n.t('LiebiaoComponent.titles.list_count', [listCount]) }}</p>
          <q-btn class="btn-flat" flat dense icon="add" label="New List" @click="openLiebiaoDialog('new')"/>
        </div>
        <q-input class="" outlined square v-model="filterText" dense placeholder="Search lists..." clearable>
          <template v-slot:prepend>
            <q-icon name="search" />
          </template>
        </q-input>

        <div class="row items-center justify-between">
          <q-btn class="btn-flat" dense flat icon="sort" label="Sort">
            <q-popup-proxy v-model="sortMenu" anchor="bottom left" self="top left">
              <q-card flat bordered>
                <q-list>
                  <q-item tag="label">
                    <q-item-section>
                      <q-item-label>{{ userSettings.liebiao_display.sortOrder === 'asc' ? $i18n.t('LiebiaoComponent.labels.acsending') : $i18n.t('LiebiaoComponent.labels.descending') }}</q-item-label>
                    </q-item-section>
                    <q-item-section avatar>
                      <q-toggle v-model="userSettings.liebiao_display.sortOrder" true-value="asc" false-value="desc" />
                    </q-item-section>
                  </q-item>
                </q-list>
                <q-separator />
                <q-list>
                  <q-item tag="label">
                    <q-item-section avatar>
                      <q-radio v-model="userSettings.liebiao_display.sortColumn" :val="LIEBIAO_SORT_COLUMN.DATE_CREATED" />
                    </q-item-section>
                    <q-item-section>
                      <q-item-label>{{ $i18n.t('LiebiaoComponent.labels.created_at') }}</q-item-label>
                    </q-item-section>
                  </q-item>

                  <q-item tag="label">
                    <q-item-section avatar>
                      <q-radio v-model="userSettings.liebiao_display.sortColumn" :val="LIEBIAO_SORT_COLUMN.TITLE"/>
                    </q-item-section>
                    <q-item-section>
                      <q-item-label>{{ $i18n.t('LiebiaoComponent.labels.list_name') }}</q-item-label>
                    </q-item-section>
                  </q-item>

                  <q-item tag="label">
                    <q-item-section avatar>
                      <q-radio v-model="userSettings.liebiao_display.sortColumn" :val="LIEBIAO_SORT_COLUMN.VOCABULARY_COUNT"/>
                    </q-item-section>
                    <q-item-section>
                      <q-item-label>{{ $i18n.t('LiebiaoComponent.labels.vocab_count') }}</q-item-label>
                    </q-item-section>
                  </q-item>

                  <q-item tag="label">
                    <q-item-section avatar>
                      <q-radio v-model="userSettings.liebiao_display.sortColumn" :val="LIEBIAO_SORT_COLUMN.TIMES_QUIZZED"/>
                    </q-item-section>
                    <q-item-section>
                      <q-item-label>{{ $i18n.t('LiebiaoComponent.labels.times_quizzed') }}</q-item-label>
                    </q-item-section>
                  </q-item>
                </q-list>
              </q-card>
            </q-popup-proxy>
          </q-btn>
          <q-btn class="btn-flat" dense flat  label="More" icon-right="expand_more">
            <q-popup-proxy v-model="moreMenu" auto-close anchor="bottom right" self="top right">
              <q-card flat bordered>
                <q-list>
                  <q-item clickable @click="refreshLiebiaos(true)">
                    <q-item-section avatar><q-icon name="refresh"/></q-item-section>
                    <q-item-section>Refresh</q-item-section>
                  </q-item>

                  <q-item clickable @click="toggleExpansion(true)">
                    <q-item-section avatar><q-icon name="expand_more"/></q-item-section>
                    <q-item-section>Expand all</q-item-section>
                  </q-item>

                  <q-item clickable @click="toggleExpansion(false)">
                    <q-item-section avatar><q-icon name="expand_less"/></q-item-section>
                    <q-item-section>Collapse all</q-item-section>
                  </q-item>
                </q-list>
              </q-card>
            </q-popup-proxy>
          </q-btn>
        </div>
      </div>
    </div>

    <OverlayScrollbarsComponent id="liebiao-scrollars-list" defer :options="scrollbarOptions" class="flex-grow">
      <div v-if="liebiaoLoading">
        <GenericCardSkel></GenericCardSkel>
      </div>
      <div v-else-if="liebiaoLoadFinished" style="display: grid;" class="fit">
        <q-tree v-if="liebiaoTreeData.length > 0" ref="liebiaoTreeListRef"
          :class="{'no-pointer-events': liebiaoRefreshing}" style="grid-row: 1; grid-column: 1;" :dense="!appMode"
          :nodes="liebiaoTreeData" node-key="local_id" :filter="filterText" :filter-method="filterMethod"
          selected-color="primary" v-model:selected="selectedLiebiaoModel">
          <template v-slot:default-header="prop">
            <div class="row items-center full-width" style="flex-wrap: nowrap;" @click="clickOnNode(prop.node)">
              <q-checkbox v-if="props.selectionMode" v-model="prop.node.selected" @update:model-value="(nodeVal: boolean) => onNodeSelected(prop.node, nodeVal)" />
              <p style="overflow-wrap: normal; text-wrap: nowrap;" class="q-ma-none text-body1"
                :class="{'text-weight-bold':props.selectionMode && prop.node.selected && prop.node.children.length === 0,
                  'selected-liebieo-leaf': props.selectionMode && prop.node.selected && prop.node.leaves_selected === 0 || !props.selectionMode && selectedLiebiaoModel && selectedLiebiaoModel === prop.node.local_id
                }">
                <q-icon name="ballot" class="q-mr-sm"/>{{ prop.node.title }}
              </p>
              <q-btn v-if="!prop.node.synced" flat round color="grey-6" icon="cloud_upload" class="q-mx-xs" />
              <q-btn class="btn-flat" flat round icon="more_horiz" @click.stop.prevent>
                <q-popup-proxy v-model="prop.node.actionMenu" auto-close>
                  <q-card flat bordered>
                    <q-scroll-area style="height: 240px; width: 220px;" visible :thumb-style="thumbStyle">
                    <q-list class="q-mr-sm">
                      <q-item clickable @click="toggleExpansion(true, prop.node)">
                        <q-item-section avatar><q-icon name="expand_more"/></q-item-section>
                        <q-item-section>Expand all children</q-item-section>
                      </q-item>

                      <q-item v-if="prop.node.depth < MAX_LIEBIAO_DEPTH" clickable @click="openLiebiaoDialog('new', prop.node)">
                        <q-item-section avatar><q-icon name="add"/></q-item-section>
                        <q-item-section>New child list</q-item-section>
                      </q-item>

                      <q-item clickable @click="openLiebiaoDialog('edit', prop.node)">
                        <q-item-section avatar><q-icon name="edit"/></q-item-section>
                        <q-item-section>Edit List</q-item-section>
                      </q-item>

                      <q-item clickable @click="openLiebiaoDialog('delete', prop.node)">
                        <q-item-section avatar><q-icon name="delete"/></q-item-section>
                        <q-item-section>Delete List</q-item-section>
                      </q-item>

                      <q-item clickable @click="openLiebiaoDialog('empty', prop.node)">
                        <q-item-section avatar><q-icon name="clear_all"/></q-item-section>
                        <q-item-section>Empty List</q-item-section>
                      </q-item>

                      <q-item clickable @click="openLiebiaoDialog('convert', prop.node)">
                        <q-item-section avatar><q-icon name="new_label"/></q-item-section>
                        <q-item-section>Convert list to tag</q-item-section>
                      </q-item>

                      <q-item clickable @click="openLiebiaoDialog('new', prop.node)">
                        <q-item-section avatar><q-icon name="move_up"/></q-item-section>
                        <q-item-section>Transfer list</q-item-section>
                      </q-item>

                      <q-item clickable @click="copyListName(prop.node)">
                        <q-item-section avatar><q-icon name="content_copy"/></q-item-section>
                        <q-item-section>Copy list name</q-item-section>
                      </q-item>
                    </q-list>
                    </q-scroll-area>
                  </q-card>
                </q-popup-proxy>
              </q-btn>
            </div>
          </template>
        </q-tree>
        <div v-else class="column justify-center items-center fit" style="grid-row: 1; grid-column: 1;">
          <p class="q-py-sm q-my-none text-center text-body1">{{ $i18n.t('LiebiaoComponent.tree.no_nodes') }}</p>
          <q-btn class="q-my-sm" dense color="primary" icon="add" label="New List" @click="openLiebiaoDialog('new')"/>
        </div>
        <div style="grid-row: 1; grid-column: 1;" class="fit row justify-center items-center" :class="{'dimmed':liebiaoRefreshing}">
          <q-spinner-pie v-show="liebiaoRefreshing" color="primary" size="4em"/>
        </div>
      </div>
    </OverlayScrollbarsComponent>

    <template v-if="props.selectionMode" >
      <div id="liebiao-footer" style="box-sizing: border-box;">
        <div class="row q-px-sm q-pb-sm items-center justify-between">
          <q-btn flat dense color="red" icon="deselect" :label="clearSelectionLabel" @click="resetLiebiaoDataTree"/>
        </div>

        <div class="row q-px-sm q-pb-sm justify-around q-pt-sm">
          <q-btn color="primary" label="Apply" @click="onLiebiaoOkay" />
          <q-btn color="red" label="Cancel" @click="emit('closeButton')" />
        </div>
      </div>
    </template>
  </div>

  <MKDialoge cardClasses="q-py-sm q-px-md edit-liebiao-card" v-model="liebiaoDialog"
      square bordered flat @hide="onLiebiaoDialogHide">
      <q-form @submit="confirmLiebiaoDialog">
        <p class="text-h6 q-mb-sm">{{ liebiaoDialogTitle }}</p>
        <div v-if="liebiaoDialogMode === 'new' || liebiaoDialogMode === 'edit'">
          <template v-if="parentLiebiaoList.length > 0">
            <p class="q-mb-none">Parent list:</p>
            <div class="q-mb-sm">
              <q-chip color="primary" text-color="white" icon="ballot" class="q-my-sm">
                <template v-for="(liebiao, index) in parentLiebiaoList" :key="`parentList${index}`">
                  <span>{{ liebiao }}</span>
                  <q-icon v-if="index < parentLiebiaoList.length - 1" size="1.7em" name="chevron_right"/>
                </template>
              </q-chip>
            </div>
          </template>
          <p class="q-my-none">Name</p>
          <q-input outlined dense v-model="upsertLiebiaoInput.title" :hint="liebiaoNameHint"></q-input>
          <p class="q-mb-none q-mt-md">Description</p>
          <q-input outlined dense v-model="upsertLiebiaoInput.description"></q-input>
          <q-checkbox class="q-mt-sm" v-model="upsertLiebiaoInput.do_quiz" label="Include vocabulary from this list in Instant Quizes"/>
          <div class="row justify-around q-my-sm">
            <q-btn color="primary" label="Ok" :loading="liebiaoSavingLoader" type="submit"/>
            <q-btn color="red" label="Cancel" @click="onLiebiaoDialogHide()"/>
          </div>
        </div>
        <div v-else-if="liebiaoDialogMode === 'delete'">
          <div v-if="cachedLiebiao">
            <p>The following list and its children will be deleted:</p>
            <OverlayScrollbarsComponent defer :options="scrollbarOptions" class="scrollbars-delete-dialog q-pr-md">
              <q-tree :nodes="[cachedLiebiao]" node-key="local_id" default-expand-all>
                <template v-slot:default-header="prop">
                  <p style="overflow-wrap: normal; text-wrap: nowrap;" class="q-ma-none text-body1">{{ prop.node.title }}</p>
                </template>
              </q-tree>
            </OverlayScrollbarsComponent>
          </div>
          <div v-else >
            <p class="text-body1 q-my-sm">The following list will be deleted:</p>
            <q-chip color="primary" text-color="white" icon="ballot" class="q-my-sm">
                <template v-for="(liebiao, index) in parentLiebiaoList" :key="`parentList${index}`">
                  <span>{{ liebiao }}</span>
                  <q-icon v-if="index < parentLiebiaoList.length - 1" size="1.7em" name="chevron_right"/>
                </template>
              </q-chip>
          </div>
          <q-checkbox class="q-mt-sm" v-model="deleteVocabsFromList" label="Also delete the vocabulary on these lists" />
          <div class="row justify-around q-my-sm">
            <q-btn color="primary" label="Ok" :loading="liebiaoSavingLoader" type="submit"/>
            <q-btn color="red" label="Cancel" @click="onLiebiaoDialogHide"/>
          </div>
        </div>
        <div v-else>
          <p>function not implemented yet</p>
        </div>
      </q-form>
  </MKDialoge>

  <MKDialoge cardClasses="q-py-sm q-px-md" v-model="liebiaoSpecialError" square bordered flat>
    <div class="column q-pa-sm">
      <div class="row q-pb-sm justify-start items-center">
        <q-icon name="warning" color="orange" size="1.8rem" class="q-mr-sm"/>
        <p class="ui-fsize-13 q-my-none">Error</p>
      </div>
      <p class="ui-fsize-1 q-my-none">{{ liebiaoSpecialErrorMessage }}</p>
      <p class="ui-fsize-1 q-my-none">The list may have been modified while Manakyun was syncing your data.</p>
      <div class="row justify-around items-center q-mt-md">
        <q-btn label="Close" color="red" @click="liebiaoSpecialError = false"/>
      </div>
    </div>
  </MKDialoge>
</template>

<script setup lang="ts">
import { inject, ref, Ref, nextTick, computed, onUnmounted, watch } from 'vue'
import { BROADCAST_SERVICE_KEY, VOCABULARY_SERVICE_KEY, PLATFORM_APP_MODE, UI_SETTING_OVERLAY_SCROLLBARS } from '@/services/keys'
import type { VocabularyService } from '@/services/vocabulary/VocabularyService'
import { BroadcasterService } from '@/services/broadcaster/BroadcasterService'
import { useGlobalStore } from '@/stores/global-store'
import { storeToRefs } from 'pinia'
import { useQuasar, QTree, Notify } from 'quasar'
import { useI18n } from 'vue-i18n'
import 'overlayscrollbars/overlayscrollbars.css'
import { OverlayScrollbarsComponent } from 'overlayscrollbars-vue'
import { EditLiebiaoData, NewLiebiaoData, OverlayScrollbarOptions, DataTree, LiebiaoListed, Nullable, Liebiao, LiebiaoQueryParams, LiebiaoQueryResult } from '@/types'
import { LIEBIAO_DO_QUIZ_DEFAULT, MAX_LIEBIAO_DEPTH } from '@/applicationSettings'
import GenericCardSkel from '@/components/loaders/GenericCardSkel.vue'
import { minDelayIfNotLoaded, gracefulLoad, getLiebiaoTitlePath, makeSearchableText } from '@/helpers/helpers'
import { Subscription, ReplaySubject } from 'rxjs'
import { remove, orderBy, uniqBy } from 'lodash'
import MKDialoge from '@/components/dialogs/MKDialog.vue'
import { LIEBIAO_SORT_COLUMN } from '@/enums'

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
  liebiaoLoadingSub?: ReplaySubject<boolean>
  treeDataIsInjected?: boolean
  selectionMode?: boolean,
  popUpMode?: boolean
}
const props = withDefaults(defineProps<Props>(), {
  treeDataIsInjected: false,
  selectionMode: false,
  popUpMode: false
})

const thumbStyle = ref({
  width: '7px'
})
const liebiaoTreeListRef = ref<InstanceType<typeof QTree> | null>(null)
const liebiaoTreeData = inject<Ref<Array<DataTree<LiebiaoListed>>>>('liebiaoTreeData', ref([]))
const selectedLiebiaos = inject<Ref<Array<DataTree<LiebiaoListed>>>>('selectedLiebiaos', ref([]))
let tempSelectedLiebiaos: Array<DataTree<LiebiaoListed>> = []
let parentLiebiao: Nullable<DataTree<LiebiaoListed>> = null
let cachedLiebiao: Nullable<DataTree<LiebiaoListed>> = null
let pendingLiebiaoInsertions: Array<DataTree<LiebiaoListed>> = []
let pendingLiebiaoDelete: Nullable<DataTree<LiebiaoListed>> = null
let deletedLiebiaoCount = 0
let pendingLiebiaoEdit: Nullable<EditLiebiaoData> = null
let liebiaoLoadingStatusSub: Nullable<Subscription> = null
let liebiaoRefreshingStatusSub: Nullable<Subscription> = null
const liebiaoLoadFinished = ref(false)
const liebiaoLoading = ref(false)
const liebiaoRefreshing = ref(false)
const liebiaoSavingLoader = ref(false)
let liebiaoSavingStatusSub: Nullable<Subscription> = null
const deleteVocabsFromList = ref(false)
const keepPersistent = ref(false)
const selectedLiebiaoId = ref(0)
const syncRefreshNeeded = ref(false)
let syncStateChangelistener: Nullable<Subscription> = null
let refreshNotif: Nullable<ReturnType<typeof Notify.create>> = null
const liebiaoSpecialError = ref(false)
const liebiaoSpecialErrorMessage = ref('')

type LiebiaoDialogMode = 'copy' | 'new' | 'edit' | 'delete' | 'view' | 'empty' | 'convert' | 'transfer' | 'none'
type EmitTypes = {
  // (e: 'onEditVocabForm', vocab: Vocabulary): void,
  (e: 'okayButton'): void,
  (e: 'closeButton'): void,
  (e: 'requestRefresh'): void,
}
const emit = defineEmits<EmitTypes>()

const globalStore = useGlobalStore()
const { userSettings } = storeToRefs(globalStore)
const $q = useQuasar()
const $i18n = useI18n()
const upsertLiebiaoInput: Ref<Liebiao> = ref({
  local_id: 0,
  global_id: 0,
  synced: false,
  created_at: 0,
  title: '',
  title_path: [],
  description: '',
  do_quiz: LIEBIAO_DO_QUIZ_DEFAULT,
  path_ids: '',
  path_titles: '',
  depth: 0,
  parent_local_id: 0,
  parent_global_id: 0
})
const sortMenu = ref(false)
// const sortOrder: Ref<SortOrder> = ref('asc')
// const sortColumn: Ref<LIEBIAO_SORT_COLUMN> = ref(LIEBIAO_SORT_COLUMN.DATE_CREATED)
const moreMenu = ref(false)
const parentLiebiaoList: Ref<Array<string>> = ref([])
const liebiaoDialogMode: Ref<LiebiaoDialogMode> = ref('none')
const filterText = ref('')
const listCount = ref(0)
type TreeFilter = (node: DataTree<LiebiaoListed>, filter: string) => boolean
const filterMethod: TreeFilter = (node, filter) => {
  return node.title_searchable.indexOf(filter) > -1
}
const liebiaoDialog = ref(false)
const selectedCount = ref(0)
const clearSelectionLabel = computed(() => {
  return `Clear Selection (${selectedCount.value})`
})
let sortMenuCloseTimer: Nullable<ReturnType<typeof setTimeout>> = null

const liebiaoEventsReceiverSub = broadcasterService.liebiaosBroadcastReceiver.subscribe({
  next: () => {
    console.log('liebiaos updated!!!!!')
  }
})
const duplicateLiebiaoWarning = ref(false)

function isLiebiaoNameValid (title: string): boolean {
  return liebiaoTitleValidationRule1(title)
}

function liebiaoTitleValidationRule1 (title: string): boolean {
  return title.length > 0
}

const showLiebiaoHint = ref(false)
const liebiaoNameHint = computed(() => {
  if (!showLiebiaoHint.value) return ''
  if (duplicateLiebiaoWarning.value) return 'List already exists'
  if (!liebiaoTitleValidationRule1(upsertLiebiaoInput.value.title)) return 'List name cannot be empty'
  return ''
})

nextTick(() => {
  resetLiebiaoDataTree()
  tempSelectedLiebiaos = []
  selectedLiebiaos.value.forEach((selectedLiebiao) => {
    onNodeSelected(selectedLiebiao, true)
  })
})

const selectedLiebiaoModel = computed({
  get () {
    return props.selectionMode ? null : selectedLiebiaoId.value
  },
  set (selectedID) {
    if (selectedID && !props.selectionMode) selectedLiebiaoId.value = selectedID
  }
})

watch(liebiaoDialog, () => {
  if (!liebiaoDialog.value && syncRefreshNeeded.value) {
    showRefreshNotif()
  }
})

watch(sortMenu, () => {
  if (sortMenu.value && sortMenuCloseTimer) {
    clearTimeout(sortMenuCloseTimer)
  }
})

watch(() => userSettings.value.liebiao_display.sortOrder, () => {
  sortMenuCloseTimer = setTimeout(() => {
    sortMenu.value = false
  }, 300)
  refreshLiebiaos()
})

watch(() => userSettings.value.liebiao_display.sortColumn, () => {
  sortMenuCloseTimer = setTimeout(() => {
    sortMenu.value = false
  }, 300)
  refreshLiebiaos()
})

function copyListName (selectedNode: DataTree<LiebiaoListed>) {
  navigator.clipboard.writeText(selectedNode.title).then(() => {
    $q.notify({
      type: 'positive',
      message: $i18n.t('LiebiaoComponent.notifications.liebiao.copied.success')
    })
  }).catch(err => {
    console.error(err)
    $q.notify({
      type: 'positive',
      message: $i18n.t('LiebiaoComponent.notifications.liebiao.copied.failed')
    })
  })
}

const liebiaoDialogTitle = computed(() => {
  switch (liebiaoDialogMode.value) {
    case 'copy':
      return $i18n.t('LiebiaoComponent.titles.copy_list')
    case 'new':
      return $i18n.t('LiebiaoComponent.titles.create_list')
    case 'edit':
      return $i18n.t('LiebiaoComponent.titles.edit_list')
    case 'delete':
      return $i18n.t('LiebiaoComponent.titles.delete_list')
    case 'view':
      return $i18n.t('LiebiaoComponent.titles.view_list')
    case 'convert':
      return $i18n.t('LiebiaoComponent.titles.convert_list')
    case 'empty':
      return $i18n.t('LiebiaoComponent.titles.empty_list')
    case 'transfer':
      return $i18n.t('LiebiaoComponent.titles.transfer_list')
    default:
      return $i18n.t('LiebiaoComponent.titles.list')
  }
})

watch(() => upsertLiebiaoInput.value.title, () => {
  showLiebiaoHint.value = true
  duplicateLiebiaoWarning.value = false
})

function openLiebiaoDialog (dialogMode: LiebiaoDialogMode, selectedNode?: DataTree<LiebiaoListed>) {
  liebiaoDialogMode.value = dialogMode
  liebiaoDialog.value = true
  parentLiebiao = null
  cachedLiebiao = null
  switch (liebiaoDialogMode.value) {
    case 'copy':
      break
    case 'new':
      if (selectedNode) {
        parentLiebiao = selectedNode
        parentLiebiaoList.value = getLiebiaoTitlePath(selectedNode)
        /* const parentNodes = selectedNode.path_titles.split(USER_INPUT_SEP_CHAR)
        if (parentNodes && parentNodes.length > 0) {
          parentLiebiaoList.value = parentNodes
        } */
      }
      break
    case 'edit':
      if (selectedNode) {
        cachedLiebiao = selectedNode
        parentLiebiao = selectedNode.parent ?? null
        upsertLiebiaoInput.value.title = selectedNode.title
        upsertLiebiaoInput.value.description = selectedNode.description ?? ''
        upsertLiebiaoInput.value.do_quiz = selectedNode.do_quiz
      } else throw new Error('No node was selected for edit')
      break
    case 'delete':
      if (!selectedNode) throw new Error('')
      parentLiebiaoList.value = getLiebiaoTitlePath(selectedNode)
      cachedLiebiao = selectedNode
      parentLiebiao = selectedNode.parent ?? null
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

function onLiebiaoOkay () {
  selectedLiebiaos.value = []
  tempSelectedLiebiaos.forEach((selectedLiebiao) => {
    selectedLiebiaos.value.push(selectedLiebiao)
  })
  emit('okayButton')
}

function resetLiebiaoDataTree () {
  selectedCount.value = 0
  tempSelectedLiebiaos = []
  liebiaoTreeData.value.forEach((childNode: DataTree<LiebiaoListed>) => {
    resetLiebiaoDataBranch(childNode)
  })
}

function resetLiebiaoDataBranch (liebiaoTreeNode: DataTree<LiebiaoListed>) {
  liebiaoTreeNode.selected = false
  liebiaoTreeNode.leaves_selected = 0
  if (liebiaoTreeNode.children) {
    liebiaoTreeNode.children.forEach((childNode) => resetLiebiaoDataBranch(childNode))
  }
}

function clickOnNode (liebiaoNode: DataTree<LiebiaoListed>) {
  liebiaoNode.selected = !liebiaoNode.selected
  onNodeSelected(liebiaoNode, liebiaoNode.selected)
}

function onNodeSelected (liebiaoNode: DataTree<LiebiaoListed>, selectionVal: boolean) {
  keepPersistent.value = true
  liebiaoNode.selected = selectionVal

  if (selectionVal) {
    tempSelectedLiebiaos.push(liebiaoNode)
  } else {
    remove(tempSelectedLiebiaos, (selectedLiebiao) => {
      if (selectedLiebiao === liebiaoNode) {
        return true
      }
      return false
    })
  }

  if (liebiaoNode.parent) {
    let currentAncestorNode: Nullable<DataTree<LiebiaoListed>> = liebiaoNode.parent
    while (currentAncestorNode) {
      if (selectionVal) { // selecting
        if (currentAncestorNode.selected) {
          currentAncestorNode.leaves_selected++
          if (currentAncestorNode.leaves_selected === 1) {
            remove(tempSelectedLiebiaos, (selectedLiebiao) => {
              return selectedLiebiao === currentAncestorNode
            })
            break
          }
        } else {
          currentAncestorNode.selected = true
          currentAncestorNode.leaves_selected++
        }
      } else { // deselecting
        currentAncestorNode.leaves_selected--
        if (currentAncestorNode.leaves_selected < 1) {
          currentAncestorNode.selected = false
        }
      }
      currentAncestorNode = currentAncestorNode.parent
    }
  }

  // traverse down and deselect children
  if (!selectionVal) {
    liebiaoNode.leaves_selected = 0
    clearDescendentSelection(liebiaoNode)
  }

  // Get liebiao count
  selectedCount.value = tempSelectedLiebiaos.length
}

function clearDescendentSelection (liebiaoNode: DataTree<LiebiaoListed>) {
  liebiaoNode.selected = false
  remove(tempSelectedLiebiaos, (selectedLiebiao) => {
    return selectedLiebiao === liebiaoNode
  })
  if (liebiaoNode.children) {
    for (let j = 0; j < liebiaoNode.children.length; j++) {
      clearDescendentSelection(liebiaoNode.children[j])
    }
  }
}

function toggleExpansion (expand: boolean, liebiaoNode: Nullable<DataTree<LiebiaoListed>> = null) {
  if (liebiaoNode) {
    if (liebiaoTreeListRef.value) {
      liebiaoTreeListRef.value.setExpanded(liebiaoNode.local_id, expand)
      if (liebiaoNode.children) {
        liebiaoNode.children.forEach((childLiebiao) => {
          toggleExpansion(expand, childLiebiao)
        })
      }
    }
  } else {
    if (liebiaoTreeListRef.value) {
      if (expand) liebiaoTreeListRef.value.expandAll()
      else liebiaoTreeListRef.value.collapseAll()
    }
  }
}

// form calls this one
function confirmLiebiaoDialog () {
  duplicateLiebiaoWarning.value = false
  const liebiaoAction = validateLiebiaoDialog().then((isValid) => {
    if (isValid) {
      return submitLiebiaoDialog()
    } else {
      throw new Error('Liebiao not valid')
    }
  })

  liebiaoSavingStatusSub = gracefulLoad(liebiaoAction).subscribe({
    next: ({ loader }) => {
      liebiaoSavingLoader.value = loader
    },
    error: (err) => {
      console.error(err)
      liebiaoSavingLoader.value = false
      liebiaoSavingStatusSub?.unsubscribe()
    },
    complete: () => {
      showLiebiaoHint.value = false
      liebiaoSavingLoader.value = false
      liebiaoSavingStatusSub?.unsubscribe()
      updateLiebiaoTree()
      onLiebiaoDialogHide()
    }
  })
}

function validateLiebiaoDialog (): Promise<boolean> {
  showLiebiaoHint.value = true
  if (liebiaoDialogMode.value === 'delete') {
    return Promise.resolve(true)
  }
  if (!isLiebiaoNameValid(upsertLiebiaoInput.value.title)) {
    return Promise.reject('Liebiao name not valid')
  }
  if (liebiaoDialogMode.value === 'new') {
    return validateNewLiebiao()
  } else if (liebiaoDialogMode.value === 'edit') {
    return validateEditLiebiao()
  } else {
    return Promise.reject('unrecognized liebiaoDialogMode')
  }
}

function validateNewLiebiao (): Promise<boolean> {
  return new Promise<boolean>((resolve) => {
    if (!vocabularyServiceAsync) throw new Error('vocabularyServiceAsync is missing')
    const liebiaoQueryParams: LiebiaoQueryParams = {
      query_page: {
        sort_order: 'asc',
        sort_column: LIEBIAO_SORT_COLUMN.DATE_CREATED,
        page: 0,
        page_size: 10,
        title: upsertLiebiaoInput.value.title,
        parent_local_id: parentLiebiao ? parentLiebiao.local_id : 0
      }
    }
    vocabularyServiceAsync.then((vocabularyService) => {
      const parentCheck = new Promise<boolean>((_resolve, _reject) => {
        if (parentLiebiao === null) return _resolve(true)
        else {
          const liebiaoQueryParams: LiebiaoQueryParams = {
            local_ids: [parentLiebiao.local_id]
          }
          vocabularyService.getLiebiaos(liebiaoQueryParams).then((parentLiebiao) => {
            if (parentLiebiao.liebiao_data && parentLiebiao.liebiao_data.length > 0) return _resolve(true)
            else _resolve(false)
          }).catch(err => {
            console.error(err)
            return _reject(err)
          })
        }
      })
      parentCheck.then((parentCheckVal) => {
        if (parentCheckVal) {
          // duplicate check
          vocabularyService.getLiebiaos(liebiaoQueryParams).then((results) => {
            if (results.query_result.taken > 0) {
              duplicateLiebiaoWarning.value = true
              return resolve(false)
            } else {
              return resolve(true)
            }
          }).catch(() => {
            console.log('here3')
            liebiaoSpecialError.value = true
            return resolve(false)
          })
        } else {
          liebiaoSpecialError.value = true
          liebiaoSpecialErrorMessage.value = $i18n.t('LiebiaoComponent.errors.failedNewParentDeleted')
          return resolve(false)
        }
      }).catch(() => {
        console.log('here1')
        liebiaoSpecialError.value = true
        return resolve(false)
      })
    }).catch(() => {
      console.log('here2')
      liebiaoSpecialError.value = true
      return resolve(false)
    })
  })
}

function validateEditLiebiao (): Promise<boolean> {
  return new Promise<boolean>((resolve) => {
    const duplicateLiebiaoCheck: LiebiaoQueryParams = {
      query_page: {
        sort_order: 'asc',
        sort_column: LIEBIAO_SORT_COLUMN.DATE_CREATED,
        page: 0,
        page_size: 10,
        title: upsertLiebiaoInput.value.title,
        parent_local_id: parentLiebiao ? parentLiebiao.local_id : 0
      }
    }
    if (!vocabularyServiceAsync) throw new Error('vocabularyServiceAsync is missing')
    vocabularyServiceAsync.then((vocabularyService) => {
      if (cachedLiebiao === null) throw new Error('cached liebiao is null')
      const validLiebiaoCheck: LiebiaoQueryParams = {
        local_ids: [cachedLiebiao.local_id]
      }
      vocabularyService.getLiebiaos(validLiebiaoCheck).then(liebiaoResult => {
        if (liebiaoResult.liebiao_data && liebiaoResult.liebiao_data.length > 0) {
          vocabularyService.getLiebiaos(duplicateLiebiaoCheck).then((results) => {
            if (cachedLiebiao === null) throw new Error('cachedLiebiao missing')
            if (results.liebiao_data && results.liebiao_data.length > 0) {
              for (let i = 0; i < results.liebiao_data.length; i++) {
                if (results.liebiao_data[i].local_id !== cachedLiebiao.local_id) {
                  duplicateLiebiaoWarning.value = true
                  return resolve(false)
                }
              }
              return resolve(true)
            } else {
              return resolve(true)
            }
          }).catch((err) => {
            console.error(err)
            liebiaoSpecialError.value = true
            return resolve(false)
          })
        } else {
          liebiaoSpecialError.value = true
          liebiaoSpecialErrorMessage.value = $i18n.t('LiebiaoComponent.errors.failedEditLiebiaoDeleted')
          return resolve(false)
        }
      }).catch(() => {
        liebiaoSpecialErrorMessage.value = $i18n.t('LiebiaoComponent.errors.failedEditLiebiaoDeleted')
        liebiaoSpecialError.value = true
        return resolve(false)
      })
    }).catch(() => {
      liebiaoSpecialError.value = true
      return resolve(false)
    })
  })
}

function submitLiebiaoDialog (): Promise<boolean> {
  console.log('submitLiebiaoDialog')
  let liebiaoAction = Promise.resolve(true)
  switch (liebiaoDialogMode.value) {
    case 'new': {
      let titlePath: Array<string> = []
      if (parentLiebiao) {
        titlePath = getLiebiaoTitlePath(parentLiebiao)
        titlePath.push(upsertLiebiaoInput.value.title)
      } else {
        titlePath = [upsertLiebiaoInput.value.title]
      }
      const liebiaoUpsertData: NewLiebiaoData = {
        title: upsertLiebiaoInput.value.title,
        title_path: titlePath,
        description: upsertLiebiaoInput.value.description ?? '',
        do_quiz: upsertLiebiaoInput.value.do_quiz === undefined ? LIEBIAO_DO_QUIZ_DEFAULT : upsertLiebiaoInput.value.do_quiz,
        parent_local_id: parentLiebiao ? parentLiebiao.local_id : 0,
        parent_global_id: parentLiebiao ? parentLiebiao.global_id : 0,
        depth: parentLiebiao ? parentLiebiao.depth + 1 : 0,
        touched: Date.now(),
        synced: 0
        // path_titles: parentLiebiao ? parentLiebiao.path_titles.concat(`${USER_INPUT_SEP_CHAR}${upsertLiebiaoInput.value.title}`) : upsertLiebiaoInput.value.title
      }
      liebiaoAction = new Promise<boolean>((resolve, reject) => {
        if (!vocabularyServiceAsync) throw new Error('vocabularyServiceAsync is missing')
        vocabularyServiceAsync.then((vocabularyService) => {
          vocabularyService.addLiebiaos([liebiaoUpsertData]).then((storedLiebiaoIndexeds) => {
            if (storedLiebiaoIndexeds.length <= 0) reject(new Error('Failed to return added liebiaos'))
            pendingLiebiaoInsertions.push({
              local_id: storedLiebiaoIndexeds[0].local_id,
              global_id: storedLiebiaoIndexeds[0].global_id,
              depth: storedLiebiaoIndexeds[0].depth,
              synced: false,
              title: storedLiebiaoIndexeds[0].title,
              title_path: storedLiebiaoIndexeds[0].title_path,
              title_searchable: storedLiebiaoIndexeds[0].title_searchable,
              created_at: storedLiebiaoIndexeds[0].created_at,
              selected: false,
              actionMenu: false,
              children: [],
              parent: parentLiebiao ?? null,
              leaves_selected: 0,
              disabled: false,
              parent_local_id: storedLiebiaoIndexeds[0].parent_local_id,
              parent_global_id: storedLiebiaoIndexeds[0].parent_global_id,
              do_quiz: storedLiebiaoIndexeds[0].do_quiz === undefined ? LIEBIAO_DO_QUIZ_DEFAULT : storedLiebiaoIndexeds[0].do_quiz,
              description: storedLiebiaoIndexeds[0].description ?? ''
            })
            $q.notify({
              type: 'positive',
              message: liebiaoDialogMode.value === 'new' ? $i18n.t('LiebiaoComponent.notifications.liebiao.created.success') : $i18n.t('LiebiaoComponent.notifications.liebiao.edited.success')
            })
            resolve(true)
          }).catch((err: Error) => {
            reject(err)
          })
        })
      })
      break
    }
    case 'edit': {
      if (cachedLiebiao === null) throw new Error('confirmLiebiaoDialog() - cachedLiebiao is empty')
      const liebiaoUpsertData: EditLiebiaoData = {
        key: cachedLiebiao.local_id,
        changes: {
          title: upsertLiebiaoInput.value.title,
          description: upsertLiebiaoInput.value.description,
          do_quiz: upsertLiebiaoInput.value.do_quiz,
          synced: 0,
          touched: Date.now()
        }
      }
      liebiaoAction = new Promise<boolean>((resolve, reject) => {
        vocabularyServiceAsync?.then((vocabService) => {
          vocabService.updateLiebiao(liebiaoUpsertData).then(() => {
            pendingLiebiaoEdit = liebiaoUpsertData
            $q.notify({
              type: 'positive',
              message: $i18n.t('LiebiaoComponent.notifications.liebiao.edited.success')
            })
            resolve(true)
          }).catch(err => {
            reject(err)
          })
        }).catch(err => console.error(err))
      })
      break
    }
    case 'delete': {
      liebiaoAction = new Promise<boolean>((resolve, reject) => {
        vocabularyServiceAsync?.then((vocabService) => {
          if (cachedLiebiao === null) throw new Error('cachedLiebiao is empty')
          vocabService.deleteLiebiao(cachedLiebiao).then((liebiaosDeleted) => {
            if (cachedLiebiao === null) throw new Error('cachedLiebiao is empty')
            pendingLiebiaoDelete = cachedLiebiao
            deletedLiebiaoCount = liebiaosDeleted
            $q.notify({
              type: 'positive',
              message: $i18n.t('LiebiaoComponent.notifications.liebiao.deleted.success.singular')
            })
            resolve(true)
          }).catch(err => {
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

  return liebiaoAction
}

// the benefit of updating the tree instead of refreshing, is that the user does not lose their collpases status or scroll position
function updateLiebiaoTree (): void {
  let modifiedParentNodes: Array<DataTree<LiebiaoListed>> = []
  let topLevelModified = false
  const updateAction = new Promise<boolean>((resolve) => {
    if (pendingLiebiaoEdit) {
      if (cachedLiebiao === null) throw new Error('updateLiebiaoTree() cachedLiebiaos was empty')
      cachedLiebiao.title = pendingLiebiaoEdit.changes.title ?? ''
      cachedLiebiao.title_searchable = makeSearchableText(pendingLiebiaoEdit.changes.title ?? '')
      cachedLiebiao.description = pendingLiebiaoEdit.changes.description ?? ''
      cachedLiebiao.do_quiz = pendingLiebiaoEdit.changes.do_quiz
      cachedLiebiao.synced = false
      pendingLiebiaoEdit = null
      if (parentLiebiao) modifiedParentNodes.push(parentLiebiao)
    } else if (pendingLiebiaoInsertions.length > 0) {
      pendingLiebiaoInsertions.forEach(liebiaoInsertion => {
        if (liebiaoInsertion.parent_local_id && parentLiebiao) {
          if (!parentLiebiao.children) parentLiebiao.children = []
          parentLiebiao.children.push(liebiaoInsertion)
          nextTick(() => {
            toggleExpansion(true, parentLiebiao)
          })
          modifiedParentNodes.push(parentLiebiao)
        } else {
          liebiaoTreeData.value.push(liebiaoInsertion)
          topLevelModified = true
        }
        listCount.value++
      })
      pendingLiebiaoInsertions = []
    } else if (pendingLiebiaoDelete !== null) {
      const indexToFind = pendingLiebiaoDelete.local_id
      let removedLiebiao = false
      if (parentLiebiao) {
        const fIndex = parentLiebiao.children.findIndex((liebiaoTree) => liebiaoTree.local_id === indexToFind)
        if (fIndex > -1) {
          parentLiebiao.children.splice(fIndex, 1)
          removedLiebiao = true
          modifiedParentNodes.push(parentLiebiao)
        }
      } else {
        const fIndex = liebiaoTreeData.value.findIndex((liebiaoTree) => liebiaoTree.local_id === indexToFind)
        if (fIndex > -1) {
          liebiaoTreeData.value.splice(fIndex, 1)
          removedLiebiao = true
          topLevelModified = true
        }
      }
      if (!removedLiebiao) throw new Error('Failed to remove liebiao')
      listCount.value -= deletedLiebiaoCount
      pendingLiebiaoDelete = null
    }
    modifiedParentNodes = uniqBy(modifiedParentNodes, 'local_id')
    reSortLiebiaos(topLevelModified, modifiedParentNodes)
    resolve(true)
  })

  liebiaoRefreshingStatusSub = gracefulLoad(updateAction).subscribe({
    next: ({ loader }) => {
      liebiaoRefreshing.value = loader
    },
    error: (err) => {
      console.error(err)
      liebiaoRefreshing.value = false
      liebiaoRefreshingStatusSub?.unsubscribe()
    },
    complete: () => {
      liebiaoRefreshing.value = false
      liebiaoRefreshingStatusSub?.unsubscribe()
    }
  })
}

function reSortLiebiaos (topLevel: boolean, parentNodes: Array<DataTree<LiebiaoListed>>) {
  if (topLevel) {
    liebiaoTreeData.value = orderBy(liebiaoTreeData.value, [userSettings.value.liebiao_display.sortColumn], [userSettings.value.liebiao_display.sortOrder])
  }
  parentNodes.forEach(parentNode => {
    parentNode.children = orderBy(parentNode.children, [userSettings.value.liebiao_display.sortColumn], [userSettings.value.liebiao_display.sortOrder])
  })
}

function onLiebiaoDialogHide () {
  liebiaoDialog.value = false
  upsertLiebiaoInput.value = {
    local_id: 0,
    global_id: 0,
    synced: false,
    created_at: 0,
    title: '',
    title_path: [],
    description: '',
    do_quiz: LIEBIAO_DO_QUIZ_DEFAULT,
    // path_titles: '',
    depth: 0,
    parent_local_id: 0,
    parent_global_id: 0
  }
  parentLiebiaoList.value = []
  liebiaoDialogMode.value = 'none'
  cachedLiebiao = null
  duplicateLiebiaoWarning.value = false
  showLiebiaoHint.value = false
}

function init () {
  if (props.liebiaoLoadingSub) {
    liebiaoLoadingStatusSub = minDelayIfNotLoaded(props.liebiaoLoadingSub).subscribe({
      next: (val: boolean) => {
        liebiaoLoading.value = val
      },
      error: () => {
        liebiaoLoading.value = false
        liebiaoLoadingStatusSub?.unsubscribe()
      },
      complete: () => {
        liebiaoLoadFinished.value = true
        liebiaoLoading.value = false
        liebiaoLoadingStatusSub?.unsubscribe()
      }
    })
  } else {
    const liebiaoQueryParams: LiebiaoQueryParams = {
      query_tree: {
        type: 'all',
        sort_order: userSettings.value.liebiao_display.sortOrder,
        sort_column: userSettings.value.liebiao_display.sortColumn
      }
    }

    const initialLiebiaoLoad = new Promise<boolean>((resolve, reject) => {
      if (!vocabularyServiceAsync) throw new Error('vocabularyServiceAsync is undefined')
      vocabularyServiceAsync.then((vocabularyService) => {
        vocabularyService.getLiebiaos(liebiaoQueryParams).then((liebiaoQueryResult: LiebiaoQueryResult) => {
          if (liebiaoQueryResult.liebiao_tree) {
            listCount.value = liebiaoQueryResult.query_result.taken
            liebiaoTreeData.value = liebiaoQueryResult.liebiao_tree
            resolve(true)
          } else {
            console.error('Liebiao data not found')
          }
        }).catch(err => {
          console.error(err)
          reject(err)
        })
      })
    })

    const liebiaoLoadSub = gracefulLoad(initialLiebiaoLoad).subscribe({
      next: ({ loader }) => {
        console.log(`loader: ${loader}`)
        liebiaoLoading.value = loader
      },
      error: err => {
        console.error(err)
        liebiaoLoadSub.unsubscribe()
      },
      complete: () => {
        liebiaoLoadFinished.value = true
        liebiaoLoading.value = false
        liebiaoLoadSub.unsubscribe()
      }
    })
  }
  syncStateChangelistener = globalStore.vocabSyncingStatusChange.subscribe({
    next: (newStatus) => {
      if (newStatus.current_status === 'ready' && newStatus.previous_status === 'syncing' && !newStatus.silent) {
        if (newStatus.sync_result.new_liebiao_data) {
          if (liebiaoDialog.value) syncRefreshNeeded.value = true
          else showRefreshNotif()
        }
      }
    }
  })
}
init()

function showRefreshNotif () {
  if (refreshNotif) return
  refreshNotif = $q.notify({
    timeout: 0,
    type: 'info',
    position: 'bottom',
    message: 'Refresh to view the latest data.',
    actions: [
      {
        label: 'Refresh',
        color: 'white',
        handler: () => {
          emit('requestRefresh')
        }
      }
    ]
  })
}

function refreshLiebiaos (forceRefreshIcon = false) {
  if (!vocabularyServiceAsync) throw new Error('refreshLiebiaos() - vocabularyServiceAsync not found')

  if (refreshNotif) refreshNotif()
  refreshNotif = null

  const liebiaoQueryParams: Nullable<LiebiaoQueryParams> = {
    query_tree: {
      type: 'all',
      sort_order: userSettings.value.liebiao_display.sortOrder,
      sort_column: userSettings.value.liebiao_display.sortColumn
    }
  }

  const refreshAction = new Promise<boolean>((resolve, reject) => {
    vocabularyServiceAsync.then((vocabularyService) => {
      vocabularyService.getLiebiaos(liebiaoQueryParams).then((liebiaoQueryResult: LiebiaoQueryResult) => {
        if (liebiaoQueryResult.liebiao_tree) {
          listCount.value = liebiaoQueryResult.query_result.taken
          liebiaoTreeData.value = liebiaoQueryResult.liebiao_tree
          resolve(true)
        } else {
          console.error('Liebiao data not found')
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

  liebiaoRefreshingStatusSub = gracefullRefreshAction().subscribe({
    next: ({ loader }) => {
      liebiaoRefreshing.value = loader
    },
    error: (err) => {
      console.error(err)
      liebiaoRefreshing.value = false
      liebiaoRefreshingStatusSub?.unsubscribe()
    },
    complete: () => {
      liebiaoRefreshing.value = false
      liebiaoRefreshingStatusSub?.unsubscribe()
    }
  })
}

defineExpose({
  keepPersistent,
  listCount,
  refreshLiebiaos
})

onUnmounted(() => {
  liebiaoEventsReceiverSub.unsubscribe()
  if (syncStateChangelistener) syncStateChangelistener.unsubscribe()
})

</script>

<style>
.edit-liebiao-card {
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
.liebiao-header {
  max-width: 500px;
}
.selected-liebieo-leaf {
  font-size: 1.12rem;
}
</style>
