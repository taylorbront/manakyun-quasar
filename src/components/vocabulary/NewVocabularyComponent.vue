<template>
  <div class="fit column justify-start no-wrap" :class="{'mk-dialog-truncated': props.dialogeOpenModel}">
    <div v-if="!appMode" class="column">
      <div class="row justify-between items-center" :class="{'q-pl-sm': $q.screen.xs, 'q-pl-md': $q.screen.gt.xs, 'q-py-xs': !appMode && advancedOptions, 'q-pt-sm': !appMode && !advancedOptions}">
        <div class="row justify-start items-center">
          <p class="q-my-none" :class="{'ui-fsize-12': $q.screen.xs, 'ui-fsize-16': $q.screen.gt.xs}">{{ props.editMode ? $i18n.t('NewVocabularyComponent.titles.edit_mode') : $i18n.t('NewVocabularyComponent.titles.new_mode')}}</p>
          <q-btn v-if="!props.editMode" class="q-ml-sm ui-fsize-1" color="clickable-widget-color" flat dense no-caps icon="file_download" label="Import" />
        </div>
        <div class="row items-center q-pr-sm">
          <q-btn flat round size="1em" icon="settings" color="clickable-widget-color" @click="globalStore.openSettingsDialog('new_vocabulary')" />
          <q-btn flat round icon="help" size="1em" color="clickable-widget-color" @click="globalStore.openHelpDialog('new_vocabulary')" />
          <q-btn v-if="advancedOptions && !appMode" flat round icon="cancel" color="red" size="1em" @click="toggleNewVocabForm(false)" />
        </div>
      </div>
      <q-separator v-if="advancedOptions"/>
    </div>

    <OverlayScrollbarsComponent defer :options="scrollbarOptions">
      <div class="column justify-start no-wrap">
        <q-form @submit="onSubmit()" @reset="onReset">
          <div v-if="!advancedOptions">
            <div class="row">
              <div class="col-12 col-md-6 q-mt-md" :class="inputFieldClasses">
                <div class="field-wrapper">
                  <p class="ui-fsize-11 q-my-none">Japanese word/phrase</p>
                  <q-input outlined dense @click.stop.prevent="japaneseWordFocused(1)" class="jp-text jp-fsize-12" input-class="jp-text-linesize-smaller"
                    v-model="japaneseWords[0].value" placeholder="Eg. 本、学校、行く..." autogrow :hide-bottom-space="!hasInputError" :error="hasInputError" :error-message="$i18n.t('NewVocabularyComponent.messages.missing_input')" >
                    <template v-slot:append>
                      <q-spinner-pie v-if="checkingVocab" color="primary"/>
                      <q-icon v-else-if="japaneseWords[0].value.length > 0" name="cancel" @click.stop.prevent="clearJpInput(0)" color="red" class="cursor-pointer" />
                    </template>
                    <q-menu v-if="userSettings.new_vocab_form.vocab_suggestions" ref="dropdownVocabSuggMenu" no-parent-event fit no-focus v-model="vocabSuggestionsDropdown">
                      <VocabSuggestionsComponent ref="dropdownVocabSuggComponent" dropdown-mode :dropdown-mode-max-count="suggestionsMax"
                        @on-suggestion-selected="selectSuggestion"
                        @on-more-clicked="openVocabSuggestionsDialog"/>
                    </q-menu>
                  </q-input>
                  <div v-if="showDuplicatesMessage" class="row items-center justify-start">
                    <q-btn flat icon="warning" color="clickable-widget-color" dense @click="duplicateVocabsDialog = true">{{ $i18n.t('NewVocabularyComponent.messages.duplicate_vocab') }}</q-btn>
                  </div>
                </div>
              </div>

              <div class="col-12 col-md-6 column q-mt-md" style="align-self: stretch;" :class="inputFieldClasses">
                <div class="field-wrapper">
                  <p class="ui-fsize-11 q-my-none">Reading (kana/romaji)</p>
                  <div class="flex-grow">
                    <q-resize-observer @resize="onReadingFormResize" />
                    <div v-if="userSettings.new_vocab_form.readingMode === 'simple'">
                      <q-input dense v-model="readings[0].value.readingInput" outlined class="flex-grow jp-text jp-fsize-12" placeholder="Eg. ほん、gakkou、いく..."></q-input>
                    </div>
                    <div v-else-if="readings[0].value.category !== 'mixed'" class="row flex-grow">
                      <q-input dense v-model="readings[0].value.readingInput" outlined class="flex-grow jp-text jp-fsize-12" placeholder="Eg. ほん、gakkou、いく...">
                      </q-input>
                    </div>

                    <div v-else-if="readings[0].value.category === 'mixed'">
                      <div v-if="readingEditToggles[0]" class="row items-end justify-center">
                        <div v-for="(token,index) in readings[0].value.tokens" v-bind:key="`0_${index}`" :class="{reverse: globalStore.userSettings.rubyMode == 'bottom'}" class="q-ma-none q-pa-none column items-center justify-end jp-text jp-fsize-12">
                          <div v-if="token.furigana !== undefined" class="furigana-input-container">
                            <q-input v-model="token.furigana" :input-class="{'furigana-input':true}" :input-style="{textAlign:'center'}" outlined dense></q-input>
                          </div>
                          <p v-else class="q-my-none">&nbsp;</p>
                          <p class="q-my-none readingText readingKanji">{{ token.base }}</p>
                        </div>
                        <div class="row flex-center">
                          <q-btn flat round icon="check" class="btn-flat q-ml-sm" color="green" @click="saveReadingEdit(0)"/>
                          <q-btn flat round icon="cancel" color="red" @click="cancelReadingEdit(0)"/>
                        </div>
                      </div>

                      <q-card v-else class="q-pa-xs" flat bordered>
                        <div class="row justify-between no-wrap">
                          <p v-if="readings[0].value.rubyResult.length > 0" v-html="readings[0].value.rubyResult" class="q-my-none q-ml-sm jp-text jp-fsize-12 ruby-text ruby-fsize-1"></p>
                          <div>
                            <q-btn v-if="!readingLoaders[0]" flat round color="primary" icon="edit" class="q-ml-sm" @click="openJapaneseReadingEdit(0)"/>
                            <q-spinner-pie v-if="readingLoaders[0]" color="primary"/>
                          </div>
                        </div>
                      </q-card>
                    </div>

                  </div>
                </div>
              </div>

            </div>

            <div class="row">
              <div class="col-12 col-md-6 q-mt-md" :class="inputFieldClasses">
                <div class="field-wrapper">
                  <p class="ui-fsize-11 q-my-none">English translation</p>
                  <q-input dense outlined v-model="englishes[0].value" class="ui-fsize-1" placeholder="Enter English translation..."></q-input>
                </div>
              </div>
              <div class="col-12 col-md-6 q-mt-md" :class="[{}, inputFieldClasses]">
                <div class="field-wrapper">
                  <p class="ui-fsize-11 q-my-none">English translation</p>
                  <q-input dense outlined v-model="englishes[1].value" class="ui-fsize-1" placeholder="Enter English translation..."></q-input>
                </div>
              </div>
            </div>

            <div class="row">
              <div class="col-12 col-md-6 q-mt-md" :class="inputFieldClasses">
                <div class="field-wrapper">
                  <p class="ui-fsize-11 q-my-none">Add Tags</p>
                  <q-field ref="tagField" outlined dense @click="tagFieldClicked" class="cursor-pointer mk-field-chips" clearable>
                    <div class="row items-center q-py-xs">
                      <q-chip v-for="(selectedTag, index) in selectedTags" dense class="q-px-sm q-py-xs ui-fsize-08" v-bind:key="index" color="chip-tag" text-color="white" icon="sell">
                        {{ selectedTag.title }}
                      </q-chip>
                      <q-btn v-if="selectedTags.length > 0" flat round color="clickable-widget-color" :icon="userSettings.new_vocab_form.lock_tags ? 'lock' : 'lock_open'" @click.stop.prevent="toggleTagLock" size="0.8em">
                        <q-tooltip class="ui-fsize-09 bg-indigo" :delay="TOOLTIP_DELAY">
                          <div style="max-width: 400px;">
                          When enabled, your tag selection is not cleared after submitting vocabulary.
                          </div>
                        </q-tooltip>
                      </q-btn>
                      <q-btn v-if="selectedTags.length > 0" flat round color="red" icon="close" @click.stop.prevent="clearSelectedTags"/>
                    </div>
                    <template v-if="selectedTags.length === 0" v-slot:prepend>
                      <q-icon name="sell" class="q-pt-sm" />
                    </template>

                    <template v-if="selectedTags.length === 0" v-slot:append>
                      <q-icon name="arrow_drop_down" class="q-pt-sm"/>
                    </template>
                  </q-field>
                </div>
              </div>
              <div class="col-12 col-md-6 q-mt-md" :class="inputFieldClasses">
                <div class="field-wrapper">
                  <p class="ui-fsize-11 q-my-none">Add to Lists</p>
                  <q-field ref="liebiaoField" outlined dense @click="labelFieldClicked" class="cursor-pointer mk-field-chips" clearable>
                    <div class="row items-center q-py-xs">
                      <q-chip v-for="(selectedLiebiao, index) in selectedLiebiaos" class="q-px-sm q-py-xs ui-fsize-08" v-bind:key="index" color="chip-list" text-color="white"
                      icon="ballot">
                        <template v-for="(liebiaoTitle, index) in getLiebiaoTitlePath(selectedLiebiao)" v-bind:key="`titles${index}`">
                          {{ liebiaoTitle }} <q-icon class="" size="1.5em" v-if="index < getLiebiaoTitlePath(selectedLiebiao).length - 1"  name="chevron_right"/>
                        </template>
                      </q-chip>
                      <q-btn v-if="selectedLiebiaos.length > 0" flat round color="clickable-widget-color" :icon="userSettings.new_vocab_form.lock_liebiaos ? 'lock' : 'lock_open'" @click.stop.prevent="toggleLiebiaoLock" size="0.8em">
                        <q-tooltip class="ui-fsize-09 bg-indigo" :delay="TOOLTIP_DELAY">
                          <div style="max-width: 400px;">
                          When enabled, your list selection is not cleared after submitting a vocabulary.
                          </div>
                        </q-tooltip>
                      </q-btn>
                      <q-btn v-if="selectedLiebiaos.length > 0" flat round color="red" icon="close" @click.stop.prevent="clearSelectedLiebiaos"/>
                    </div>
                    <template v-if="selectedLiebiaos.length === 0" v-slot:prepend>
                      <q-icon name="ballot" class="q-pt-sm"/>
                    </template>

                    <template v-if="selectedLiebiaos.length === 0" v-slot:append>
                      <q-icon name="arrow_drop_down" class="q-pt-sm" />
                    </template>
                  </q-field>
                </div>
              </div>
            </div>
          </div>

          <div v-if="advancedOptions" :class="{'q-mx-sm': $q.screen.gt.xs}">
            <template v-for="index in japaneseWordCount" v-bind:key="index">
              <p v-if="index == 2" class="ui-fsize-12 q-ml-md q-mb-none q-mt-lg">Additional forms</p>
              <div class="row q-mt-sm" >
                <div class="col-12 col-md-6 column" :class="['q-mt-sm', inputFieldClasses]">
                  <div class="field-wrapper">
                    <p class="ui-fsize-11 q-my-none">Japanese word/phrase</p>
                    <q-input outlined dense @click.stop.prevent="japaneseWordFocused(index)" :hide-bottom-space="!hasInputError" :error="hasInputError" :error-message="$i18n.t('NewVocabularyComponent.messages.missing_input')"
                      class="jp-text jp-fsize-12" v-model="japaneseWords[index - 1].value" placeholder="Eg. 本、学校、行く...">
                      <template v-slot:append>
                        <q-spinner-pie v-if="index === 1 && checkingVocab" color="primary"/>
                        <q-icon v-else-if="japaneseWords[index - 1].value.length > 0" name="cancel" @click.stop.prevent="clearJpInput(index - 1)" color="red" class="cursor-pointer" />
                      </template>
                      <q-menu v-if="index === 1 && userSettings.new_vocab_form.vocab_suggestions && !checkingVocab" ref="dropdownVocabSuggMenu" no-parent-event fit no-focus v-model="vocabSuggestionsDropdown">
                        <VocabSuggestionsComponent ref="dropdownVocabSuggComponent" dropdown-mode :dropdown-mode-max-count="suggestionsMax"
                          @on-suggestion-selected="selectSuggestion" @on-more-clicked="openVocabSuggestionsDialog"/>
                      </q-menu>
                    </q-input>
                    <div v-if="index === 1 && showDuplicatesMessage" class="row items-center justify-start">
                      <q-btn flat icon="warning" color="clickable-widget-color" dense @click="duplicateVocabsDialog = true">{{ $i18n.t('NewVocabularyComponent.messages.duplicate_vocab') }}</q-btn>
                    </div>
                  </div>
                </div>

                <div class="col-12 col-md-6 column q-mt-sm" :class="inputFieldClasses">
                  <div class="field-wrapper">
                    <p class="ui-fsize-11 q-my-none">Reading</p>
                    <div style="flex-grow: 1;">
                      <div v-if="userSettings.new_vocab_form.readingMode === 'simple'">
                        <q-input dense v-model="readings[index - 1].value.readingInput" outlined class="flex-grow jp-text jp-fsize-12" placeholder="Eg. ほん、gakkou、いく..."></q-input>
                      </div>
                      <div v-else-if="readings[index - 1].value.category !== 'mixed'" class="row flex-grow">
                          <q-input dense v-model="readings[index - 1].value.readingInput" :disable="readingLoaders[index - 1]" outlined class="flex-grow jp-text jp-fsize-12" placeholder="Eg. ほん、gakkou、いく...">
                            <template v-slot:append v-if="readingLoaders[index - 1]">
                              <q-spinner-pie color="primary"/>
                            </template>
                          </q-input>
                      </div>

                      <div v-else-if="readings[index - 1].value.category === 'mixed'">
                        <div v-if="readingEditToggles[index - 1]" class="row items-end justify-center">
                          <div v-for="(token, rstreamIndex) in readings[index - 1].value.tokens" v-bind:key="`0_${rstreamIndex}`" :class="{reverse: globalStore.userSettings.rubyMode == 'bottom'}" class="q-ma-none q-pa-none column items-center justify-end jp-text jp-fsize-12">
                            <div v-if="token.furigana !== undefined" class="furigana-input-container">
                              <q-input v-model="token.furigana" :input-class="{'furigana-input':true}" :input-style="{textAlign:'center'}" outlined dense></q-input>
                            </div>
                            <p v-else class="q-my-none">&nbsp;</p>
                            <p class="q-my-none readingText readingKanji">{{ token.base }}</p>
                          </div>
                          <q-btn flat round icon="check" color="green" @click="saveReadingEdit(index - 1)"/>
                          <q-btn flat round icon="cancel" color="red" @click="cancelReadingEdit(index - 1)"/>
                        </div>

                        <q-card v-else class="q-pa-xs" flat bordered>
                          <div class="row justify-between no-wrap">
                            <p v-if="readings[index - 1].value.rubyResult.length > 0" v-html="readings[index - 1].value.rubyResult" class="q-my-none q-ml-sm jp-text jp-fsize-12 ruby-text ruby-fsize-1"></p>
                            <div>
                              <q-btn v-if="!readingLoaders[index - 1]" flat round color="clickable-widget-color" icon="edit" padding="6px" class="q-ml-sm" @click="openJapaneseReadingEdit(index - 1)"/>
                              <q-spinner-pie v-if="readingLoaders[index - 1]" color="clickable-widget-color" padding="6px"/>
                            </div>
                          </div>
                        </q-card>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </template>

            <div v-if="japaneseWordCount <= VOCABULARY_MAX_VARIANTS" class="row items-center">
              <div class="col-12 col-md-6 q-mt-sm" :class="inputFieldClasses">
                <div class="field-wrapper">
                  <q-btn color="clickable-widget-color" class="ui-fsize-09" no-caps flat icon="add" label="Additional form" @click="addVariant" />
                </div>
              </div>
              <div class="col-12 col-md-6 q-px-lg q-mt-sm">
                <div class="field-wrapper"></div>
              </div>
            </div>

            <q-separator inset class="q-mt-md"/>

            <template v-for="index in Math.ceil(englishCount/2)" v-bind:key="index">
              <div class="row">
                <div class="col-12 col-md-6 q-mt-md" :class="inputFieldClasses">
                  <div class="field-wrapper">
                    <template v-if="englishes[((index * 2) - 1) - 1] !== undefined">
                      <p class="ui-fsize-11 q-my-none">English Translation #{{ ((index * 2) - 1) }}</p>
                      <q-input v-model="englishes[((index * 2) - 1) - 1].value" dense outlined placeholder="Enter English translation...">
                      </q-input>
                    </template>
                  </div>
                </div>
                <div class="col-12 col-md-6 q-mt-md" :class="inputFieldClasses">
                  <div class="field-wrapper">
                    <template v-if="englishes[(index * 2) - 1] !== undefined">
                      <p class="ui-fsize-11 q-my-none">English Translation #{{ index * 2 }}</p>
                      <q-input v-model="englishes[(index * 2) - 1].value" dense outlined placeholder="Enter English translation...">
                      </q-input>
                    </template>
                  </div>
                </div>
              </div>
            </template>

            <div class="row" v-if="englishes.length < VOCABULARY_MAX_ENGLISHES">
              <div class="col-12 col-md-6 q-mt-sm row justify-start items-center" :class="inputFieldClasses">
                <div class="field-wrapper">
                  <q-btn color="clickable-widget-color" class="ui-fsize-09" no-caps flat icon="add" label="English Translation" @click="addEnglish" />
                </div>
              </div>
              <div class="col-12 col-md-6 q-mt-sm" :class="inputFieldClasses">
                <div class="field-wrapper"></div>
              </div>
            </div>

            <q-separator inset class="q-mt-md q-mb-sm" />

            <div class="row">
              <div class="col-12 col-md-6 q-mt-md" :class="inputFieldClasses">
                <div class="field-wrapper">
                  <p class="ui-fsize-11 q-my-none">Add Tags</p>
                  <q-field ref="tagField2" outlined dense @click="tagFieldClicked" class="cursor-pointer mk-field-chips" clearable>
                    <div class="row items-center longable-chips q-py-xs">
                      <q-chip v-for="(selectedTag, index) in selectedTags" v-bind:key="index" color="chip-tag" class="q-px-sm q-py-xs ui-fsize-08" text-color="white" icon="sell">
                        {{ selectedTag.title }}
                      </q-chip>
                      <q-btn v-if="selectedTags.length > 0" flat round color="clickable-widget-color" :icon="userSettings.new_vocab_form.lock_tags ? 'lock' : 'lock_open'" @click.stop.prevent="toggleTagLock" size="0.8em">
                        <q-tooltip class="ui-fsize-09 bg-indigo" :delay="TOOLTIP_DELAY">
                          <div style="max-width: 400px;">
                          When enabled, your tags selection is not cleared after submitting vocabulary.
                          </div>
                        </q-tooltip>
                      </q-btn>
                      <q-btn v-if="selectedTags.length > 0" flat round color="red" icon="close" @click.stop.prevent="clearSelectedTags"/>
                    </div>
                    <template v-if="selectedTags.length === 0" v-slot:prepend>
                      <q-icon name="sell" class="q-pt-sm" />
                    </template>

                    <template v-if="selectedTags.length === 0" v-slot:append>
                      <q-icon name="arrow_drop_down" class="q-pt-sm"/>
                    </template>
                  </q-field>
                </div>
              </div>

              <div class="col-12 col-md-6 q-mt-md" :class="inputFieldClasses">
                <div class="field-wrapper">
                  <p class="ui-fsize-11 q-my-none">Add to Lists</p>
                  <q-field ref="liebiaoField2" outlined dense @click="labelFieldClicked" class="cursor-pointer mk-field-chips" clearable>
                    <div class="row items-center longable-chips q-py-xs">
                      <q-chip v-for="(selectedLiebiao, index) in selectedLiebiaos" v-bind:key="index" color="chip-list" class="q-px-sm q-py-xs ui-fsize-08" text-color="white"
                      icon="ballot">
                      <p class="q-my-none">
                        <template v-for="(liebiaoTitle, index) in getLiebiaoTitlePath(selectedLiebiao)" v-bind:key="`titles${index}`">
                          {{ liebiaoTitle }} <q-icon class="" size="1.5em" v-if="index < getLiebiaoTitlePath(selectedLiebiao).length - 1"  name="chevron_right"/>
                        </template>
                      </p>
                      </q-chip>
                      <q-btn v-if="selectedLiebiaos.length > 0" flat round color="clickable-widget-color" :icon="userSettings.new_vocab_form.lock_liebiaos ? 'lock' : 'lock_open'" @click.stop.prevent="toggleLiebiaoLock" size="0.8em">
                        <q-tooltip class="ui-fsize-09 bg-indigo" :delay="TOOLTIP_DELAY">
                          <div style="max-width: 400px;">
                          When enabled, your lists selection is not cleared after submitting a vocabulary.
                          </div>
                        </q-tooltip>
                      </q-btn>
                      <q-btn v-if="selectedLiebiaos.length > 0" flat round color="red" icon="close" @click.stop.prevent="clearSelectedLiebiaos"/>
                    </div>
                    <template v-if="selectedLiebiaos.length === 0" v-slot:prepend>
                      <q-icon name="ballot" class="q-pt-sm"/>
                    </template>

                    <template v-if="selectedLiebiaos.length === 0" v-slot:append>
                      <q-icon name="arrow_drop_down" class="q-pt-sm" />
                    </template>
                  </q-field>
                </div>
              </div>
            </div>

            <div class="row">
              <div class="col-12 col-md-6 q-mt-md" :class="inputFieldClasses">
                <div class="field-wrapper">
                  <p class="ui-fsize-11 q-my-none">Add Part-of-Speech Tags</p>
                  <q-field ref="posTagField" outlined dense @click="posTagFieldClicked" class="cursor-pointer mk-field-chips" clearable>
                    <div class="row items-center longable-chips q-py-xs">
                      <q-chip v-for="(selectedPosTag, index) in selectedPosTags" v-bind:key="index" color="chip-postag" class="q-px-sm q-py-xs ui-fsize-08" text-color="white" icon="label">
                       {{ selectedPosTag.title }}
                      </q-chip>
                      <q-btn v-if="selectedPosTags.length > 0" flat round color="red" icon="close" @click.stop.prevent="clearSelectedPosTags"/>
                    </div>
                    <template v-if="selectedPosTags.length === 0" v-slot:prepend>
                      <q-icon name="sell" class="q-pt-sm" />
                    </template>

                    <template v-if="selectedPosTags.length === 0" v-slot:append>
                      <q-icon name="arrow_drop_down" class="q-pt-sm"/>
                    </template>
                  </q-field>
                </div>
              </div>
              <div class="col-12 col-md-6 q-mt-md" :class="inputFieldClasses">
                <div class="field-wrapper"></div>
              </div>
            </div>

            <q-separator inset class="q-mt-lg" />

            <template v-for="index in exampleInputCount" v-bind:key="`examples_${index}`">
              <q-separator v-if="index > 1" inset class="q-mt-lg" />
              <p class="ui-fsize-12 q-mt-md q-mb-sm q-ml-md">{{ `Example Sentence ${index}`}}</p>
              <div class="row" >
                <div class="col-12 col-md-6 q-mt-sm" :class="inputFieldClasses">
                  <div class="field-wrapper">
                    <div class="row justify-between items-center">
                      <p class="ui-fsize-11 q-my-none">Sentence</p>
                    </div>
                    <q-input color="jp-text jp-fsize-12" v-model="examples[index - 1].value" dense outlined placeholder="Enter Japanese example sentence...">
                    </q-input>
                  </div>
                </div>
                <div class="col-12 col-md-6 q-mt-sm" :class="inputFieldClasses">
                  <div class="field-wrapper">
                    <p class="ui-fsize-11 q-my-none">Reading</p>
                    <div class="flex-grow jp-text jp-fsize-1">
                      <div v-if="userSettings.new_vocab_form.readingMode === 'simple'">
                        <q-input dense v-model="exampleReadings[index - 1].value.readingInput" outlined class="flex-grow jp-text jp-fsize-12" placeholder="Enter reading (furigana)..."></q-input>
                      </div>
                      <div v-else-if="exampleReadings[index - 1].value.category !== 'mixed'" class="row flex-grow">
                        <q-input dense v-model="exampleReadings[index - 1].value.readingInput" outlined placeholder="Enter reading for sentence..." class="flex-grow jp-text jp-fsize-12">
                        </q-input>
                      </div>

                      <div v-else-if="exampleReadings[index - 1].value.category === 'mixed'">
                        <div v-if="exampleEditToggles[index - 1]" class="row items-end justify-center">
                          <div v-for="(token, rstreamIndex) in exampleReadings[index - 1].value.tokens" v-bind:key="`0_${rstreamIndex}`" :class="{reverse: globalStore.userSettings.rubyMode == 'bottom'}" class="q-ma-none q-pa-none column items-center justify-end jp-text jp-fsize-12">
                            <div v-if="token.furigana !== undefined" class="furigana-input-container">
                              <q-input v-model="token.furigana" :input-class="{'furigana-input':true}" :input-style="{textAlign:'center'}" outlined dense></q-input>
                            </div>
                            <p v-else class="q-my-none">&nbsp;</p>
                            <p class="q-my-none readingText readingKanji">{{ token.base }}</p>
                          </div>
                          <div class="row flex-center">
                            <q-btn flat round icon="check" color="green" @click="saveExampleEdit(index - 1)"/>
                            <q-btn flat round icon="cancel" color="red" @click="cancelExampleEdit(index - 1)"/>
                          </div>
                        </div>

                        <q-card v-else class="q-pa-xs" flat bordered>
                          <div class="row justify-between">
                            <p v-if="exampleReadings[index - 1].value.rubyResult.length > 0" v-html="exampleReadings[index - 1].value.rubyResult" class="q-my-none q-ml-sm jp-text jp-fsize-12 ruby-text ruby-fsize-1"></p>
                            <div>
                              <q-btn flat round color="clickable-widget-color" icon="edit" padding="6px" class="q-ml-sm" @click="openExampleEdit(index - 1)"/>
                            </div>
                          </div>
                        </q-card>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="row">
                <div class="col-12 col-md-6 q-mt-md" :class="inputFieldClasses">
                  <div class="field-wrapper">
                    <div class="row justify-between items-center">
                      <p class="ui-fsize-11 q-my-none">Translation</p>
                    </div>
                    <q-input class="ui-fsize-1" v-model="exampleTranslations[index - 1]" dense outlined placeholder="Enter English translation...">
                    </q-input>
                  </div>
                </div>
                <div class="col-12 col-md-6" :class="inputFieldClasses">
                  <div class="field-wrapper">
                  </div>
                </div>
              </div>
            </template>

            <div class="row q-ml-lg q-mt-sm" v-if="exampleInputCount < VOCABULARY_MAX_EXAMPLES">
              <q-btn color="clickable-widget-color" class="ui-fsize-09" flat icon="add" no-caps label="Example Sentence" @click="addExample" />
            </div>

            <q-separator inset class="q-mt-lg" />

            <div class="row">
              <div class="col-12 col-md-6 q-mt-md" :class="inputFieldClasses">
                <div class="field-wrapper">
                  <div class="row justify-between items-center">
                    <p class="ui-fsize-11 q-my-none">Audio Files</p>
                  </div>
                  <q-card bordered flat :dark="$q.dark.isActive" class="" :class="[$q.dark.isActive ? 'bg-mock-field-dark' : 'bg-mock-field-light']">
                    <template v-slot:default>
                      <q-file v-model="audioFilesRaw" ref="audioFileInput" multiple append class="hidden absolute"
                        @update:model-value="qfileInputUpdated" :max-file-size="VOCABULARY_MAX_AUDIO_FILE_SIZE" :max-files="VOCABULARY_MAX_AUDIO_FILE_COUNT" @rejected="onFileAttachRejected"
                        accept="audio/*" />
                      <div class="fit" style="display: grid;" id="fileDropZone" >
                        <div class="row flex-center grid-unit-cell q-pa-sm" >
                          <div class="fit" :class="{'isDraggedOver': isAudioFileDragOver}">
                            &nbsp;
                          </div>
                        </div>
                        <div class="fit column flex-center grid-unit-cell">
                          <div class="row full-width flex-center" :class="{'full-height': audioFiles.length <= 0}">
                            <div id="openBrowserClickZone" class="row full-width justify-between items-center cursor-pointer"
                              :class="[$q.dark.isActive ? 'text-grey-11' : 'text-grey-8',
                                {'full-height': audioFiles.length <= 0}]">
                              <div class="row flex-center full-width" :class="{'no-pointer-events':isAudioFileDragOver}">
                                <q-btn id="innerClickZone" class="row justify-between full-width" flat no-caps >
                                  <div class="row flex-center flex-shrink" :class="[$q.dark.isActive ? 'text-grey-13' : 'text-grey-8']">
                                    <q-spinner-pie v-if="audioFileLoading" />
                                    <q-icon v-else name="audio_file" size="1.7em"/>
                                    <p class="q-my-none text-body2 q-ml-sm" >Drop files here or click to browse...</p>
                                  </div>
                                  <div class="row justify-end items-center flex-grow" >
                                    <q-btn icon="help" flat round dense color="clickable-widget-color" size="1em" @click.stop="globalStore.openHelpDialog('audio_files')"/>
                                  </div>
                                </q-btn>
                              </div>

                            </div>
                            <q-separator v-if="audioFiles.length > 0" style="width: 96%;"/>
                            <div v-for="(audioFile, fileIndex) in audioFiles" :key="`audioFile_${audioFile.audioFileID}`" class="column full-width flex-center">
                              <AudiofileSettings :file-index="fileIndex" @move-file-position="moveFilePosition" @delete-file="deleteFile"/>
                              <q-separator v-if="fileIndex < audioFiles.length - 1" style="width: 96%;" class=""/>
                            </div>
                          </div>
                        </div>
                      </div>
                    </template>
                  </q-card>
                </div>
              </div>
              <div class="col-12 col-md-6 q-mt-md" :class="inputFieldClasses">
                <div class="field-wrapper">

                </div>
              </div>
            </div>

            <q-separator inset class="q-mt-lg" />

            <div class="row">
              <div class="col-12 col-md-6 q-mt-md" :class="inputFieldClasses">
                <div class="field-wrapper">
                  <div class="row justify-between items-center">
                    <p class="ui-fsize-11 q-my-none">Quiz Hint</p>
                  </div>
                  <q-input v-model="hint" dense class="ui-fsize-1" outlined placeholder="Enter quiz hint...">
                    <template v-slot:prepend v-if="hint.length < 1">
                      <q-icon name="live_help"/>
                    </template>
                  </q-input>
                </div>
              </div>
              <div class="col-12 col-md-6 q-mt-md" :class="inputFieldClasses">
                <div class="field-wrapper">
                  <div v-if="$q.screen.gt.sm" class="row justify-between items-center">
                    <p class="ui-fsize-1 q-my-none">&nbsp;</p>
                  </div>
                  <div class="row items-center justify-start">
                    <q-checkbox v-model="noQuiz" label="Exclude from quizes" class="ui-fsize-1" />
                  </div>
                </div>
              </div>
            </div>

            <q-separator inset class="q-mt-lg" />

            <div class="row">
              <div class="col-12 col-md-6 q-mt-md" :class="inputFieldClasses">
                <div class="field-wrapper">
                  <div class="row justify-between items-center">
                    <p class="ui-fsize-11 q-my-none">Note</p>
                  </div>
                  <q-input type="textarea" v-model="note" dense outlined class="ui-fsize-1" placeholder="Enter additional notes/information...">
                    <template v-slot:prepend v-if="note.length < 1">
                      <q-icon name="text_snippet"/>
                    </template>
                  </q-input>
                </div>
              </div>
              <div class="col-12 col-md-6 q-mt-md" :class="inputFieldClasses">
                <div class="field-wrapper">
                  <div class="row justify-between items-center">
                    <p class="ui-fsize-11 q-my-none">Learning Status</p>
                  </div>
                  <q-select v-model="selectedStatus" :options="statusOptions" dense outlined>
                  </q-select>
                </div>
              </div>
            </div>

          </div>
        </q-form>
        <div class="q-px-md q-mt-md">
          <div v-if="!advancedOptions" class="row justify-center q-mt-sm">
            <q-btn flat color="clickable-widget-color" class="ui-fsize-09" icon="expand_more" label="More Fields" @click="toggleAdvancedOptions"/>
          </div>
          <div v-if="appMode" class="column flex-center full-width q-mb-md">
            <div class="row justify-around items-center full-width">
              <q-btn :label="props.editMode ? 'Save' : 'Add'" class="btn-filled ui-fsize-1" @click="onSubmit()" :loading="submitLoader"></q-btn>
              <q-checkbox v-model="addingKeepOpen" class="" :label="appMode ? 'Keep page open' : 'Keep window open'" />
            </div>
            <q-btn label="Cancel" class="btn-filled negative q-mt-md ui-fsize-1" @click="toggleNewVocabForm(false)"></q-btn>
          </div>
          <div v-else class="row justify-evenly q-mb-md" :class="{'q-mt-lg': advancedOptions}">
            <div class="row justify-center">
              <q-btn :label="props.editMode ? 'Save' : 'Add'" class="btn-filled ui-fsize-1" @click="onSubmit()" :loading="submitLoader"></q-btn>
              <q-checkbox v-model="addingKeepOpen" class="q-ml-sm ui-fsize-1" label="Keep window open" />
            </div>
            <q-btn label="Cancel" class="btn-filled negative ui-fsize-1" @click="toggleNewVocabForm(false)"></q-btn>
          </div>
        </div>
      </div>
    </OverlayScrollbarsComponent>

    <MKDialoge :cardClasses="popupDialogClasses" square bordered flat v-model="listMenu" no-refocus :persistent="liebiaoDialogPersistent">
      <LiebiaoComponent ref="liebiaoCompRef" pop-up-mode tree-data-is-injected selection-mode @okay-button="onLiebiaoOkayButton" @close-button="onLiebiaoCloseButton" :liebiao-loading-sub="liebiaoLoadingSub"/>
    </MKDialoge>

    <MKDialoge :cardClasses="popupDialogClasses" square bordered flat v-model="tagMenu" no-refocus :persistent="tagDialogPersistent">
      <TagComponent ref="tagCompRef" pop-up-mode tag-data-is-injected selection-mode @okay-button="onTagOkayButton" @close-button="onTagCloseButton" :tag-loading-sub="tagLoadingSub"/>
    </MKDialoge>

    <MKDialoge :cardClasses="posTagPopupDialogClasses" square bordered flat v-model="posTagMenu" no-refocus>
      <PosTagComponent ref="posTagCompRef" @okay-button="onTagOkayButton" @close-button="onPosTagCloseButton"/>
    </MKDialoge>

    <MKDialoge :cardClasses="popupDialogClasses" v-model="vocabSuggestionsDialog" no-refocus>
      <VocabSuggestionsComponent ref="dialogVocabSuggComponent" :init-loading-sub="vocabSuggLoadingSub"
        @on-suggestion-selected="selectSuggestion" @close-button="onVocabSuggestionsCloseButton"/>
    </MKDialoge>

    <MKDialoge :cardClasses="popupDialogClasses" v-model="duplicateVocabsDialog" no-refocus>
      <DuplicateVocabsComponent @close-button="duplicateVocabsDialog = false"/>
    </MKDialoge>

    <MKDialoge v-model="inputErrorDialog" :cardClasses="popupDialogClasses">
      <div class="column q-pa-md">
        <div class="row q-pb-sm justify-start items-center">
          <q-icon name="warning" color="red" size="1.8rem" class="q-mr-sm"/>
          <p class="ui-fsize-13 q-my-none">Missing fields</p>
        </div>
        <p class="ui-fsize-1 q-mb-none">The following fields are requried:</p>
        <ul class="ui-fsize-1">
          <li>Japanese word/phrase</li>
        </ul>
        <div class="row justify-around items-center">
          <q-btn label="Close" color="red" @click="inputErrorDialog = false"/>
        </div>
      </div>
    </MKDialoge>

    <MKDialoge v-model="fileRejectedDialog" :cardClasses="popupDialogClasses">
      <div class="column q-pa-md">
        <div class="row q-pb-sm justify-start items-center">
          <q-icon name="warning" color="orange" size="1.8rem" class="q-mr-sm"/>
          <p class="ui-fsize-13 q-my-none">Could not attach all files</p>
        </div>
        <p class="ui-fsize-1 q-my-none">One or more of your selected files could not be attached for the following reasons:</p>
        <ul class="ui-fsize-1">
          <li>Only audio files can be attached.
            <q-card flat class="bg-tip column justify-center items-start text-body1 q-py-xs q-px-sm">
              <div class="row q-pb-xs justify-start items-center">
                <q-icon name="info" :color="$q.dark.isActive ? 'white' : 'primary'" size="1.3em" class="q-mr-sm"/>
                <p class="q-my-none text-weight-bold ui-fsize-12">Tip</p>
              </div>
              <p class="q-my-none ui-fsize-1">To extract audio from video files, see this <a class="text-clickable-widget-color">tutorial</a>.</p>
            </q-card>
          </li>
          <li>Audio files must have unique names.
            <q-card flat class="bg-tip column justify-center items-start text-body1 q-py-xs q-px-sm">
              <div class="row q-pb-xs justify-start items-center">
                <q-icon name="info" :color="$q.dark.isActive ? 'white' : 'primary'" size="1.3em" class="q-mr-sm"/>
                <p class="q-my-none text-weight-bold ui-fsize-12">Tip</p>
              </div>
              <p class="q-my-none ui-fsize-1">To add multiples of the same audio file, duplicate and rename the audio file on your computer then add the duplicate.</p>
            </q-card>
          </li>
          <li>Each audio file must be 10 MB or less.</li>
          <li>A maximum of 10 audio files can be attached.</li>
        </ul>
        <div class="row justify-around items-center">
          <q-btn label="Close" color="red" @click="fileRejectedDialog = false"/>
        </div>
      </div>
    </MKDialoge>
  </div>
