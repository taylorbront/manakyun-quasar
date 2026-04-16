import Audio from './services/AudioService'
import Auth from './services/AuthService'
import SigninComponent from './components/auth/SigninComponent'
import LiebiaoComponent from './components/vocabulary/LiebiaoComponent'
import TagComponent from './components/vocabulary/TagComponent'
import AudioBarController from './components/audio/AudioBarController'
import HttpService from './services/HttpService'
import OfflineService from './services/OfflineService'
import Application from './Application'
import VocabularyPage from './pages/vocabulary/VocabularyPage'
import VocabularyTablePage from './pages/vocabulary/VocabularyTablePage'
import Vocabulary from './Vocabulary'
import NewVocabularyComponent from './components/vocabulary/NewVocabularyComponent'
import AudioFileSettings from './components/vocabulary/AudioFileSettings'
import MainLayout from './MainLayout'
import MainPage from './pages/MainPage'
import AppearanceSettingsPage from './pages/settings/AppearanceSettingsPage'
import OfflineSettingsPage from './pages/settings/OfflineSettingsPage'
import NewVocabSettingsDialog from './dialogs/NewVocabSettingsDialog'
import VocabularyService from './services/VocabularyService'

export default {
  Audio,
  Auth,
  SigninComponent,
  LiebiaoComponent,
  TagComponent,
  AudioBarController,
  HttpService,
  Application,
  VocabularyPage,
  Vocabulary,
  NewVocabularyComponent,
  MainLayout,
  MainPage,
  AppearanceSettingsPage,
  OfflineSettingsPage,
  OfflineService,
  NewVocabSettingsDialog,
  AudioFileSettings,
  VocabularyTablePage,
  VocabularyService
}
