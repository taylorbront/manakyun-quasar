<template>
  <div v-if="appMode" class="fit q-px-md">
    <LiebiaoComponent ref="liebiaoCompRef" @request-refresh="onLiebiaoRefreshReq"/>
  </div>
  <div v-else class="fit q-pt-sm" :class="{'q-px-md':$q.screen.gt.sm, 'q-px-sm': $q.screen.lt.md}" >
    <div v-if="!appMode" class="full-width row justify-start items-end q-pl-md">
      <p class="text-h5 text-left q-my-none">Your vocabulary lists</p>
    </div>
    <q-splitter v-if="!appMode" v-model="splitterModel" id="liebiao-vocab-splitter" class="split-container q-mt-sm" unit="%" :disable="splitterDisabled" separator-style="width: 2px;" :limits="[25, 60]">
      <template v-slot:before>
        <div class="row justify-center fit q-px-sm">
          <div class="fit" style="align-items: stretch; flex-grow: 1;">
            <LiebiaoComponent ref="liebiaoCompRef" @request-refresh="onLiebiaoRefreshReq" />
          </div>
        </div>
      </template>
      <template v-slot:after>
<!--         <div class="absolute row justify-start items-center fit">
          <q-separator vertical class="" style="height: 80%;"/>
        </div> -->
        <div class="row justify-center fit q-px-sm">
          <div class="fit" style="align-items: stretch; flex-grow: 1;">
            <OverlayScrollbarsComponent :options="scrollbarOptions" class="default-vocab-container-height q-pb-sm q-px-md">
              <div id="vocab-header">
                <!-- <q-resize-observer @resize="onVocabHeaderResize"/> -->
                <div class="row justify-start items-center">
                  <p class="q-my-none text-h4">ユニオンの異常についての研究</p>
                </div>
                <p class="q-my-none text-body1">Vocabulary from researching anomolies in Union city in the game Evil Within 2</p>
                <div class="row items-center justify-start">
                  <p class="q-my-none text-h6"><span style="font-size: 1.2em">25</span> vocabulary</p>
                  <q-btn dense flat color="blue" no-caps icon="edit" label="Edit" class="q-mx-sm"/>
                  <q-btn dense flat color="blue" no-caps icon="add" label="Vocabulary" class="q-mx-sm"/>
                  <q-btn dense flat color="blue" no-caps icon="analytics" label="Statistics" class="q-mx-sm"/>
                  <q-btn dense flat color="blue" no-caps icon="search" label="Search" class="q-mx-sm"/>
                  <q-btn dense flat color="blue" no-caps icon="sort" label="Sort" class="q-mx-sm"/>
                  <q-btn dense flat color="blue" no-caps icon="expand_more" label="More" class="q-mx-sm"/>
                </div>
              </div>
              <q-separator class="q-mb-md q-mt-sm"></q-separator>
              <VocabularyTableComponent ref="vocabTableCompRef" />
            </OverlayScrollbarsComponent>
          </div>
        </div>
      </template>
      <template v-slot:separator v-if="!splitterDisabled">
        <q-avatar icon="more_vert" class="q-ml-sm" :class="{'sep-icon-dark':$q.dark.isActive, 'sep-icon-light':!$q.dark.isActive}" />
      </template>
    </q-splitter>
  </div>

</template>

<script setup lang="ts">
import { ref, inject, computed, watch } from 'vue'
// import { useGlobalStore } from '@/stores/global-store'
// import { storeToRefs } from 'pinia'
import { useQuasar } from 'quasar'
// import { useI18n } from 'vue-i18n'
import LiebiaoComponent from '@/components/vocabulary/LiebiaoComponent.vue'
import VocabularyTableComponent from '@/components/vocabulary/VocabularyTableComponent.vue'
import { PLATFORM_APP_MODE, UI_SETTING_OVERLAY_SCROLLBARS } from '@/services/keys'
import 'overlayscrollbars/overlayscrollbars.css'
import { OverlayScrollbarsComponent } from 'overlayscrollbars-vue'
import { nextTick } from 'process'
import { fromEvent, timeInterval, pluck, filter } from 'rxjs'
import { OverlayScrollbarOptions } from '@/types'

const enum LIEBIAO_SPLITTER_SIZE {
  SM = 36,
  MD = 34,
  LG = 26,
  XL = 24
}