</template>

<script setup lang="ts">
import { ref, defineAsyncComponent, inject, Ref, watch, onBeforeUnmount, nextTick, provide, computed, shallowRef, ShallowRef } from 'vue'
import { storeToRefs } from 'pinia'
import { useGlobalStore } from '@/stores/global-store'
import { VOCABULARY_SERVICE_KEY, PLATFORM_APP_MODE, UI_SETTING_OVERLAY_SCROLLBARS, KEY_VOCAB_SUGGESTIONS, KEY_VOCAB_DUPLICATES } from '@/services/keys'
import type { VocabularyService } from '@/services/vocabulary/VocabularyService'
import { gracefulLoad, copyObject, tokensToRuby, getCJKComposition, tokenizeJPWithoutReadings, rxref, RxRef, getLiebiaoTitlePath, generateId, getSuitableKanjiHead, hasSuitableKanjiHead, normalizeText } from '@/helpers/helpers'
import {
  OverlayScrollbarOptions, VocabularySuggestion, VocabularySuggestionsRequest, CJKComposition, JPTokenStream, JPToken,
  Optionable, Nullable, VocabularyStatus, NewVocabularyData, EditVocabularyData,
  DataTree, LiebiaoListed, VocabularySuggestionsResponse,
  LiebiaoQueryParams, TagQueryParams, PosTag, TagListed, AudioFileInfo, Example,
  VocabularyQueryResult, VocabularyQueryParams, Vocabulary, CJKSentence
} from '@/types'
import { TAG_SORT_COLUMN, VOCABULARY_STATUSES, VOCABULARY_SORT_COLUMN } from '@/enums'
import { VOCABULARY_MAX_VARIANTS, VOCABULARY_MAX_ENGLISHES, VOCABULARY_MAX_EXAMPLES, TOOLTIP_DELAY, VOCABULARY_MAX_AUDIO_FILE_SIZE, VOCABULARY_MAX_AUDIO_FILE_COUNT, MISSING_TEXT_TOKEN, FURIGANA_PLACEHOLDER } from '@/applicationSettings'
import { Subscription, ReplaySubject, switchMap, of, tap, debounceTime } from 'rxjs'
import { QSelect, QField, useQuasar, QMenu, QFile } from 'quasar'
import { useI18n } from 'vue-i18n'
import 'overlayscrollbars/overlayscrollbars.css'
import { OverlayScrollbarsComponent } from 'overlayscrollbars-vue'
import type LiebiaoComponentType from '@/components/vocabulary/LiebiaoComponent.vue'
import type TagComponentType from '@/components/vocabulary/TagComponent.vue'
import type PosTagComponentType from '@/components/vocabulary/PosTagComponent.vue'
import VocabSuggestionsComponent from '@/components/vocabulary/VocabSuggestionsComponent.vue'
import MKDialoge from '@/components/dialogs/MKDialog.vue'
import { map } from 'lodash'
// import { active } from 'nlp_utils/browser/kuroshiro-analyzer-kuromoji'

