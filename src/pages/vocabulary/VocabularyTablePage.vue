<template>
  <div class="column items-center justify-start" :class="{'q-pa-md': $q.screen.gt.xs, 'q-pa-sm': $q.screen.xs}">
    <!-- <div v-if="!appMode" class="full-width row justify-start items-center">
      <p class="text-h4 text-left q-pb-sm q-my-none">Your vocabulary</p>
    </div> -->
    <div class="full-width column flex-center">
      <div v-if="appState.mainPageWidth < 600" class="full-width column flex-center">
        <q-card flat square bordered class="column full-width flex-center q-pa-sm">
          <p class="ui-fsize-12 q-mb-sm">Your Acquisition Progress</p>
          <q-btn-group class="q--avoid-card-border">
            <q-btn square class="ui-fsize-08" label="Display 1" :class="{'bg-grey-4': chartType === 'PieChart'}" no-caps @click="chartType = 'PieChart'"/>
            <q-btn square class="ui-fsize-08" label="Display 2" :class="{'bg-grey-4': chartType === 'BarChart'}" no-caps @click="chartType = 'BarChart'"/>
          </q-btn-group>
          <div class="full-width row flex-center" style="height: 220px;">
            <q-resize-observer @resize="chartResize" debounce="200"/>
            <PieChartComponent v-if="chartType === 'PieChart'" ref="pieChartRef" />
            <BarChartComponent v-if="chartType === 'BarChart'" ref="barChartRef" />
          </div>
        </q-card>
        <div class="full-width row items-center justify-center q-mt-lg">
          <p class="ui-fsize-12 q-my-none">{{ $i18n.t('VocabularyTablePage.entries_total', {count: queryResultCount}) }}</p>
        </div>
        <div class="full-width row items-center justify-between q-my-sm" style="max-width: 400px;">
          <q-btn dense icon="add" :label="$i18n.t('VocabularyTablePage.main_actions.new')" class="btn-filled ui-fsize-1 q-pr-sm" no-caps  @click="openNewVocabForm"/>
          <q-btn-dropdown dense label="More" no-caps>
            <q-list>
              <q-item clickable v-close-popup>
                <q-item-section>
                  <q-item-label>Photos</q-item-label>
                </q-item-section>
              </q-item>
            </q-list>
          </q-btn-dropdown>
          <q-btn-dropdown dense icon="sort">
            <q-list>
              <q-item clickable v-close-popup>
                <q-item-section>
                  <q-item-label>Photos</q-item-label>
                </q-item-section>
              </q-item>
            </q-list>
          </q-btn-dropdown>
          <q-btn-dropdown dense icon="table_chart" class="">
            <q-list>
              <q-item clickable v-close-popup>
                <q-item-section>
                  <q-item-label>Photos</q-item-label>
                </q-item-section>
              </q-item>
            </q-list>
          </q-btn-dropdown>
        </div>
        <div class="full-width row items-center justify-center q-mb-sm" style="max-width: 400px;">
          <q-input class="flex-grow" outlined dense clearable placeholder="Search vocabulary..." v-model="searchMode" square>
            <template v-slot:prepend>
              <q-icon name="search" />
            </template>
            <template v-slot:append>
              <q-btn flat dense round icon="expand_more"/>
            </template>
          </q-input>
        </div>

      </div>
      <div v-if="appState.mainPageWidth > 600 && appState.mainPageWidth < 1100" class="full-width column flex-center">
        <q-card flat square bordered class="column full-width flex-center q-pa-md">
          <p class="ui-fsize-12 q-mb-sm">Your Acquisition Progress</p>
          <div class="row full-width flex-center no-wrap" style="height: 280px;">
            <q-resize-observer @resize="pieChartResize" debounce="200"/>
            <PieChartComponent ref="pieChartRef" />
          </div>
          <div class="row full-width flex-center no-wrap q-px-sm">
            <div class="col-6 q-px-sm" style="height: 230px;">
              <q-resize-observer @resize="barChartResize" debounce="200"/>
              <BarChartComponent ref="barChartRef" />
            </div>
            <div class="col-6 column items-center justify-center q-px-sm">
              <p class="ui-fsize-12 text-left q-my-none">Vocabulary ready to advance</p>
              <p class="ui-fsize-09 text-left">The following vocabulary can be moved to the next progress level by taking quizzes.</p>
              <div class="full-width row justify-between q-my-none">
                <p class="q-my-none ui-fsize-1">Vocabulary</p>
                <p class="q-my-none ui-fsize-1">Can Move To</p>
              </div>
              <q-separator class="full-width"/>
              <!-- <div class="full-width row justify-between q-my-none">
                <p class="q-my-none ui-fsize-11">20 Unfamiliar</p>
                <p class="q-my-none ui-fsize-11">Learning</p>
              </div> -->
              <div class="full-width row justify-between q-my-none">
                <p class="q-my-sm ui-fsize-1 full-width text-center">Your next vocabulary will be ready to progress in 8 days.</p>
              </div>
            </div>
          </div>
        </q-card>
        <div class="full-width row items-center justify-start q-mt-lg">
          <p class="ui-fsize-13 q-my-none">{{ $i18n.t('VocabularyTablePage.entries_total', {count: queryResultCount}) }}</p>
        </div>
        <div v-if="appState.mainPageWidth < 680" class="full-width row flex-center">
          <div class="full-width row items-center justify-between q-my-sm" style="max-width: 400px;">
            <q-btn dense icon="add" :label="$i18n.t('VocabularyTablePage.main_actions.new')" class="btn-filled ui-fsize-1 q-pr-sm" no-caps  @click="openNewVocabForm" />
            <q-btn-dropdown dense label="More" no-caps>
              <q-list>
                <q-item clickable v-close-popup>
                  <q-item-section>
                    <q-item-label>Photos</q-item-label>
                  </q-item-section>
                </q-item>
              </q-list>
            </q-btn-dropdown>
            <q-btn-dropdown dense icon="sort">
              <q-list>
                <q-item clickable v-close-popup>
                  <q-item-section>
                    <q-item-label>Photos</q-item-label>
                  </q-item-section>
                </q-item>
              </q-list>
            </q-btn-dropdown>
            <q-btn-dropdown dense icon="table_chart" class="">
              <q-list>
                <q-item clickable v-close-popup>
                  <q-item-section>
                    <q-item-label>Photos</q-item-label>
                  </q-item-section>
                </q-item>
              </q-list>
            </q-btn-dropdown>
          </div>
          <div class="full-width row items-center justify-center q-mb-sm" style="max-width: 400px;">
            <q-input class="flex-grow" outlined dense clearable placeholder="Search vocabulary..." v-model="searchMode" square>
              <template v-slot:prepend>
                <q-icon name="search" />
              </template>
              <template v-slot:append>
                <q-btn flat dense round icon="expand_more"/>
              </template>
            </q-input>
          </div>
        </div>
        <div v-if="appState.mainPageWidth >= 680" class="full-width row flex-center">
          <div class="full-width row items-center justify-between q-my-sm">
            <div class="row flex-center flex-grow" style="max-width: 400px;">
              <q-input class="flex-grow q-mr-sm" outlined dense clearable placeholder="Search vocabulary..." v-model="searchMode" square>
                <template v-slot:prepend>
                  <q-icon name="search" />
                </template>
                <template v-slot:append>
                  <q-btn flat dense round icon="expand_more"/>
                </template>
              </q-input>
              <q-btn dense icon="add" :label="$i18n.t('VocabularyTablePage.main_actions.new')" class="btn-filled ui-fsize-1 q-pr-sm" no-caps  @click="openNewVocabForm" />
            </div>
            <div class="row flex-center">
              <q-btn-dropdown dense label="More" no-caps class="btn-filled ui-fsize-1 q-mr-sm">
                <q-list>
                  <q-item clickable v-close-popup>
                    <q-item-section>
                      <q-item-label>Photos</q-item-label>
                    </q-item-section>
                  </q-item>
                </q-list>
              </q-btn-dropdown>
              <q-btn-dropdown dense icon="sort" class="btn-filled ui-fsize-1 q-mr-sm">
                <q-list>
                  <q-item clickable v-close-popup>
                    <q-item-section>
                      <q-item-label>Photos</q-item-label>
                    </q-item-section>
                  </q-item>
                </q-list>
              </q-btn-dropdown>
              <q-btn-dropdown dense icon="table_chart" class="btn-filled ui-fsize-1 q-mr-sm">
                <q-list>
                  <q-item clickable v-close-popup>
                    <q-item-section>
                      <q-item-label>Photos</q-item-label>
                    </q-item-section>
                  </q-item>
                </q-list>
              </q-btn-dropdown>
            </div>
          </div>
        </div>
      </div>
      <div v-if="appState.mainPageWidth >= 1100" class="full-width column flex-center">
        <q-card flat square bordered class="column full-width flex-center q-mt-md q-px-md" style="max-width: 1500px;">
          <p class="ui-fsize-13 q-my-sm">Your Acquisition Progress</p>
          <div class="row full-width flex-center no-wrap">
            <div class="col-4" style="height: 200px;">
              <q-resize-observer @resize="barChartResize" debounce="200"/>
              <BarChartComponent ref="barChartRef" />
            </div>
            <div class="col-4" style="height: 200px;">
              <q-resize-observer @resize="pieChartResize" debounce="200"/>
              <PieChartComponent ref="pieChartRef" />
            </div>
            <div class="col-4 column items-center justify-start" style="height: 230px;">
              <p class="ui-fsize-12 full-width text-left q-my-none">Vocabulary ready to advance</p>
              <p class="ui-fsize-09 full-width text-left">The following vocabulary can be moved to the next progress level by taking quizzes.</p>
              <div class="full-width row justify-between q-my-none">
                <p class="q-my-none ui-fsize-1">Vocabulary</p>
                <p class="q-my-none ui-fsize-1">Can Move To</p>
              </div>
              <q-separator class="full-width"/>
              <div class="full-width row justify-between q-my-none">
                <p class="q-my-sm ui-fsize-1 full-width text-center">Your next vocabulary will be ready to progress in 8 days.</p>
              </div>
            </div>
          </div>
        </q-card>
        <p class="ui-fsize-13 full-width q-mt-md q-my-none text-left">{{ $i18n.t('VocabularyTablePage.entries_total', {count: queryResultCount}) }}</p>
        <div class="full-width row items-center justify-between q-my-sm">
          <div class="row flex-center flex-grow" style="max-width: 400px;">
            <q-input class="flex-grow q-mr-sm" outlined dense clearable placeholder="Search vocabulary..." v-model="searchMode" square>
              <template v-slot:prepend>
                <q-icon name="search" />
              </template>
              <template v-slot:append>
                <q-btn flat dense round icon="expand_more"/>
              </template>
            </q-input>
            <q-btn dense icon="add" :label="$i18n.t('VocabularyTablePage.main_actions.new')" class="btn-filled ui-fsize-1 q-pr-sm" no-caps  @click="openNewVocabForm" />
          </div>
          <div class="row flex-center">
            <q-btn-dropdown dense label="More" no-caps class="btn-filled ui-fsize-1 q-mr-sm">
              <q-list>
                <q-item clickable v-close-popup>
                  <q-item-section>
                    <q-item-label>Photos</q-item-label>
                  </q-item-section>
                </q-item>
              </q-list>
            </q-btn-dropdown>
            <q-btn-dropdown dense icon="sort" class="btn-filled ui-fsize-1 q-mr-sm">
              <q-list>
                <q-item clickable v-close-popup>
                  <q-item-section>
                    <q-item-label>Photos</q-item-label>
                  </q-item-section>
                </q-item>
              </q-list>
            </q-btn-dropdown>
            <q-btn-dropdown dense icon="table_chart" class="btn-filled ui-fsize-1 q-mr-sm">
              <q-list>
                <q-item clickable v-close-popup>
                  <q-item-section>
                    <q-item-label>Photos</q-item-label>
                  </q-item-section>
                </q-item>
              </q-list>
            </q-btn-dropdown>
          </div>
        </div>
      </div>
      <VocabularyTableComponent ref="vocabTableComp" @on-edit-vocab-form="openEditVocabForm"></VocabularyTableComponent>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, inject, defineAsyncComponent, provide, Ref } from 'vue'
