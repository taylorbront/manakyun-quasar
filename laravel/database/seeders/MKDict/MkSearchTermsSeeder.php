<?php

namespace Database\Seeders\MKDict;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use App\Traits\HasPriorities;

class MkSearchTermsSeeder extends Seeder
{
    use HasPriorities;

    public function CleanBinaryNormalized($binary_normalized)
    {
       return  preg_replace('/[\pZ]+/u','', $binary_normalized);
    }


    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $page_size = 500;
        $index = 0;
		$kanjis = collect();
        do {
			$kanjis = collect();
            $kanjis = DB::table('mk_kanjis')->select('binary_raw', 'binary_normalized','entry_uid','kanji_uid')->offset($index * $page_size)->limit($page_size)->get();
			$index++;
            foreach($kanjis as $kanji) {
                $priorities = DB::table('mk_kanji_pris')->select('binary_raw')->where('kanji_uid', $kanji->kanji_uid)->get();
                $score = $this->GetPriorityNumber($priorities);
                DB::table('mk_search_terms_kanjis_readings')->insert([
                    'entry_uid' => $kanji->entry_uid,
                    'kanji_uid' => $kanji->kanji_uid,
                    'binary_normalized' => $this->CleanBinaryNormalized($kanji->binary_normalized),
                    'binary_raw' => $kanji->binary_raw,
                    'priority' => $score
                ]);
                DB::table('mk_search_terms_kanjis')->insert([
                    'entry_uid' => $kanji->entry_uid,
                    'kanji_uid' => $kanji->kanji_uid,
                    'binary_normalized' => $this->CleanBinaryNormalized($kanji->binary_normalized),
                    'binary_raw' => $kanji->binary_raw,
                    'priority' => $score
                ]);
            }
        } while($kanjis->count() > 0);

        $index = 0;
		$readings = collect();
        do {
			$readings = collect();
            $readings = DB::table('mk_readings')->select('binary_raw', 'binary_normalized','entry_uid','reading_uid')->offset($index * $page_size)->limit($page_size)->get();
			$index++;
            foreach($readings as $reading) {
                $priorities = DB::table('mk_r_pris')->select('binary_raw')->where('reading_uid', $reading->reading_uid)->get();
                $score = $this->GetPriorityNumber($priorities);
                DB::table('mk_search_terms_kanjis_readings')->insert([
                    'entry_uid' => $reading->entry_uid,
                    'reading_uid' => $reading->reading_uid,
                    'binary_normalized' => $this->CleanBinaryNormalized($reading->binary_normalized),
                    'binary_raw' => $reading->binary_raw,
                    'priority' => $score
                ]);
                DB::table('mk_search_terms_readings')->insert([
                    'entry_uid' => $reading->entry_uid,
                    'reading_uid' => $reading->reading_uid,
                    'binary_normalized' => $this->CleanBinaryNormalized($reading->binary_normalized),
                    'binary_raw' => $reading->binary_raw,
                    'priority' => $score
                ]);
            }
        } while($readings->count() > 0);

        $index = 0;
		$glosses = collect();
        do {
			$glosses = collect();
            $glosses = DB::table('mk_glosses')->select('mk_glosses.binary_raw', 'mk_glosses.binary_normalized','mk_glosses.sense_uid', 'mk_senses.entry_uid')
                ->join('mk_senses', 'mk_senses.sense_uid', '=', 'mk_glosses.sense_uid')
                ->offset($index * $page_size)->limit($page_size)->get();
            //@TODO might be faster to condense glosses?
			$index++;
            foreach($glosses as $gloss) {
                DB::table('mk_search_terms_glosses')->insert([
                    'entry_uid' => $gloss->entry_uid,
                    'sense_uid' => $gloss->sense_uid,
                    'binary_normalized' => $this->CleanBinaryNormalized($gloss->binary_normalized),
                    'binary_raw' => $gloss->binary_raw,
                ]);
            }
        } while($glosses->count() > 0);
    }
}