interface Props {
  dialogeOpenModel?: boolean
  editMode?: boolean
}
const props = withDefaults(defineProps<Props>(), {
  dialogeOpenModel: false,
  editMode: false
})

// const vocabularyService = inject<VocabularyService>(VOCABULARY_SERVICE_KEY)
/* const platformCordova = inject<boolean>(PLATFORM_CORDOVA)
const platformMobileBrowser = inject<boolean>(PLATFORM_MOBILE_BROWSER)
const platformDesktop = inject<boolean>(PLATFORM_DESKTOP) */
const appMode = inject<boolean>(PLATFORM_APP_MODE)
const scrollbarOptions = inject<OverlayScrollbarOptions>(UI_SETTING_OVERLAY_SCROLLBARS)
const vocabularyServiceAsync = inject<Promise<VocabularyService>>(VOCABULARY_SERVICE_KEY)
const editVocabData: Ref<Nullable<Vocabulary>> = inject<Ref<Nullable<Vocabulary>>>('editVocab', ref(null))
// const liebiaoComp = ref<InstanceType<typeof LiebiaoComponentType> | null>(null)

if (vocabularyServiceAsync === undefined) {
  throw new Error('VocabularyService not found')
}
/* if (platformCordova === undefined) {
  throw new Error('platformCordova injected var is missing')
}
if (platformMobileBrowser === undefined) {
  throw new Error('platformMobileBrowser injected var is missing')
} */
if (appMode === undefined) {
  throw new Error('appMode injected var is missing')
}
if (scrollbarOptions === undefined) {
  throw new Error('scrollbarOptions not found')
}

