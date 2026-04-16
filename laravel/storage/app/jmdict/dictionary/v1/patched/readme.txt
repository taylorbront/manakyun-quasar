To patch jmdict:
1) Copy "JMdict_e" from laravel/storage/app/jmdict/dictionary/original
2) manually find and replace entries with entries listed in patch
3) compress "JMdict_e" to "JMdict_e.gz"


patches explanations
-------------------------------------------------------------------------------------------------
01 ~ 05 some kanji elements did not have any readings (all readings in the entry were restricted to other kanjis)
