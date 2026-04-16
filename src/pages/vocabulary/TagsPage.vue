<template>
  <div v-if="appMode" class="fit q-px-md">
    <TagComponent ref="tagCompRef" />
  </div>
  <div v-else class="fit q-pt-sm" :class="{'q-px-md':$q.screen.gt.sm, 'q-px-sm': $q.screen.lt.md}" >
    <div v-if="!appMode" class="full-width row justify-start items-end q-pl-md">
      <p class="text-h5 text-left q-my-none">Your vocabulary tags</p>
    </div>
    <q-splitter v-if="!appMode" v-model="splitterModel" id="tag-vocab-splitter" class="split-container q-mt-sm" unit="%" :disable="splitterDisabled" separator-style="width: 2px;" :limits="[25, 60]">
      <template v-slot:before>
        <div class="row justify-center fit q-px-sm">
          <div class="fit" style="align-items: stretch; flex-grow: 1;">
            <TagComponent ref="tagCompRef" />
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
              <VocabularyTableComponent />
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
import TagComponent from '@/components/vocabulary/TagComponent.vue'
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
const tagCompRef = ref<InstanceType<typeof TagComponent> | null>(null)
const splitterModel = ref(0)
const splitterDisabled = computed(() => {
  return false // $q.screen.lt.lg
})

let tagSplitterElm: HTMLElement | null = null
nextTick(() => {
  tagSplitterElm = document.getElementById('tag-vocab-splitter')
  if (tagSplitterElm) {
    // https://stackblitz.com/edit/rxjs-mouse-double-click?file=index.ts
    fromEvent(tagSplitterElm, 'click').pipe(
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

function onBackButton (): boolean {
  return false
}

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