type EmitTypes = {
  (event: 'onAdvancedOptionsToggled', id: boolean): boolean,
  (event: 'onToggleForm', open: boolean): void
  (event: 'onNewVocabSubmitted', newVocabData: NewVocabularyData, close: boolean): void
  (event: 'onEditVocabSubmitted', editVocabData: EditVocabularyData): void
}
const emit = defineEmits<EmitTypes>()

const globalStore = useGlobalStore()
// const audioStore = useAudioStore()
const { userSettings } = storeToRefs(globalStore)
// const { audioState, audioFileInfo: storedAudioFileInfo } = storeToRefs(audioStore)
const $i18n = useI18n()
const $q = useQuasar()
const submitLoader = ref(false)
// const submitAndCloseloading = ref(false)
const advancedOptions = ref(userSettings.value.new_vocab_form.alwaysShowMore)
const forcePersistant = ref(false)
const addingKeepOpen = ref(false)
const vocabSuggestionsDropdown = ref(false)
const vocabSuggestionsDialog = ref(false)
const checkingVocab = ref(false)
const suggestionsMax = 4
const vocabSuggSeleted = ref(false)
// 引っ張り出す感染がみられる市民
const japaneseWordCount = ref(1)
const japaneseWords: Array<RxRef<string>> = [rxref('')]
const japaneseWordsSub: Array<Nullable<Subscription>> = []
const readings: Array<RxRef<JPTokenStream>> = [rxref<JPTokenStream>(
  { tokens: [{ base: '', furigana: '' }], readingInput: '', rubyResult: '', category: 'unknown' as CJKComposition }
)]
const readingTokensBuffer: Array<Array<JPToken>> = [[{ base: '', furigana: '' }]]
const readingEditToggles = ref([false])
const readingLoaders = ref([false])
const audioFilesRaw: Ref<Array<File>> = ref([])
const audioFiles: Ref<Array<AudioFileInfo>> = ref([])
provide('audioFiles', audioFiles)
const fileRejectedDialog = ref(false)
const rejectedFiles: Ref<Array<{ failedPropValidation: string, file: File }>> = ref([])
const audioFileLoading = ref(false)
const showDuplicatesMessage = ref(false)
const duplicateVocabulary: ShallowRef<Nullable<VocabularyQueryResult>> = shallowRef(null)
provide(KEY_VOCAB_DUPLICATES, duplicateVocabulary)
const duplicateVocabsDialog = ref(false)
const hasInputError = ref(false)
const inputErrorDialog = ref(false)

function qfileInputUpdated (/* newRawFilesList: Array<File> */) {
  audioFilesRaw.value.forEach((rawFile) => {
    let fileExists = false
    let newFile: Nullable<File> = rawFile
    for (let i = 0; i < audioFiles.value.length; i++) {
      if (audioFiles.value[i].audioFile && rawFile.name === audioFiles.value[i].audioFile?.name) {
        fileExists = true
        newFile = null
        break
      }
    }
    if (!fileExists && newFile) {
      audioFiles.value.push({
        audioFile: newFile,
        audioFileName: newFile.name,
        audioFileID: generateId(),
        volumeMultipler: 1,
        speedMultiplier: 1,
        enabled: true,
        duration: 0,
        pauseTime: 0,
        playRange: { min: 0, max: 0 },
        note: '',
        order: audioFiles.value.length
      })
    }
  })
}

function onFileAttachRejected (rejectedEntries: Array<{ failedPropValidation: string, file: File }>) {
  fileRejectedDialog.value = true
  rejectedFiles.value = rejectedEntries
}