import VocabularyTableComponent from '@/components/vocabulary/VocabularyTableComponent.vue'
import PieChartComponent from '@/components/vocabulary/charts/PieChartComponent.vue'
import BarChartComponent from '@/components/vocabulary/charts/BarChartComponent.vue'
import { Vocabulary } from '@/types'
import { PLATFORM_APP_MODE } from '@/services/keys'
import { useQuasar } from 'quasar'
import { storeToRefs } from 'pinia'
import { useGlobalStore } from '@/stores/global-store'
import { useI18n } from 'vue-i18n'

type ChartType = 'PieChart' | 'BarChart'

const $q = useQuasar()
const globalStore = useGlobalStore()
const $i18n = useI18n()
const { appState } = storeToRefs(globalStore)
const searchMode = ref('')
const vocabTableComp = ref<InstanceType<typeof VocabularyTableComponent> | null>(null)
const appMode = inject<boolean>(PLATFORM_APP_MODE)
const viewModeMenu = ref(false)
const moreMenu = ref(false)
const selectionBox = ref(false)
const searchBarOpen = ref(false)
const displayTab = ref('cards')
const chartType = ref<ChartType>('PieChart')
const barChartRef = ref<InstanceType<typeof BarChartComponent> | null>(null)
const pieChartRef = ref<InstanceType<typeof PieChartComponent> | null>(null)
const queryResultCount: Ref<number> = ref(0)
provide('queryResultCount', queryResultCount)

type EmitTypes = {
  (e: 'onNewVocabForm'): void,
  (e: 'onEditVocabForm', vocab: Vocabulary): void,
}
const emit = defineEmits<EmitTypes>()

function openNewVocabForm (): void {
  emit('onNewVocabForm')
}

function openEditVocabForm (vocab: Vocabulary): void {
  emit('onEditVocabForm', vocab)
}

function refreshVocabTable () {
  if (!vocabTableComp?.value) throw new Error('VocabularyPage - vocabTableComp not found')
  vocabTableComp.value.refreshVocabPage(null, true)
}

function barChartResize () {
  barChartRef.value?.reloadCanvas()
}

function pieChartResize () {
  pieChartRef.value?.reloadCanvas()
}

function chartResize () {
  barChartResize()
  pieChartResize()
}

defineExpose({
  vocabTableComp
})

defineAsyncComponent(() => import(/* webpackPrefetch: true */'@/components/audio/AudioBarController.vue'))
</script>

<style lang="scss" scoped>
.main-link-buttons {
  min-width: 70px; flex-grow: 1; flex-shrink: 1; flex-basis: 0; max-width: 110px;
}
.action-bar-long {
  max-width: 860px;
}
</style>
