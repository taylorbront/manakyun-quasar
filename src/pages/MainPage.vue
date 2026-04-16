<template>
  <!-- :class="{'q-dark':$q.dark.isActive}" -->
    <q-page ref="mainPageRef" :class="{'page-bg-dark':$q.dark.isActive, 'page-bg-light':!$q.dark.isActive}">
       <q-resize-observer @resize="onMainPageResize" debounce="200"/>
      <q-page-sticky position="bottom" class="screen-label-sticky row justify-center">
        <q-chip v-if="globalStore.debugSettings.showMainPageSizeWidget" :color="screenLabelColor" text-color="white" class="q-mr-sm">
          {{ $q.screen.name }} | {{ appState.mainPageWidth }}
        </q-chip>
      </q-page-sticky>
      <OverlayScrollbarsComponent class="height-pagesize" :options="scrollbarOptions" visible>
          <!-- because of 'margin collapsing' your first child of the first parent of this elm cannot have top margin!! -->

          <generic-card-skel v-if="loadIndicator"></generic-card-skel>
          <DebugPage v-else-if="page === ROUTE_NAMES.DEBUG" ref="debugPageRef"></DebugPage>

          <SigninPage v-else-if="page === ROUTE_NAMES.SIGN_IN"></SigninPage>
          <SignoutPage v-else-if="page === ROUTE_NAMES.SIGN_OUT"></SignoutPage>
          <!--
          <TierPage v-else-if="globalStore.showTierPage"></TierPage>
          -->

          <VocabularyPage v-else-if="page === ROUTE_NAMES.VOCABULARY" ref="vocabularyPageRef"></VocabularyPage>
          <ListsPage v-else-if="page === ROUTE_NAMES.VOCABULARY_LISTS" ref="listsPageRef"></ListsPage>
          <TagsPage v-else-if="page === ROUTE_NAMES.VOCABULARY_TAGS" ref="tagsPageRef"></TagsPage>
          <AccountPage v-else-if="page === ROUTE_NAMES.ACCOUNT"></AccountPage>
          <AchievementsPage v-else-if="page === ROUTE_NAMES.ACHIEVEMENTS"></AchievementsPage>
          <ContactPage v-else-if="page === ROUTE_NAMES.CONTACT"></ContactPage>

          <HelpPage v-else-if="page === ROUTE_NAMES.HELP"></HelpPage>
          <AppearanceSettingsPage v-else-if="page === ROUTE_NAMES.SETTINGS_APPEARANCE" ref="appearanceSettingsPageRef"></AppearanceSettingsPage>
          <OfflineSettingsPage v-else-if="page === ROUTE_NAMES.SETTINGS_OFFLINE" ref="offlineSettingsPageRef"></OfflineSettingsPage>
          <DictionaryPage v-else-if="page === ROUTE_NAMES.DICTIONARY"></DictionaryPage>
          <GettingStartedPage v-else-if="page === ROUTE_NAMES.GETTING_STARTED"></GettingStartedPage>
          <HomePage v-else-if="page === ROUTE_NAMES.HOME" ref="homePageRef"></HomePage>

          <ErrorNotFoundPage v-else></ErrorNotFoundPage>

        </OverlayScrollbarsComponent>

       <Transition appear enter-active-class="animated slideInDown" leave-active-class="animated slideOutUp slower">
          <div v-if="globalStore.appState.searchMode" class="search-box-container row justify-center items-start" :class="{absolute: !globalStore.appState.drawerIsOverlay, fixed: globalStore.appState.drawerIsOverlay}">
            <SearchComponent class="search-box bg-grey-9" />
          </div>
        </Transition>

        <q-dialog v-model="showSigninDialog" persistent>
          <SignInDialog />
        </q-dialog>

        <q-dialog v-model="appState.helpDialogOpen" position="right" full-height>
          <generic-card-skel v-if="dialogeLoadIndicator"></generic-card-skel>
          <NewVocabHelpDialog v-else-if="appState.helpDialgPage == 'new_vocabulary'" />
          <AudioFilesHelpDialog v-else-if="appState.helpDialgPage == 'audio_files'" />
        </q-dialog>

        <q-dialog v-model="appState.settingsDialogOpen" position="right" full-height>
          <generic-card-skel v-if="dialogeLoadIndicator"></generic-card-skel>
          <NewVocabSettingsDialog v-else-if="appState.settingsDialogPage == 'new_vocabulary'" />
        </q-dialog>

        <q-dialog v-model="showErrorDialog" persistent>
          <TimediffErrorComponent @on-close-button="closeErrorDialog"/>
        </q-dialog>

        <q-dialog v-model="audioStore.audioBarControllerOpen" persistent seamless position="bottom" no-focus class="audio-player-container">
          <AudioBarControllerComponent/>
        </q-dialog>

    </q-page>