function deleteFile (daFileIndex: number) {
  if (daFileIndex < 0 || daFileIndex >= audioFiles.value.length) throw new Error('Cannot delete audio file. Array index not valid.')
  if (daFileIndex < 0 || daFileIndex >= audioFilesRaw.value.length) throw new Error('Cannot delete audio file. Array index not valid.')
  audioFiles.value.splice(daFileIndex, 1)
  audioFilesRaw.value.splice(daFileIndex, 1)
}

function moveFilePosition (currentIndex: number, nextIndex: number) {
  if (currentIndex < 0 || nextIndex < 0) return
  const tempAudioFile = audioFiles.value[currentIndex]
  audioFiles.value.splice(currentIndex, 1, audioFiles.value[nextIndex])
  audioFiles.value.splice(nextIndex, 1, tempAudioFile)

  const tempAudioFile2 = audioFilesRaw.value[currentIndex]
  audioFilesRaw.value.splice(currentIndex, 1, audioFilesRaw.value[nextIndex])
  audioFilesRaw.value.splice(nextIndex, 1, tempAudioFile2)

  for (let i = 0; i < audioFiles.value.length; i++) {
    audioFiles.value[i].order = i
  }
}

const vocabSuggestions: ShallowRef<Array<VocabularySuggestion>> = shallowRef([])
let vocabSuggestionsBuffer: Array<VocabularySuggestion> = []
provide(KEY_VOCAB_SUGGESTIONS, vocabSuggestions)

const examples: Array<RxRef<string>> = []
const exampleReadings: Array<RxRef<JPTokenStream>> = []
const exampleReadingTokenBuffers: Array<Array<JPToken>> = []
const exampleEditToggles: Ref<Array<boolean>> = ref([])
const exampleTranslations: Ref<Array<string>> = ref([])
const examplesSubs: Array<Nullable<Subscription>> = []
const exampleInputCount = ref(0)
const exampleLoaders: Ref<Array<boolean>> = ref([])

const englishCount = ref(2)
const englishes: Array<Ref<string>> = [ref(''), ref('')]
const note = ref('')
const hint = ref('')
const noQuiz = ref(false)

const selectedLiebiaos: Ref<Array<DataTree<LiebiaoListed>>> = ref([]) // contains live references, not object copies
const selectedTags: Ref<Array<TagListed>> = ref([]) // contains live references, not object copies
const selectedPosTags: ShallowRef<Array<PosTag>> = shallowRef([])
const tagData: Ref<Array<TagListed>> = ref([])
const liebiaoTreeData: Ref<Array<DataTree<LiebiaoListed>>> = ref([])
provide('liebiaoTreeData', liebiaoTreeData)
provide('tagData', tagData)
provide('selectedLiebiaos', selectedLiebiaos)
provide('selectedTags', selectedTags)
provide('selectedPosTags', selectedPosTags)
const popupDialogClasses = computed(() => {
  return {
    'dialog-desktop-width': true,
    'full-width': appMode
  }
})
const posTagPopupDialogClasses = computed(() => {
  return {
    'dialog-desktop-width-smaller': true,
    'full-width': appMode
  }
})

const isAudioFileDragOver = ref(false)
const statusOptions = ref<Array<Optionable<string>>>([
  { label: $i18n.t('Vocabulary.statuses.unfamiliar'), value: VOCABULARY_STATUSES.UNFAMILIAR },
  { label: $i18n.t('Vocabulary.statuses.learning'), value: VOCABULARY_STATUSES.LEARNING },
  { label: $i18n.t('Vocabulary.statuses.reviewing'), value: VOCABULARY_STATUSES.REVIEWING },
  { label: $i18n.t('Vocabulary.statuses.maintaining'), value: VOCABULARY_STATUSES.MAINTAINING },
  { label: $i18n.t('Vocabulary.statuses.mastered'), value: VOCABULARY_STATUSES.MASTERED }
])
const selectedStatus = ref<Optionable<string>>(statusOptions.value[0])
const liebiaoQueryParams: LiebiaoQueryParams = {
  query_tree: {
    type: 'all',
    sort_order: userSettings.value.liebiao_display.sortOrder,
    sort_column: userSettings.value.liebiao_display.sortColumn
  }
}
// Tags
const tagQueryParams: TagQueryParams = {
  query_page: {
    sort_column: TAG_SORT_COLUMN.DATE_CREATED,
    sort_order: 'desc',
    page: 0,
    page_size: 20
  }
}

const liebiaoField = ref<InstanceType<typeof QField> | null>(null)
const liebiaoField2 = ref<InstanceType<typeof QField> | null>(null)
const tagField = ref<InstanceType<typeof QField> | null>(null)
const tagField2 = ref<InstanceType<typeof QField> | null>(null)
const posTagField = ref<InstanceType<typeof QField> | null>(null)
const audioFileInput = ref<InstanceType<typeof QFile> | null>(null)
const listMenu = ref(false)
const tagMenu = ref(false)
const posTagMenu = ref(false)

const liebiaoCompRef = ref<InstanceType<typeof LiebiaoComponentType> | null>(null)
const tagCompRef = ref<InstanceType<typeof TagComponentType> | null>(null)
const posTagCompRef = ref<InstanceType<typeof PosTagComponentType> | null>(null)
const liebiaoDialogPersistent = computed(() => {
  if (liebiaoCompRef.value) {
    return liebiaoCompRef.value?.keepPersistent
  } else return false
})
const tagDialogPersistent = computed(() => {
  if (tagCompRef.value) {
    return tagCompRef.value?.keepPersistent
  } else return false
})

const inputFieldClasses = computed(() => {
  return {
    'q-px-lg': $q.screen.gt.xs && !appMode,
    'q-px-md': $q.screen.xs || appMode
  }
})
const dropdownVocabSuggComponent = ref<InstanceType<typeof VocabSuggestionsComponent> | null>(null)
const dialogVocabSuggComponent = ref<InstanceType<typeof VocabSuggestionsComponent> | null>(null)
const dropdownVocabSuggMenu = ref<InstanceType<typeof QMenu> | null>(null)
const vocabSuggLoadingSub = new ReplaySubject<boolean>(1)
vocabSuggLoadingSub.next(false)

watch(vocabSuggestionsDropdown, () => {
  if (!vocabSuggestionsDropdown.value) checkDuplicateVocabularyMessage()
})

function clearSelectedLiebiaos () {
  selectedLiebiaos.value = []
  userSettings.value.new_vocab_form.lock_liebiaos = false
  saveTagLiebiaoLockState()
}

function clearSelectedTags () {
  userSettings.value.new_vocab_form.lock_tags = false
  selectedTags.value = []
  saveTagLiebiaoLockState()
}

function clearSelectedPosTags () {
  selectedPosTags.value = []
}

function toggleLiebiaoLock () {
  userSettings.value.new_vocab_form.lock_liebiaos = !userSettings.value.new_vocab_form.lock_liebiaos
  saveTagLiebiaoLockState()
}

function toggleTagLock () {
  userSettings.value.new_vocab_form.lock_tags = !userSettings.value.new_vocab_form.lock_tags
  saveTagLiebiaoLockState()
}

function saveTagLiebiaoLockState () {
  const selectedLiebiaoIds: Array<number> = []
  if (userSettings.value.new_vocab_form.lock_liebiaos) {
    selectedLiebiaos.value.forEach((dtLiebiaoListed) => {
      selectedLiebiaoIds.push(dtLiebiaoListed.local_id)
    })
  }
  let selectedTagIds: Array<number> = []
  if (userSettings.value.new_vocab_form.lock_tags) {
    selectedTagIds = map(selectedTags.value, 'local_id')
  }
  globalStore.saveVocabLockedItemsCache({
    locked_tag_ids: selectedTagIds,
    locked_liebiao_ids: selectedLiebiaoIds
  })
}

function openVocabSuggestionsDialog () {
  vocabSuggestionsDropdown.value = false
  vocabSuggestions.value = vocabSuggestionsBuffer
  vocabSuggestionsDialog.value = true
}

function addVariant (): number {
  japaneseWords.push(rxref(''))
  readings.push(rxref<JPTokenStream>({ tokens: [{ base: '' }], readingInput: '', rubyResult: '', category: 'unknown' as CJKComposition }))
  readingTokensBuffer.push([{ base: '' }])
  readingEditToggles.value.push(false)
  readingLoaders.value.push(false)
  activateJpInput(japaneseWordCount.value)
  japaneseWordCount.value++
  return japaneseWords.length - 1
}

function addExample (): number {
  examples.push(rxref(''))
  exampleTranslations.value.push('')
  exampleReadings.push(rxref<JPTokenStream>({ tokens: [{ base: '' }], readingInput: '', rubyResult: '', category: 'unknown' as CJKComposition }))
  exampleReadingTokenBuffers.push([{ base: '' }])
  exampleEditToggles.value.push(false)
  exampleLoaders.value.push(false)
  activateExampleInput(exampleInputCount.value)
  exampleInputCount.value++
  return examples.length - 1
}

function preLoadMoreVocabularyDialg () {
  if (!vocabularyServiceAsync) throw new Error('vocabularyService is null')
  const vocabSuggestionsRequest: VocabularySuggestionsRequest = {
    query_params: { page_size: 20, page: 0, search_mode: 'starts_with' },
    jpText: japaneseWords[0].value,
    furiganaType: 'hiragana'
  }
  vocabSuggLoadingSub.next(false)
  vocabularyServiceAsync.then((vocabularyService) => {
    vocabularyService.getVocabularySuggestions(vocabSuggestionsRequest).then((suggestionsResponse) => {
      vocabSuggLoadingSub.next(true)
      vocabSuggestionsBuffer = suggestionsResponse.suggestions
    }).catch((err: Error) => {
      console.error(err)
    })
  })
}

function onReadingFormResize () {
  dropdownVocabSuggMenu.value?.updatePosition()
}

function checkDuplicateVocabularyMessage () {
  if (!vocabSuggestionsDropdown.value && duplicateVocabulary.value && duplicateVocabulary.value.query_result.taken > 0) showDuplicatesMessage.value = true
  else showDuplicatesMessage.value = false
}

function getDuplicateVocabulary (): Promise<VocabularyQueryResult> {
  return new Promise<VocabularyQueryResult>((resolve, reject) => {
    if (!vocabularyServiceAsync) throw new Error('vocabularyService is null')
    vocabularyServiceAsync.then((vocabularyService) => {
      const vocabularyQueryParams: VocabularyQueryParams = {
        page: 0,
        page_size: 60,
        sort_order: 'desc',
        sort_column: VOCABULARY_SORT_COLUMN.DATE_CREATED,
        query_count: 'none'
      }
      const cjkComp = getCJKComposition(japaneseWords[0].value)
      if (cjkComp === 'kana') {
        vocabularyQueryParams.search_text_kana = japaneseWords[0].value
      } else {
        vocabularyQueryParams.search_text_kanji = japaneseWords[0].value
      }
      vocabularyService.getVocabulary(vocabularyQueryParams).then((result) => {
        resolve(result)
      }).catch(err => reject(err))
    })
  })
}