const scrollbarOptions = inject<OverlayScrollbarOptions>(UI_SETTING_OVERLAY_SCROLLBARS)
const appMode = inject<boolean>(PLATFORM_APP_MODE)

if (appMode === undefined) {
  throw new Error('appMode injected var is missing')
}
if (scrollbarOptions === undefined) {
  throw new Error('scrollbarOptions not found')
}

const $q = useQuasar()
// const globalStore = useGlobalStore()
// const { appState } = storeToRefs(globalStore)
// const $i18n = useI18n()
const liebiaoCompRef = ref<InstanceType<typeof LiebiaoComponent> | null>(null)
const vocabTableCompRef = ref<InstanceType<typeof VocabularyTableComponent> | null>(null)
const splitterModel = ref(0)
const splitterDisabled = computed(() => {
  return false // $q.screen.lt.lg
})

let liebiaoSplitterElm: HTMLElement | null = null
nextTick(() => {
  liebiaoSplitterElm = document.getElementById('liebiao-vocab-splitter')
  if (liebiaoSplitterElm) {
    // https://stackblitz.com/edit/rxjs-mouse-double-click?file=index.ts
    fromEvent(liebiaoSplitterElm, 'click').pipe(
      timeInterval(),
      pluck('interval'),
      filter(t => t < 250)
    ).subscribe(() => {
      setSplitterSize()
    })
  }
})

function setSplitterSize () {
  if ($q.screen.sm) splitterModel.value = LIEBIAO_SPLITTER_SIZE.SM
  if ($q.screen.md) splitterModel.value = LIEBIAO_SPLITTER_SIZE.MD
  if ($q.screen.lg) splitterModel.value = LIEBIAO_SPLITTER_SIZE.LG
  if ($q.screen.xl) splitterModel.value = LIEBIAO_SPLITTER_SIZE.XL
}
setSplitterSize()

watch(() => $q.screen.name, () => {
  if (appMode) return
  nextTick(() => {
    setTimeout(() => { // i don't know why this is neccessary
      setSplitterSize()
    }, 260)
  })
})

/* const pageSubtitle = computed(() => {
  switch (tabs.value) {
    case 'premade':
      return $i18n.t('liebiao.pages.subtitle.premade')
    case 'shared':
      return $i18n.t('liebiao.pages.subtitle.shared')
    case 'personal':
    default:
      return $i18n.t('liebiao.pages.subtitle.personal')
  }
}) */

/* const thumbStyle = ref({
  opacity: '0.5',
  width: '8px'
}) */

function onBackButton (): boolean {
  return false
}

function onLiebiaoRefreshReq () {
  if (liebiaoCompRef.value) {
    liebiaoCompRef.value.refreshLiebiaos()
  }
  if (vocabTableCompRef.value) {
    vocabTableCompRef.value.refreshVocabPage()
  }
}

/* // const vocabWrapper = document.getElementById('vocab-header')
let vocabScrollContainer: Nullable<HTMLElement> = null
const holdVocabScrollerHeight = 0
nextTick(() => {
  vocabScrollContainer = document.getElementById('vocab-scroll-container')
}) */

/* function onVocabHeaderResize (newSize: {height: number, width: number}) {
  if (holdVocabScrollerHeight !== newSize.height && vocabScrollContainer) {
    if (newSize.height > 122) {
      holdVocabScrollerHeight = newSize.height
      vocabScrollContainer.classList.remove('default-vocab-container-height')
      vocabScrollContainer.classList.add('modified-vocab-container-height')
      vocabScrollContainer.style.height = `calc(100% - ${newSize.height}px)`
      console.log('modifying size')
    } else if (newSize.height < 122 && vocabScrollContainer.classList.contains('modified-vocab-container-height')) {
      // vocabScrollContainer.style.height = 'auto'
      holdVocabScrollerHeight = newSize.height
      vocabScrollContainer.classList.add('default-vocab-container-height')
      vocabScrollContainer.classList.remove('modified-vocab-container-height')
      console.log('resetting size')
    }
  }
} */

defineExpose({
  onBackButton
})

</script>

<style>
.q-separator--vertical {
    align-self: inherit;
}
</style>

<style scoped>
.liebiao-container {
  height: calc(100% - 48px - 48px);
}
.split-container {
  height: calc(100% - 40px);
  overflow-y: hidden;
}
.default-vocab-container-height {
  height: 100%;
}
</style>