</template>

<style lang="scss">
.audio-player-container{
  z-index: 7000;
}
</style>

<style scoped>
.search-box-container {
  width: 100%;
  bottom: 0px;
  height: calc(100vh - 50px);
}

.search-box {
  width: 86%;
}

.screen-label-sticky {
  z-index: 3000;
  bottom: 30px;
}
.backdrop {
    pointer-events: all;
    outline: 0;
    background: rgba(0, 0, 0, 0.4);
    z-index: 99;
}
.bounce-enter-active {
  animation: bounce-in 0.4s;
}
.screen-center {
  position: absolute;
  width: 100%;
  left: 0;
  top: 0;
  /* width: calc(100% - 24px - 24px - 1px); */
  height: calc(100vh - 40px - 24px - 1px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 3;
  box-sizing: border-box;
}

.fixed-pos {
  position: fixed;
  width: 100%;
}

.signin-dialog {
  z-index: 100;
}

@keyframes bounce-in {
  0% {
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(0.8);
  }
  50% {
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(1.2);
  }
  100% {
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(1);
  }
}
</style>

<script setup lang="ts">
import { defineAsyncComponent, onUnmounted, ref, watch, computed, onMounted, Ref, inject } from 'vue'
import { useGlobalStore } from '@/stores/global-store'
import { useAudioStore } from '@/stores/audio_store'
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'
import { QPage, useQuasar, QScrollArea } from 'quasar'
import GenericCardSkel from '@/components/loaders/GenericCardSkel.vue'
import { Nullable, ImportedComponent, ToolbarConfig, OverlayScrollbarOptions } from '@/types'
// import { PLATFORM_APP_MODE } from '@/services/keys'
import { useRoute } from 'vue-router'
import { gracefulLoad } from '@/helpers/helpers'
import { Subscription } from 'rxjs'
import SignInDialog from '@/dialogs/SigninDialog.vue'
import 'overlayscrollbars/overlayscrollbars.css'
import { OverlayScrollbarsComponent } from 'overlayscrollbars-vue'
import { ROUTE_NAMES } from '@/router/routes'
import type VocabularyPageType from '@/pages/vocabulary/VocabularyPage.vue'
import type ListsPageType from '@/pages/vocabulary/ListsPage.vue'
import type TagsPageType from '@/pages/vocabulary/TagsPage.vue'
import type OfflineSettingsPageType from '@/pages/settings/OfflineSettingsPage.vue'
import type AppearanceSettingsPageType from '@/pages/settings/AppearanceSettingsPage.vue'
import type HomePageType from '@/pages/main/HomePage.vue'
import type DebugPageType from '@/pages/main/DebugPage.vue'
import SearchComponent from '@/components/search/SearchComponent.vue'
import TimediffErrorComponent from '@/components/errors/TimediffError.vue'
import { UI_SETTING_OVERLAY_SCROLLBARS } from '@/services/keys'
import { nextTick } from 'process'

export interface SettingsProps {
  route_data?: unknown
}

/*
const props = withDefaults(defineProps<SettingsProps>(), {
  route_data: {}
})
*/

// const props = defineProps<SettingsProps>()

const $q = useQuasar()
const $i18n = useI18n()
const globalStore = useGlobalStore()
const audioStore = useAudioStore()
const { appState } = storeToRefs(globalStore)
// const { audioBarControllerOpen } = storeToRefs(audioStore)
const scrollBar = ref<QScrollArea>()
const route = useRoute()
const page: Ref<ROUTE_NAMES> = ref(ROUTE_NAMES.HOME)
const showErrorDialog = ref(false)
const scrollbarOptions = inject<OverlayScrollbarOptions>(UI_SETTING_OVERLAY_SCROLLBARS)
const mainPageRef = ref<InstanceType<typeof QPage> | null>(null)

// const appMode = inject<boolean>(PLATFORM_APP_MODE)

const pageToolbarConfig: ToolbarConfig = {
  title: $i18n.t('MainPage.toolbar.title'),
  icon: 'menu',
  mode: 'menu',
  iconLabel: $i18n.t('MainPage.toolbar.icon_label'),
  btnCallback: globalStore.toggleLeftDrawer
}

if (scrollbarOptions === undefined) {
  throw new Error('scrollbarOptions not found')
}

const showSigninDialog = computed(() => {
  return appState.value.showSigninDialog && !appState.value.signinDialogDismissed && route.name !== ROUTE_NAMES.SIGN_IN && route.name !== ROUTE_NAMES.SIGN_OUT
})

globalStore.setToolbarConfig(pageToolbarConfig)

onMounted(() => {
  if (scrollBar.value) appState.value.scrollBar = scrollBar.value
})

watch(() => appState.value.timediff_error, () => {
  if (appState.value.timediff_error) showErrorDialog.value = true
})

function closeErrorDialog () {
  showErrorDialog.value = false
}

/* /* watch(() => globalStore.showSigninDialog, () => {
  signInDialog.value = globalStore.showSigninDialog
}) */

watch(() => route.name, () => {
  if (route.name) {
    console.log(`route change: ${route.name.toString()}`)
    const routeName = route.name as ROUTE_NAMES
    if (routeName) {
      page.value = routeName
      appState.value.searchMode = false
    } else {
      throw new Error(`Route not found: "${route.name.toString()}"`)
    }
  }
}, { immediate: true })

const screenLabelColor = computed(() => {
  if ($q.screen.name === 'xl') return 'blue'
  if ($q.screen.name === 'lg') return 'green'
  if ($q.screen.name === 'md') return 'purple'
  if ($q.screen.name === 'sm') return 'orange'
  return 'red'
})

function onMainPageResize () {
  if (mainPageRef.value) {
    if (mainPageRef.value.$el as HTMLElement) {
      appState.value.mainPageWidth = (mainPageRef.value.$el as HTMLElement).offsetWidth
    }
  }
}
nextTick(() => {
  onMainPageResize()
})

const loadIndicator = ref(false)
let loader: Nullable<Subscription> = null
const dialogeLoadIndicator = ref(false)
let dialogLoader: Nullable<Subscription> = null

document.addEventListener('deviceready', () => {
  document.addEventListener('backbutton', function (e) {
    onBackButton()
    e.preventDefault()
  }, false)
}, false)

const AudioBarControllerComponent = defineAsyncComponent(() => {
  const compImport = new Promise<ImportedComponent>(resolve => {
    import('@/components/audio/AudioBarController.vue').then((val) => resolve((val as unknown) as ImportedComponent))
  })
  dialogeLoadIndicator.value = false
  dialogLoader?.unsubscribe()
  dialogLoader = gracefulLoad(compImport).subscribe({
    next: ({ loader }) => {
      dialogeLoadIndicator.value = loader
    },
    complete: () => {
      dialogLoader?.unsubscribe()
    }
  })
  return compImport
})

const NewVocabSettingsDialog = defineAsyncComponent(() => {
  const compImport = new Promise<ImportedComponent>(resolve => {
    import('@/dialogs/settings/NewVocabSettingsDialog.vue').then((val) => resolve((val as unknown) as ImportedComponent))
  })
  dialogeLoadIndicator.value = false
  dialogLoader?.unsubscribe()
  dialogLoader = gracefulLoad(compImport).subscribe({
    next: ({ loader }) => {
      dialogeLoadIndicator.value = loader
    },
    complete: () => {
      dialogLoader?.unsubscribe()
    }
  })
  return compImport
})

const NewVocabHelpDialog = defineAsyncComponent(() => {
  const compImport = new Promise<ImportedComponent>(resolve => {
    import('@/dialogs/Help/NewVocabHelpDialog.vue').then((val) => resolve((val as unknown) as ImportedComponent))
  })
  dialogeLoadIndicator.value = false
  dialogLoader?.unsubscribe()
  dialogLoader = gracefulLoad(compImport).subscribe({
    next: ({ loader }) => {
      dialogeLoadIndicator.value = loader
    },
    complete: () => {
      dialogLoader?.unsubscribe()
    }
  })
  return compImport
})

const AudioFilesHelpDialog = defineAsyncComponent(() => {
  const compImport = new Promise<ImportedComponent>(resolve => {
    import('@/dialogs/Help/AudioFilesHelpDialog.vue').then((val) => resolve((val as unknown) as ImportedComponent))
  })
  dialogeLoadIndicator.value = false
  dialogLoader?.unsubscribe()
  dialogLoader = gracefulLoad(compImport).subscribe({
    next: ({ loader }) => {
      dialogeLoadIndicator.value = loader
    },
    complete: () => {
      dialogLoader?.unsubscribe()
    }
  })
  return compImport
})

// main
const AccountPage = defineAsyncComponent(() => {
  const compImport = new Promise<ImportedComponent>(resolve => {
    import('@/pages/main/AccountPage.vue').then((val) => resolve((val as unknown) as ImportedComponent))
  })
  loadIndicator.value = false
  loader?.unsubscribe()
  loader = gracefulLoad(compImport).subscribe({
    next: ({ loader }) => {
      loadIndicator.value = loader
    },
    complete: () => {
      loader?.unsubscribe()
    }
  })
  return compImport
})

const homePageRef = ref<InstanceType<typeof HomePageType> | null>(null)
const HomePage = defineAsyncComponent(() => {
  const compImport = new Promise<ImportedComponent>(resolve => {
    import('@/pages/main/HomePage.vue').then((val) => resolve((val as unknown) as ImportedComponent))
  })
  loadIndicator.value = false
  loader?.unsubscribe()
  loader = gracefulLoad(compImport).subscribe({
    next: ({ loader }) => {
      loadIndicator.value = loader
    },
    complete: () => {
      loader?.unsubscribe()
    }
  })
  return compImport
})

const AchievementsPage = defineAsyncComponent(() => {
  const compImport = new Promise<ImportedComponent>(resolve => {
    import('@/pages/main/AchievementsPage.vue').then((val) => resolve((val as unknown) as ImportedComponent))
  })
  loadIndicator.value = false
  loader?.unsubscribe()
  loader = gracefulLoad(compImport).subscribe({
    next: ({ loader }) => {
      loadIndicator.value = loader
    },
    complete: () => {
      loader?.unsubscribe()
    }
  })
  return compImport
})

const ContactPage = defineAsyncComponent(() => {
  const compImport = new Promise<ImportedComponent>(resolve => {
    import('@/pages/main/ContactPage.vue').then((val) => resolve((val as unknown) as ImportedComponent))
  })
  loadIndicator.value = false
  loader?.unsubscribe()
  loader = gracefulLoad(compImport).subscribe({
    next: ({ loader }) => {
      loadIndicator.value = loader
    },
    complete: () => {
      loader?.unsubscribe()
    }
  })
  return compImport
})

const debugPageRef = ref<InstanceType<typeof DebugPageType> | null>(null)
const DebugPage = defineAsyncComponent(() => {
  const compImport = new Promise<ImportedComponent>(resolve => {
    import('@/pages/main/DebugPage.vue').then((val) => resolve((val as unknown) as ImportedComponent))
  })
  loadIndicator.value = false
  loader?.unsubscribe()
  loader = gracefulLoad(compImport).subscribe({
    next: ({ loader }) => {
      loadIndicator.value = loader
    },
    complete: () => {
      loader?.unsubscribe()
    }
  })
  return compImport
})

const DictionaryPage = defineAsyncComponent(() => {
  const compImport = new Promise<ImportedComponent>(resolve => {
    import('@/pages/main/DictionaryPage.vue').then((val) => resolve((val as unknown) as ImportedComponent))
  })
  loadIndicator.value = false
  loader?.unsubscribe()
  loader = gracefulLoad(compImport).subscribe({
    next: ({ loader }) => {
      loadIndicator.value = loader
    },
    complete: () => {
      loader?.unsubscribe()
    }
  })
  return compImport
})

const GettingStartedPage = defineAsyncComponent(() => {
  const compImport = new Promise<ImportedComponent>(resolve => {
    import('@/pages/main/GettingStartedPage.vue').then((val) => resolve((val as unknown) as ImportedComponent))
  })
  loadIndicator.value = false
  loader?.unsubscribe()
  loader = gracefulLoad(compImport).subscribe({
    next: ({ loader }) => {
      loadIndicator.value = loader
    },
    complete: () => {
      loader?.unsubscribe()
    }
  })
  return compImport
})

const HelpPage = defineAsyncComponent(() => {
  const compImport = new Promise<ImportedComponent>(resolve => {
    import('@/pages/main/HelpPage.vue').then((val) => resolve((val as unknown) as ImportedComponent))
  })
  loadIndicator.value = false
  loader?.unsubscribe()
  loader = gracefulLoad(compImport).subscribe({
    next: ({ loader }) => {
      loadIndicator.value = loader
    },
    complete: () => {
      loader?.unsubscribe()
    }
  })
  return compImport
})

/* const SearchPage = defineAsyncComponent(() => {
  const compImport = new Promise<ImportedComponent>(resolve => {
    import('@/components/search/SearchComponent.vue').then((val) => resolve((val as unknown) as ImportedComponent))
  })
  loadIndicator.value = false
  loader?.unsubscribe()
  loader = gracefulLoad(compImport).subscribe({
    next: (val) => {
      loadIndicator.value = val
    },
    complete: () => {
      loader?.unsubscribe()
    }
  })
  return compImport
}) */

const SigninPage = defineAsyncComponent(() => {
  const compImport = new Promise<ImportedComponent>(resolve => {
    import('@/pages/auth/SigninPage.vue').then((val) => resolve((val as unknown) as ImportedComponent))
  })
  loadIndicator.value = false
  loader?.unsubscribe()
  loader = gracefulLoad(compImport).subscribe({
    next: ({ loader }) => {
      loadIndicator.value = loader
    },
    complete: () => {
      loader?.unsubscribe()
    }
  })
  return compImport
})

const SignoutPage = defineAsyncComponent(() => {
  const compImport = new Promise<ImportedComponent>(resolve => {
    import('@/pages/auth/SignoutPage.vue').then((val) => resolve((val as unknown) as ImportedComponent))
  })
  loadIndicator.value = false
  loader?.unsubscribe()
  loader = gracefulLoad(compImport).subscribe({
    next: ({ loader }) => {
      loadIndicator.value = loader
    },
    complete: () => {
      loader?.unsubscribe()
    }
  })
  return compImport
})

// settings
const appearanceSettingsPageRef = ref<InstanceType<typeof AppearanceSettingsPageType> | null>(null)
const AppearanceSettingsPage = defineAsyncComponent(() => {
  const compImport = new Promise<ImportedComponent>(resolve => {
    import('@/pages/settings/AppearanceSettingsPage.vue').then((val) => resolve((val as unknown) as ImportedComponent))
  })
  loadIndicator.value = false
  loader?.unsubscribe()
  loader = gracefulLoad(compImport).subscribe({
    next: ({ loader }) => {
      loadIndicator.value = loader
    },
    complete: () => {
      loader?.unsubscribe()
    }
  })
  return compImport
})

const offlineSettingsPageRef = ref<InstanceType<typeof OfflineSettingsPageType> | null>(null)
const OfflineSettingsPage = defineAsyncComponent(() => {
  const compImport = new Promise<ImportedComponent>(resolve => {
    import('@/pages/settings/OfflineSettingsPage.vue').then((val) => resolve((val as unknown) as ImportedComponent))
  })
  loadIndicator.value = false
  loader?.unsubscribe()
  loader = gracefulLoad(compImport).subscribe({
    next: ({ loader }) => {
      loadIndicator.value = loader
    },
    complete: () => {
      loader?.unsubscribe()
    }
  })
  return compImport
})

// vocabulary
const vocabularyPageRef = ref<InstanceType<typeof VocabularyPageType> | null>(null)
const VocabularyPage = defineAsyncComponent(() => {
  const compImport = new Promise<ImportedComponent>(resolve => {
    import(/* webpackPrefetch: true */'@/pages/vocabulary/VocabularyPage.vue').then((val) => resolve((val as unknown) as ImportedComponent))
  })
  loadIndicator.value = false
  loader?.unsubscribe()
  loader = gracefulLoad(compImport).subscribe({
    next: ({ loader }) => {
      loadIndicator.value = loader
    },
    complete: () => {
      loader?.unsubscribe()
    }
  })
  return compImport
})

const listsPageRef = ref<InstanceType<typeof ListsPageType> | null>(null)
const ListsPage = defineAsyncComponent(() => {
  const compImport = new Promise<ImportedComponent>(resolve => {
    import(/* webpackPrefetch: true */'@/pages/vocabulary/ListsPage.vue').then((val) => resolve((val as unknown) as ImportedComponent))
  })
  loadIndicator.value = false
  loader?.unsubscribe()
  loader = gracefulLoad(compImport).subscribe({
    next: ({ loader }) => {
      loadIndicator.value = loader
    },
    complete: () => {
      loader?.unsubscribe()
    }
  })
  return compImport
})

const tagsPageRef = ref<InstanceType<typeof TagsPageType> | null>(null)
const TagsPage = defineAsyncComponent(() => {
  const compImport = new Promise<ImportedComponent>(resolve => {
    import(/* webpackPrefetch: true */'@/pages/vocabulary/TagsPage.vue').then((val) => resolve((val as unknown) as ImportedComponent))
  })
  loadIndicator.value = false
  loader?.unsubscribe()
  loader = gracefulLoad(compImport).subscribe({
    next: ({ loader }) => {
      loadIndicator.value = loader
    },
    complete: () => {
      loader?.unsubscribe()
    }
  })
  return compImport
})

// other
const ErrorNotFoundPage = defineAsyncComponent(() => {
  const compImport = new Promise<ImportedComponent>(resolve => {
    import('@/pages/error/ErrorNotFoundPage.vue').then((val) => resolve((val as unknown) as ImportedComponent))
  })
  loadIndicator.value = false
  loader?.unsubscribe()
  loader = gracefulLoad(compImport).subscribe({
    next: ({ loader }) => {
      loadIndicator.value = loader
    },
    complete: () => {
      loader?.unsubscribe()
    }
  })
  return compImport
})

/* const TierPage = defineAsyncComponent(() => {
  const compImport = new Promise<ImportedComponent>(resolve => {
    import('@/pages/auth/TierPage.vue').then((val) => resolve((val as unknown) as ImportedComponent))
  })
  loadIndicator.value = false
  loader?.unsubscribe()
  loader = gracefulLoad(compImport).subscribe({
    next: ({ loader }) => {
      loadIndicator.value = loader
    },
    complete: () => {
      loader?.unsubscribe()
    }
  })
  return compImport
}) */

/*
This is the main back function for the app. It delegeates the back button response to the active page, and if the active
page does not handle it, the back event is handled here
*/
function onBackButton (): void {
  let handledByChildComp = false
  switch (page.value) {
    case ROUTE_NAMES.VOCABULARY:
      if (vocabularyPageRef.value) {
        handledByChildComp = vocabularyPageRef.value.onBackButton()
      } else {
        handledByChildComp = false
      }
      break
    case ROUTE_NAMES.VOCABULARY_LISTS:
      if (listsPageRef.value) {
        handledByChildComp = listsPageRef.value.onBackButton()
      } else {
        handledByChildComp = false
      }
      break
    case ROUTE_NAMES.ACCOUNT:
      console.log('here!')
      break
    case ROUTE_NAMES.ACHIEVEMENTS:
      console.log('here!')
      break
    case ROUTE_NAMES.CONTACT:
      console.log('here!')
      break
    case ROUTE_NAMES.DEBUG:
      if (debugPageRef.value) {
        handledByChildComp = debugPageRef.value.onBackButton()
      } else {
        handledByChildComp = false
      }
      break
    case ROUTE_NAMES.SEARCH:
      console.log('here!')
      break
    case ROUTE_NAMES.HELP:
      console.log('here!')
      break
    case ROUTE_NAMES.SETTINGS_APPEARANCE:
      if (appearanceSettingsPageRef.value) {
        handledByChildComp = appearanceSettingsPageRef.value.onBackButton()
      } else {
        handledByChildComp = false
      }
      break
    case ROUTE_NAMES.SETTINGS_OFFLINE:
      if (offlineSettingsPageRef.value) {
        handledByChildComp = offlineSettingsPageRef.value.onBackButton()
      } else {
        handledByChildComp = false
      }
      break
    case ROUTE_NAMES.DICTIONARY:
      console.log('here!')
      break
    case ROUTE_NAMES.GETTING_STARTED:
      console.log('here!')
      break
    case ROUTE_NAMES.HOME:
      if (homePageRef.value) {
        handledByChildComp = homePageRef.value.onBackButton()
      } else {
        handledByChildComp = false
      }
      break
    default:
      throw new Error('Backbutton not implemented for this route!')
  }
  console.log('going back!')
  appState.value.searchMode = false
  if (!handledByChildComp) {
    globalStore.setToolbarConfig(pageToolbarConfig)
  }
}

onUnmounted(() => {
  loader?.unsubscribe()
})

</script>