let vocabSuggSubInner: Nullable<Subscription> = null
japaneseWords[0].pipe(
  debounceTime(400),
  tap(() => {
    if (japaneseWords[0].value.length > 0) hasInputError.value = false
    japaneseChanged(0)
  }),
  switchMap((jpString: string) => {
    duplicateVocabulary.value = null
    showDuplicatesMessage.value = false
    if (!jpString) return of(false)
    if (!userSettings.value.new_vocab_form.vocab_suggestions) return of(false)
    if (!vocabularyServiceAsync) throw new Error('vocabularyService is null')
    if (jpString.length > 0) {
      const vocabSuggestionsRequestData: VocabularySuggestionsRequest = {
        query_params: { page_size: suggestionsMax + 1, page: 0, search_mode: 'starts_with' },
        jpText: japaneseWords[0].value,
        furiganaType: 'hiragana'
      }
      vocabSuggSubInner?.unsubscribe()
      vocabularyServiceAsync.then((vocabularyService) => {
        vocabSuggSubInner = gracefulLoad(vocabularyService.getVocabularySuggestions(vocabSuggestionsRequestData)).subscribe({
          next: ({ emitted, loader }) => {
            checkingVocab.value = loader
            if (emitted !== null) {
              vocabSuggestionsDropdown.value = false
              const suggestionsResponse: VocabularySuggestionsResponse = (emitted as VocabularySuggestionsResponse)
              if (suggestionsResponse) {
                vocabSuggestions.value = suggestionsResponse.suggestions
                if (vocabSuggestions.value.length > 0) vocabSuggestionsDropdown.value = true
              }
              getDuplicateVocabulary().then((duplicateVocab: VocabularyQueryResult) => {
                duplicateVocabulary.value = duplicateVocab
                preLoadMoreVocabularyDialg()
              })
            }
          },
          error: (err) => {
            console.error(err)
            checkingVocab.value = false
            vocabSuggestions.value = []
            vocabSuggestionsDropdown.value = false
            vocabSuggSubInner?.unsubscribe()
          },
          complete: () => {
            checkingVocab.value = false
            vocabSuggSubInner?.unsubscribe()
          }
        })
      })
    }
    return of(false)
  })
).subscribe(() => { return true })
japaneseWordsSub.push(vocabSuggSubInner)

function activateJpInput (refIndex: number) {
  const anotherSub = japaneseWords[refIndex].pipe(
    debounceTime(400)
  ).subscribe({
    next: () => {
      japaneseChanged(refIndex)
    },
    error: (err) => {
      console.log(err)
    }
  })
  japaneseWordsSub.push(anotherSub)
}

function activateExampleInput (refIndex: number) {
  const anotherSub = examples[refIndex].pipe(
    debounceTime(400)
  ).subscribe({
    next: () => {
      exampleChanged(refIndex)
    },
    error: (err) => {
      console.log(err)
    }
  })
  examplesSubs.push(anotherSub)
}

function selectSuggestion (suggestion: VocabularySuggestion) {
  let suggestionHead = ''
  if (hasSuitableKanjiHead(suggestion)) {
    const regularKanjiHead = getSuitableKanjiHead(suggestion)
    if (regularKanjiHead) {
      regularKanjiHead.forEach((token: JPToken) => { // get the first reading
        suggestionHead = suggestionHead.concat(token.base)
      })
    } else {
      suggestionHead = suggestion.head
    }
  } else {
    suggestionHead = suggestion.head
  }
  japaneseWords[0].silentUpdate(suggestionHead)

  for (let i = 0; i < englishes.length; i++) {
    if (suggestion.glosses[i] !== undefined) {
      englishes[i].value = suggestion.glosses[i].binraw
    } else {
      englishes[i].value = ''
    }
  }

  readings[0].value.category = getCJKComposition(suggestionHead)
  if (readings[0].value.category === 'kana' || readings[0].value.category === 'notCJK') {
    readings[0].value.readingInput = suggestionHead
    readings[0].value.tokens = [{ base: readings[0].value.readingInput }]
  } else if (readings[0].value.category === 'kanji') {
    if (suggestion.furiganas) {
      let readingVal = ''
      suggestion.furiganas[0].furigana.forEach((token: JPToken) => { // get the first reading
        readingVal = readingVal.concat(token.furigana ?? token.base)
      })
      readings[0].value.readingInput = readingVal
      readings[0].value.rubyResult = tokensToRuby(suggestion.furiganas[0].furigana)
      readings[0].value.tokens = suggestion.furiganas[0].furigana
    }
  } else if (readings[0].value.category === 'mixed') {
    if (userSettings.value.new_vocab_form.readingMode === 'simple') {
      if (suggestion.furiganas) {
        let readingVal = ''
        suggestion.furiganas[0].furigana.forEach((token: JPToken) => { // get the first reading
          readingVal = readingVal.concat(token.furigana ?? token.base)
        })
        readings[0].value.readingInput = readingVal
      }
    }
    if (suggestion.furiganas && suggestion.furiganas.length > 0) {
      readings[0].value.rubyResult = tokensToRuby(suggestion.furiganas[0].furigana)
      readings[0].value.tokens = suggestion.furiganas[0].furigana
    }
  }
  vocabSuggSeleted.value = true
  vocabSuggestionsDropdown.value = false
  vocabSuggestionsDialog.value = false
  checkDuplicateVocabularyMessage()
}

function japaneseChanged (index: number) {
  vocabSuggSeleted.value = false
  if (japaneseWords[index].value.length > 0) {
    forcePersistant.value = true
    const cjkComp = getCJKComposition(japaneseWords[index].value)
    readings[index].value.category = cjkComp
    if (cjkComp === 'kana' || cjkComp === 'notCJK') {
      readings[index].value.tokens = []
      readings[index].value.rubyResult = ''
    } else if (cjkComp === 'kanji') {
      readings[index].value.tokens = []
      readings[index].value.rubyResult = ''
    } else if (cjkComp === 'mixed') {
      readings[index].value.tokens = tokenizeJPWithoutReadings(japaneseWords[index].value)
      readings[index].value.rubyResult = tokensToRuby(readings[index].value.tokens)
    }
  } else {
    clearJpInput(index)
  }
}

function japaneseWordFocused (index: number) {
  if (index === 1 && !vocabSuggSeleted.value && vocabSuggestions.value.length > 0) {
    vocabSuggestionsDropdown.value = true
  }
}

function exampleChanged (index: number) {
  if (examples[index].value.length > 0) {
    const cjkComp = getCJKComposition(examples[index].value)
    exampleReadings[index].value.category = cjkComp
    if (cjkComp === 'kana' || cjkComp === 'notCJK') {
      exampleReadings[index].value.tokens = []
      exampleReadings[index].value.rubyResult = ''
    } else if (cjkComp === 'kanji') {
      exampleReadings[index].value.tokens = []
      exampleReadings[index].value.rubyResult = ''
    } else if (cjkComp === 'mixed') {
      exampleReadings[index].value.tokens = tokenizeJPWithoutReadings(examples[index].value)
      exampleReadings[index].value.rubyResult = tokensToRuby(exampleReadings[index].value.tokens)
    }
  } else {
    exampleReadings[index].value = { tokens: [], readingInput: '', rubyResult: '', category: 'unknown' }
  }
}

function clearJpInput (refIndex: number) {
  readings[refIndex].value = { tokens: [{ base: '' }], readingInput: '', rubyResult: '', category: 'unknown' as CJKComposition }
  japaneseWords[refIndex].value = ''
  if (refIndex === 0) {
    forcePersistant.value = true
    vocabSuggSeleted.value = false
    vocabSuggestionsDropdown.value = false
    vocabSuggestions.value = []
    duplicateVocabulary.value = null
    checkingVocab.value = false
  }
  checkDuplicateVocabularyMessage()
}

function preloadJapaneseWord (jpData: CJKSentence, inputIndex: number) {
  if (japaneseWords[inputIndex] === undefined) {
    inputIndex = addVariant()
  }
  let baseJapanese = ''
  let baseReading = ''
  jpData.token_stream.forEach(jpToken => {
    baseJapanese = baseJapanese.concat(normalizeText(jpToken.base))
    if (jpToken.furigana) baseReading = baseReading.concat(normalizeText(jpToken.furigana))
  })
  japaneseWords[inputIndex].silentUpdate(baseJapanese)
  const cjkComp = getCJKComposition(japaneseWords[inputIndex].value)
  readings[inputIndex].value.category = cjkComp
  if (cjkComp === 'kana' || cjkComp === 'notCJK' || cjkComp === 'kanji') {
    readings[inputIndex].value.readingInput = baseReading
    readings[inputIndex].value.tokens = []
    readings[inputIndex].value.rubyResult = ''
  } else if (cjkComp === 'mixed') {
    readings[inputIndex].value.tokens = jpData.token_stream
    readings[inputIndex].value.rubyResult = tokensToRuby(readings[inputIndex].value.tokens)
  }
}

function preloadExample (exampleData: Example, inputIndex: number) {
  if (examples[inputIndex] === undefined) {
    inputIndex = addExample()
  }
  let baseExample = ''
  let baseReading = ''
  exampleData.token_stream.forEach(jpToken => {
    baseExample = baseExample.concat(normalizeText(jpToken.base))
    if (jpToken.furigana) baseReading = baseReading.concat(normalizeText(jpToken.furigana))
  })
  examples[inputIndex].silentUpdate(baseExample)
  exampleTranslations.value[inputIndex] = exampleData.translation
  const cjkComp = getCJKComposition(examples[inputIndex].value)
  exampleReadings[inputIndex].value.category = cjkComp
  if (cjkComp === 'kana' || cjkComp === 'notCJK' || cjkComp === 'kanji') {
    exampleReadings[inputIndex].value.readingInput = baseReading
    exampleReadings[inputIndex].value.tokens = []
    exampleReadings[inputIndex].value.rubyResult = ''
  } else if (cjkComp === 'mixed') {
    exampleReadings[inputIndex].value.tokens = exampleData.token_stream
    exampleReadings[inputIndex].value.rubyResult = tokensToRuby(exampleReadings[inputIndex].value.tokens)
  }
}

function preloadEnglish (englishStr: string, inputIndex: number) {
  if (englishes[inputIndex] === undefined) {
    inputIndex = addEnglish()
  }
  englishes[inputIndex].value = englishStr
}

function init () {
  if (props.editMode) {
    advancedOptions.value = true
    if (editVocabData.value === null) throw new Error('NewVocabularyComponent: props.editMode is true but editVocabData is null')
    if (editVocabData.value.postags) {
      editVocabData.value.postags.forEach(posTag => {
        selectedPosTags.value.push(posTag)
      })
    }
  }
  nextTick(() => {
    fetchFormData()
    if (advancedOptions.value) {
      initAdvancedOptions().then(() => {
        if (props.editMode) {
          if (!vocabularyServiceAsync) throw new Error('vocabularyService is null')
          if (editVocabData.value === null) throw new Error('NewVocabularyComponent: props.editMode is true but editVocabData is null')
          preloadJapaneseWord(editVocabData.value.head, 0)
          if (editVocabData.value.variants) {
            for (let i = 0; i < editVocabData.value.variants.length; i++) {
              preloadJapaneseWord(editVocabData.value.variants[i], i + 1)
            }
          }
          if (editVocabData.value.examples) {
            for (let i = 0; i < editVocabData.value.examples.length; i++) {
              preloadExample(editVocabData.value.examples[i], i)
            }
          }
          if (editVocabData.value.translations) {
            for (let i = 0; i < editVocabData.value.translations.length; i++) {
              preloadEnglish(editVocabData.value.translations[i], i)
            }
          }
          if (editVocabData.value.audio_file_local_ids !== undefined) {
            vocabularyServiceAsync.then((vocabularyService) => {
              if (editVocabData.value === null) throw new Error('NewVocabularyComponent: props.editMode is true but editVocabData is null')
              vocabularyService.getAudiosFromVocabulary(editVocabData.value.local_id, true).then((fileInfos) => {
                let fileIndex = -1
                fileInfos.forEach(fileInfo => {
                  const audioFileInfo: AudioFileInfo = {
                    audioFileName: fileInfo.audioFileName,
                    audioFileID: fileInfo.audioFileID,
                    volumeMultipler: fileInfo.volumeMultipler,
                    speedMultiplier: fileInfo.speedMultiplier,
                    enabled: fileInfo.enabled,
                    duration: fileInfo.duration,
                    pauseTime: fileInfo.pauseTime,
                    playRange: { min: fileInfo.playRange.min, max: fileInfo.playRange.max },
                    note: fileInfo.note,
                    order: ++fileIndex
                  }
                  if (fileInfo.audioFile) {
                    audioFileInfo.audioFile = fileInfo.audioFile
                    audioFilesRaw.value.push(fileInfo.audioFile)
                  } else {
                    throw new Error('init():: audio file blob is empty')
                  }
                  audioFiles.value.push(audioFileInfo)
                })
              })
            })
          }
          if (editVocabData.value.note) {
            note.value = editVocabData.value.note
          }
          if (editVocabData.value.hint) {
            hint.value = editVocabData.value.hint
          }
          if (editVocabData.value.no_quiz) {
            noQuiz.value = editVocabData.value.no_quiz
          }
        }
      })
    } else {
      if (liebiaoField.value) {
        (liebiaoField.value.$el).addEventListener('click', labelFieldClicked)
      } else {
        console.error('Liebiao selection field element not found')
      }
      if (tagField.value) {
        (tagField.value.$el).addEventListener('click', tagFieldClicked)
      } else {
        console.error('Tag selection field element not found')
      }
    }
  })
}
init()

function openJapaneseReadingEdit (readingIndex: number) {
  if (readingEditToggles.value[readingIndex] === undefined) throw new Error('readingEditToggles index not defined')
  if (readingTokensBuffer[readingIndex] === undefined) throw new Error('readingTokensBuffer index not defined')
  if (readings[readingIndex] === undefined) throw new Error('readings index not defined')

  readingTokensBuffer[readingIndex] = copyObject(readings[readingIndex].value.tokens)
  readingEditToggles.value[readingIndex] = true
}

function saveReadingEdit (readingIndex: number) {
  if (readingEditToggles.value[readingIndex] === undefined) throw new Error('readingEditToggles index not defined')
  if (readingTokensBuffer[readingIndex] === undefined) throw new Error('readingTokensBuffer index not defined')

  readingEditToggles.value[readingIndex] = false
  readings[readingIndex].value.rubyResult = tokensToRuby(readings[readingIndex].value)
}

function cancelReadingEdit (readingIndex: number) {
  if (readingEditToggles.value[readingIndex] === undefined) throw new Error('readingEditToggles index not defined')
  if (readingTokensBuffer[readingIndex] === undefined) throw new Error('readingTokensBuffer index not defined')
  if (readings[readingIndex] === undefined) throw new Error('readings index not defined')

  readings[readingIndex].value.tokens = copyObject(readingTokensBuffer[readingIndex])
  readings[readingIndex].value.rubyResult = tokensToRuby(readings[readingIndex].value)
  readingEditToggles.value[readingIndex] = false
}

function openExampleEdit (readingIndex: number) {
  if (exampleEditToggles.value[readingIndex] === undefined) throw new Error('exampleEditToggles index not defined')
  if (exampleReadingTokenBuffers[readingIndex] === undefined) throw new Error('exampleReadingTokenBuffers index not defined')
  if (exampleReadings[readingIndex] === undefined) throw new Error('exampleReadings index not defined')

  exampleReadingTokenBuffers[readingIndex] = copyObject(exampleReadings[readingIndex].value.tokens)
  exampleEditToggles.value[readingIndex] = true
}

function saveExampleEdit (readingIndex: number) {
  if (exampleEditToggles.value[readingIndex] === undefined) throw new Error('exampleEditToggles index not defined')
  if (exampleReadingTokenBuffers[readingIndex] === undefined) throw new Error('exampleReadingTokenBuffers index not defined')

  exampleEditToggles.value[readingIndex] = false
  exampleReadings[readingIndex].value.rubyResult = tokensToRuby(exampleReadings[readingIndex].value)
}

function cancelExampleEdit (readingIndex: number) {
  if (exampleEditToggles.value[readingIndex] === undefined) throw new Error('exampleEditToggles index not defined')
  if (exampleReadingTokenBuffers[readingIndex] === undefined) throw new Error('exampleReadingTokenBuffers index not defined')
  if (exampleReadings[readingIndex] === undefined) throw new Error('exampleReadings index not defined')

  exampleReadings[readingIndex].value.tokens = copyObject(exampleReadingTokenBuffers[readingIndex])
  exampleReadings[readingIndex].value.rubyResult = tokensToRuby(exampleReadings[readingIndex].value)
  exampleEditToggles.value[readingIndex] = false
}

function addEnglish (): number {
  englishCount.value++
  englishes.push(ref(''))
  return englishes.length - 1
}

function toggleNewVocabForm (open: boolean) {
  emit('onToggleForm', open)
}

function audioFileDropped (ev: DragEvent) {
  ev.preventDefault()
  ev.stopPropagation()
  isAudioFileDragOver.value = false
  if (ev.dataTransfer) {
    const droppedFiles: FileList = ev.dataTransfer.files
    const rejectedFiles: Array<{ failedPropValidation: string, file: File }> = []

    for (const droppedFile of droppedFiles) {
      let fileAlreadyExists = false
      for (let i = 0; i < audioFiles.value.length; i++) {
        if (audioFiles.value[i].audioFile && droppedFile.name === audioFiles.value[i].audioFile?.name) {
          fileAlreadyExists = true
          break
        }
      }

      if (fileAlreadyExists) {
        rejectedFiles.push({ failedPropValidation: 'unique-file', file: droppedFile })
      } else if (audioFilesRaw.value.length >= VOCABULARY_MAX_AUDIO_FILE_COUNT) {
        rejectedFiles.push({ failedPropValidation: 'max-size', file: droppedFile })
      } else if (droppedFile.size >= VOCABULARY_MAX_AUDIO_FILE_SIZE) {
        rejectedFiles.push({ failedPropValidation: 'max-audio-files', file: droppedFile })
      } else if (!droppedFile.type.startsWith('audio/')) {
        rejectedFiles.push({ failedPropValidation: 'file-type', file: droppedFile })
      } else {
        audioFiles.value.push({
          audioFile: droppedFile,
          audioFileName: droppedFile.name,
          audioFileID: generateId(),
          volumeMultipler: 1,
          speedMultiplier: 1,
          enabled: true,
          duration: 0,
          pauseTime: 0,
          playRange: { min: 0, max: 0 },
          note: '',
          order: audioFiles.value.length
        })
        audioFilesRaw.value.push(droppedFile)
      }

      if (rejectedFiles.length) {
        onFileAttachRejected(rejectedFiles)
      }
    }
  }
}

function audioFileDragEnter (ev: Event) {
  ev.preventDefault()
  ev.stopPropagation()
  isAudioFileDragOver.value = true
}

function audioFileDragLeave (ev: Event) {
  ev.preventDefault()
  ev.stopPropagation()
  if (ev.target) {
    const targetElm = ev.target as Element
    if (targetElm) {
      if (targetElm.id === 'openBrowserClickZone') {
        isAudioFileDragOver.value = false
      }
    }
  }
}

function openFileBrowser () {
  if (audioFileInput.value) audioFileInput.value.pickFiles()
}

let fileDropZone: HTMLElement | null = null
let openBrowserClickZone: HTMLElement | null = null

function toggleAdvancedOptions () {
  advancedOptions.value = !advancedOptions.value
  if (advancedOptions.value) {
    initAdvancedOptions()
  }
  emit('onAdvancedOptionsToggled', advancedOptions.value)
}

function initAdvancedOptions (): Promise<boolean> {
  return new Promise<boolean>((resolve) => {
    nextTick(() => {
      if (advancedOptions.value) {
        if (liebiaoField2.value) {
          (liebiaoField2.value.$el).addEventListener('click', labelFieldClicked)
        } else {
          throw new Error('Liebiao selection field element not found')
        }

        if (tagField2.value) {
          (tagField2.value.$el).addEventListener('click', tagFieldClicked)
        } else {
          throw new Error('Tag selection field element not found')
        }

        if (posTagField.value) {
          (posTagField.value.$el).addEventListener('click', posTagFieldClicked)
        } else {
          console.error('posTagField selection field element not found')
        }

        openBrowserClickZone = document.getElementById('openBrowserClickZone')
        if (openBrowserClickZone) {
          openBrowserClickZone.addEventListener('click', openFileBrowser)
        } else {
          console.error('Audio file qfield element not found')
        }

        fileDropZone = document.getElementById('fileDropZone')
        if (fileDropZone) {
          // necessary according to MDN docs (for security reasons)
          fileDropZone.addEventListener('dragover', (ev) => {
            ev.preventDefault()
          })
          fileDropZone.addEventListener('dragenter', audioFileDragEnter)
          fileDropZone.addEventListener('dragleave', audioFileDragLeave)
          fileDropZone.addEventListener('drop', audioFileDropped)
        } else {
          console.error('fileDropZone element not found')
        }

        if (japaneseWords.length <= 1) {
        // addVariant()
        }
        if (props.editMode) {
          if (editVocabData.value === null) throw new Error('NewVocabularyComponent: props.editMode is true but editVocabData is null')
          if (editVocabData.value.examples === undefined || (editVocabData.value.examples && editVocabData.value.examples.length <= 0)) {
            addExample()
          }
        } else {
          if (exampleInputCount.value < 1) addExample()
        }
      }
      resolve(true)
    })
  })
}

function labelFieldClicked () {
  listMenu.value = true
}

function tagFieldClicked () {
  tagMenu.value = true
}

function posTagFieldClicked () {
  posTagMenu.value = true
}

function getFinalTokenStream (jIndex: number): Array<JPToken> {
  let headData: Array<JPToken> = []
  if (userSettings.value.new_vocab_form.readingMode === 'simple' || readings[jIndex].value.category !== 'mixed') {
    if (japaneseWords[jIndex].value.length > 0) {
      headData = [{ base: japaneseWords[jIndex].value }]
      if (readings[jIndex].value.readingInput.length > 0) {
        headData[0].furigana = readings[jIndex].value.readingInput
      } else {
        headData[0].furigana = FURIGANA_PLACEHOLDER
      }
    } else {
      if (readings[jIndex].value.readingInput.length > 0) {
        headData = [{ base: FURIGANA_PLACEHOLDER, furigana: readings[jIndex].value.readingInput }]
      }
    }
  } else {
    headData = readings[jIndex].value.tokens
  }
  return headData
}

function submitEditVocab () {
  if (!editVocabData.value) throw new Error('submitEditVocab() called but editVocabData is empty')
  const vocabData: EditVocabularyData = {
    global_id: editVocabData.value.global_id,
    local_id: editVocabData.value.local_id,
    created_at: Date.parse(editVocabData.value.created_at),
    head: {
      token_stream: getFinalTokenStream(0)
    },
    status: selectedStatus.value.value as VocabularyStatus,
    no_quiz: noQuiz.value
  }

  if (readings.length >= 1) {
    vocabData.variants = []
    for (let i = 1; i < readings.length; i++) {
      if (readings[i].value.readingInput.length <= 0 && japaneseWords[i].value.length <= 0) continue
      vocabData.variants.push({
        token_stream: getFinalTokenStream(i)
      })
    }
  }

  if (englishes.length > 0) {
    vocabData.translations = []
    englishes.forEach((english: Ref<string>) => {
      if (english.value.length > 0) {
        vocabData.translations?.push(english.value)
      }
    })
  }

  if (selectedTags.value.length > 0) {
    vocabData.tags = []
    selectedTags.value.forEach((tag) => {
      vocabData.tags?.push(tag.local_id)
    })
  }

  if (selectedLiebiaos.value.length > 0) {
    vocabData.liebiaos = []
    selectedLiebiaos.value.forEach((liebiao) => {
      vocabData.liebiaos?.push(liebiao.local_id)
    })
  }

  if (selectedPosTags.value.length > 0) {
    vocabData.postags = []
    selectedPosTags.value.forEach((postag) => {
      vocabData.postags?.push(postag.id)
    })
  }

  if (examples.length > 0) {
    const examplesData: Array<Example> = []
    for (let i = 0; i < examples.length; i++) {
      if (examples[i].value.length <= 0 && exampleReadings[i].value.tokens.length <= 0 && exampleTranslations.value[i].length <= 0) continue
      if (examples[i].value.length <= 0) {
        examples[i].value = MISSING_TEXT_TOKEN
      }
      const cjkComp = getCJKComposition(examples[i].value)
      if (cjkComp !== 'mixed') {
        exampleReadings[i].value.tokens = [{
          base: examples[i].value,
          furigana: exampleReadings[i].value.readingInput
        }]
      }
      examplesData.push({
        token_stream: exampleReadings[i].value.tokens,
        translation: exampleTranslations.value[i]
      })
    }
    if (examplesData.length > 0) vocabData.examples = examplesData
  }

  if (note.value) {
    vocabData.note = note.value
  }

  if (hint.value) {
    vocabData.hint = hint.value
  }

  if (noQuiz.value) {
    vocabData.no_quiz = true
  }

  if (audioFiles.value.length > 0) {
    vocabData.audio_files = audioFiles.value
  }

  emit('onEditVocabSubmitted', vocabData)
}

function submitNewVocab () {
  const vocabData: NewVocabularyData = {
    head: {
      token_stream: getFinalTokenStream(0)
    },
    status: selectedStatus.value.value as VocabularyStatus,
    no_quiz: noQuiz.value
  }

  if (readings.length >= 1) {
    vocabData.variants = []
    for (let i = 1; i < readings.length; i++) {
      if (readings[i].value.readingInput.length <= 0 && japaneseWords[i].value.length <= 0) continue
      vocabData.variants.push({
        token_stream: getFinalTokenStream(i)
      })
    }
  }

  if (englishes.length > 0) {
    vocabData.translations = []
    englishes.forEach((english: Ref<string>) => {
      if (english.value.length > 0) {
        vocabData.translations?.push(english.value)
      }
    })
  }

  if (selectedTags.value.length > 0) {
    vocabData.tags = []
    selectedTags.value.forEach((tag) => {
      vocabData.tags?.push(tag.local_id)
    })
  }

  if (selectedLiebiaos.value.length > 0) {
    vocabData.liebiaos = []
    selectedLiebiaos.value.forEach((liebiao) => {
      vocabData.liebiaos?.push(liebiao.local_id)
    })
  }

  if (selectedPosTags.value.length > 0) {
    vocabData.postags = []
    selectedPosTags.value.forEach((postag) => {
      vocabData.postags?.push(postag.id)
    })
  }

  if (examples.length > 0) {
    const examplesData: Array<Example> = []
    for (let i = 0; i < examples.length; i++) {
      if (examples[i].value.length <= 0 && exampleReadings[i].value.tokens.length <= 0 && exampleTranslations.value[i].length <= 0) continue
      if (examples[i].value.length <= 0) {
        examples[i].value = MISSING_TEXT_TOKEN
      }
      const cjkComp = getCJKComposition(examples[i].value)
      if (cjkComp !== 'mixed') {
        exampleReadings[i].value.tokens = [{
          base: examples[i].value,
          furigana: exampleReadings[i].value.readingInput
        }]
      }
      examplesData.push({
        token_stream: exampleReadings[i].value.tokens,
        translation: exampleTranslations.value[i]
      })
    }
    if (examplesData.length > 0) vocabData.examples = examplesData
  }

  if (note.value) {
    vocabData.note = note.value
  }

  if (hint.value) {
    vocabData.hint = hint.value
  }

  if (noQuiz.value) {
    vocabData.no_quiz = true
  }

  if (audioFiles.value.length > 0) {
    vocabData.audio_files = audioFiles.value
  }

  emit('onNewVocabSubmitted', vocabData, addingKeepOpen.value)
}

function onSubmit () {
  if (japaneseWords[0].value.length <= 0) {
    if (advancedOptions.value) {
      inputErrorDialog.value = true
    }
    hasInputError.value = true
    return
  }

  if (props.editMode) {
    submitEditVocab()
  } else {
    submitNewVocab()
  }
}

function onReset () {
  console.log('reset')
}

function onLiebiaoOkayButton () {
  listMenu.value = false
  saveTagLiebiaoLockState()
}

function onTagOkayButton () {
  tagMenu.value = false
  saveTagLiebiaoLockState()
}

function onLiebiaoCloseButton () {
  listMenu.value = false
}

function onTagCloseButton () {
  tagMenu.value = false
}

function onPosTagCloseButton () {
  posTagMenu.value = false
}

function onVocabSuggestionsCloseButton () {
  vocabSuggestionsDialog.value = false
}

const liebiaoLoadingSub = new ReplaySubject<boolean>(1)
liebiaoLoadingSub.next(false)
const tagLoadingSub = new ReplaySubject<boolean>(1)
tagLoadingSub.next(false)

function fetchFormData () {
  if (!vocabularyServiceAsync) throw new Error('vocabularyServiceAsync is null')

  // liebiaos
  vocabularyServiceAsync.then((vocabularyService) => vocabularyService.getLiebiaos(liebiaoQueryParams).then((liebiaoQueryResult) => {
    if (!liebiaoQueryResult.liebiao_tree) {
      throw new Error('NewVocabularyComponent::fetchFormData() - getLiebiaos() did not return any tree data')
    }
    liebiaoTreeData.value = liebiaoQueryResult.liebiao_tree
    if (liebiaoCompRef.value) {
      liebiaoCompRef.value.listCount = liebiaoQueryResult.query_result.taken
    }

    if (props.editMode) {
      if (editVocabData.value === null) throw new Error('NewVocabularyComponent: props.editMode is true but editVocabData is null')
      if (editVocabData.value.liebiaos) {
        editVocabData.value.liebiaos.forEach(preSelectedLiabiao => {
          selectedLiebiaos.value.push(getLiebiaoRefFromTree(preSelectedLiabiao.local_id))
        })
      }
    } else {
      const lockedVocabMeta = globalStore.getVocabLockedItemsCache()
      if (lockedVocabMeta.locked_liebiao_ids.length > 0) {
        lockedVocabMeta.locked_liebiao_ids.forEach(preSelectedLiabiaoId => {
          selectedLiebiaos.value.push(getLiebiaoRefFromTree(preSelectedLiabiaoId))
        })
      }
    }

    liebiaoLoadingSub.next(true)
  }).catch((err: Error) => {
    console.log(err)
  }))

  // tags
  vocabularyServiceAsync.then((vocabularyService) => vocabularyService.getTags(tagQueryParams).then((tagQueryResult) => {
    if (!tagQueryResult.tag_data) {
      throw new Error('NewVocabularyComponent::fetchFormData() - getTags() did not return any tag data')
    }
    tagData.value = tagQueryResult.tag_data
    if (tagCompRef.value) {
      tagCompRef.value.tagCount = tagQueryResult.tag_data.length
    }
    if (props.editMode) {
      if (editVocabData.value === null) throw new Error('NewVocabularyComponent: props.editMode is true but editVocabData is null')
      if (editVocabData.value.tags) {
        editVocabData.value.tags.forEach(preSelectedTag => {
          for (let i = 0; i < tagData.value.length; i++) {
            if (tagData.value[i].local_id === preSelectedTag.local_id) {
              tagData.value[i].selected = true
              selectedTags.value.push(tagData.value[i])
            }
          }
        })
      }
    } else {
      const lockedVocabMeta = globalStore.getVocabLockedItemsCache()
      if (lockedVocabMeta.locked_tag_ids.length > 0) {
        lockedVocabMeta.locked_tag_ids.forEach(preSelectedTagId => {
          for (let i = 0; i < tagData.value.length; i++) {
            if (tagData.value[i].local_id === preSelectedTagId) {
              tagData.value[i].selected = true
              selectedTags.value.push(tagData.value[i])
            }
          }
        })
      }
    }

    tagLoadingSub.next(true)
  }).catch((err: Error) => {
    console.log(err)
  }))
}

function getLiebiaoRefFromTree (liebiaoId: number): DataTree<LiebiaoListed> {
  let recurseResult: Nullable<DataTree<LiebiaoListed>> = null
  for (let i = 0; i < liebiaoTreeData.value.length; i++) {
    recurseResult = recurseLiebiaoTree(liebiaoTreeData.value[i], liebiaoId)
    if (recurseResult) break
  }
  if (recurseResult) {
    return recurseResult
  }
  throw new Error('selected liebiao not found')
}

function recurseLiebiaoTree (startNode: DataTree<LiebiaoListed>, targetLiebiaoId: number): Nullable<DataTree<LiebiaoListed>> {
  if (startNode.local_id === targetLiebiaoId) {
    return startNode
  } else if (startNode.children) {
    for (let i = 0; i < startNode.children.length; i++) {
      const recurseResult = recurseLiebiaoTree(startNode.children[i], targetLiebiaoId)
      if (recurseResult) return recurseResult
    }
  }
  return null
}

defineExpose({
  submitLoader,
  forcePersistant
})

onBeforeUnmount(() => {
  japaneseWordsSub.forEach((jpInputStreamSub) => {
    jpInputStreamSub?.unsubscribe()
  })
  examplesSubs.forEach((exampleSub) => {
    exampleSub?.unsubscribe()
  })
  vocabSuggLoadingSub.unsubscribe()
  liebiaoLoadingSub.unsubscribe()
  // tagLoadingStatusSub?.unsubscribe()
  // postagLoadingStatusSub?.unsubscribe()
})

// preload some components
defineAsyncComponent(() => import(/* webpackPrefetch: true */'@/dialogs/Help/NewVocabHelpDialog.vue'))
defineAsyncComponent(() => import(/* webpackPrefetch: true */'@/dialogs/settings/NewVocabSettingsDialog.vue'))
defineAsyncComponent(() => import(/* webpackPrefetch: true */'@/components/audio/AudioBarController.vue'))
const LiebiaoComponent = defineAsyncComponent(() => import(/* webpackPrefetch: true */'@/components/vocabulary/LiebiaoComponent.vue'))
const TagComponent = defineAsyncComponent(() => import(/* webpackPrefetch: true */'@/components/vocabulary/TagComponent.vue'))
const PosTagComponent = defineAsyncComponent(() => import(/* webpackPrefetch: true */'@/components/vocabulary/PosTagComponent.vue'))
const DuplicateVocabsComponent = defineAsyncComponent(() => import(/* webpackPrefetch: true */'@/components/vocabulary/DuplicateVocabsComponent.vue'))
const AudiofileSettings = defineAsyncComponent(() => import(/* webpackPrefetch: true */'@/components/audio/AudiofileSettings.vue'))
</script>

<style scoped>
.furigana-input-container {
  width: 80px;
  text-align: center;
}
.readingTextContainer .q-field__control {
  padding: 0px 3px;
}
.readingText {
  text-align: center;
}

/* scrollbar classes factor the pop-ups height and margins */
/* .scrollbars-details-open {
  height: calc(100vh - 24px - 24px - 50px - 3px)
}
.scrollbars {
  height: auto;
  max-height: calc(100vh - 24px - 24px - 50px - 3px)
}
.scrollbars-mobile {
  height: auto;
} */
/* .field-wrapper {

} */

.vocab-dropdown-list {
  width: auto;
  max-width: 600px;
}
.isDraggedOver {
  outline: 2px dashed blue;
}

.edit-badge, .q-badge--floating {
  top: -1px;
  right: -8px;
}

</style>
