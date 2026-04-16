<?php

namespace Database\Seeders\MKDict;

use Illuminate\Database\Seeder;
use App\Helpers\StringHelpers;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use App\Traits\HasPriorities;


class SuggestionsSeeder2 extends Seeder
{
    use HasPriorities;

    private $db_connection;

    function __construct() {
        $this->db_connection = config('seeder_db_connection');
    }

	/**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        if (empty($this->db_connection)) {
            throw new \Exception('db connection not found');
            return 1;
        }

        $page_size = 5000;
        $index = 0;
		$entries = collect();

        $stagks = [];
        $kanji_restrictions = DB::connection($this->db_connection)->table('mk_stagks')->get();
        foreach($kanji_restrictions as $kanji_restriction) {
            $stagks[$kanji_restriction->sense_uid][$kanji_restriction->kanji_uid] = $kanji_restriction->kanji_uid;
        }

        $stagrs = [];
        $reading_restrictions = DB::connection($this->db_connection)->table('mk_stagrs')->get();
        foreach($reading_restrictions as $reading_restriction) {
            $stagrs[$reading_restriction->sense_uid][$reading_restriction->reading_uid] = $reading_restriction->reading_uid;
        }

        $reading_restrs = [];
        $reading_restrs_data = DB::connection($this->db_connection)->table('mk_reading_restrs')->get();
        foreach($reading_restrs_data as $reading_restr) {
            $reading_restrs[$reading_restr->reading_uid][$reading_restr->kanji_uid] = $reading_restr->kanji_uid;
        }

        do {
			$entries = collect();
            $entries = DB::connection($this->db_connection)->table('mk_entries')->select('entry_uid', 'sequence_id')->orderBy('entry_uid')->offset($index * $page_size)->limit($page_size)->get();
			$index++;

            $searchterms_kanjis = [];
            $searchterms_readings = [];
            $vocabsuggs = [];
            $kanjis_vocabsuggs = [];
            $reading_vocabsugsgs = [];

            foreach($entries as $entry) {
                $entry_kanjis = DB::connection($this->db_connection)->table('mk_kanjis')->select('*')->where('entry_uid', '=', $entry->entry_uid)->get();
                $entry_readings = DB::connection($this->db_connection)->table('mk_readings')->select('*')->where('entry_uid', '=', $entry->entry_uid)->get();
                $entry_senses = DB::connection($this->db_connection)->table('mk_senses')->select('*')->where('entry_uid', '=', $entry->entry_uid)->get();

                $kanji_infos = [];
                foreach($entry_kanjis as $entry_kanji) {
                    $kanji_infos[$entry_kanji->kanji_uid] = $this->GetKanji($entry_kanji->kanji_uid);
                }

                $reading_infos = [];
                foreach($entry_readings as $entry_reading) {
                    $reading_infos[$entry_reading->reading_uid] = $this->GetReading($entry_reading->reading_uid);
                }

                $furiganas = []; // kanji_uid => furiganas
                foreach($entry_kanjis as $entry_kanji) {
                    foreach($entry_readings as $entry_reading) {
                        if (!empty($reading_restrs[$entry_reading->reading_uid])) {
                            if(!empty($reading_restrs[$entry_reading->reading_uid][$entry_kanji->kanji_uid])) {
                                $furigana_value = [
                                    'furigana' => StringHelpers::tokenizeFurigana($entry_kanji->binary_raw, $entry_reading->binary_raw),
                                ];
                                if ($this->readingIsUncommon($kanji_infos[$entry_kanji->kanji_uid])) {
                                    $furigana_value['uc'] = true;
                                }
                                $furiganas[$entry_kanji->kanji_uid][] = $furigana_value;
                            }
                        } else {
                            $furigana_value = [
                                'furigana' => StringHelpers::tokenizeFurigana($entry_kanji->binary_raw, $entry_reading->binary_raw)
                            ];
                            if ($this->readingIsUncommon($kanji_infos[$entry_kanji->kanji_uid])) {
                                $furigana_value['uc'] = true;
                            }
                            $furiganas[$entry_kanji->kanji_uid][] = $furigana_value;
                        }
                    }
                }

                $reading_furiganas = []; // these are furiganas for kanji that are associated with the readings (the reading is being looked up, and we're showing the kanji)
                foreach($reading_infos as $reading_info) {
                    if (!empty($reading_restrs[$reading_info['reading_uid']])) { // reading is restricted to certain kanji
                        foreach($reading_restrs[$reading_info['reading_uid']] as $target_kanji_uid) {
                            $reading_furigana_value = [
                                'furigana' => StringHelpers::tokenizeFurigana($kanji_infos[$target_kanji_uid]['binraw'], $reading_info['binraw'])
                            ];
                            if ($this->readingIsUncommon($kanji_infos[$target_kanji_uid])) {
                                $reading_furigana_value['uc'] = true;
                            }
                            $reading_furiganas[$reading_info['reading_uid']][] = $reading_furigana_value;
                        }
                    } else { //reading applies to all kanji
                        foreach($kanji_infos as $kanji_info) {
                            $reading_furigana_value = [
                                'furigana' => StringHelpers::tokenizeFurigana($kanji_info['binraw'], $reading_info['binraw'])
                            ];
                            if ($this->readingIsUncommon($kanji_info)) {
                                $reading_furigana_value['uc'] = true;
                            }
                            $reading_furiganas[$reading_info['reading_uid']][] = $reading_furigana_value;
                        }

                    }
                }

                foreach($kanji_infos as $kanji_info) {
                    if(empty($furiganas[$kanji_info['kanji_uid']])) {
                        Log::info('******************Furigana not found**************************');
                        Log::info('Entry_uid: '.$entry->entry_uid);
                        Log::info('Sequence id: '.$entry->sequence_id);
                        Log::info('kanji_infos:');
                        Log::info(print_r($kanji_infos, true));
                        Log::info('furiganas:');
                        Log::info(print_r($furiganas, true));
                        throw new \Exception("Furigana not found");
                    }
                    $searchterms_kanji = [
                        'entry_uid' => $entry->entry_uid,
                        'kanji_uid' => $kanji_info['kanji_uid'],
                        'binary_reduced' => $kanji_info['binraw'],
                        'furiganas' => json_encode($furiganas[$kanji_info['kanji_uid']], JSON_UNESCAPED_UNICODE),
                        'priority' => $kanji_info['priority'],
                    ];
                    $searchterms_kanjis[] = $searchterms_kanji;
                }


                foreach($reading_infos as $reading_info) {
                    $searchterms_reading = [
                        'entry_uid' => $entry->entry_uid,
                        'reading_uid' => $reading_info['reading_uid'],
                        'binary_reduced' => $reading_info['binraw'],
                        'priority' => $reading_info['priority'],
                        'furiganas' => null
                    ];
                    if (!empty($reading_furiganas[$reading_info['reading_uid']])) $searchterms_reading['furiganas'] = json_encode($reading_furiganas[$reading_info['reading_uid']], JSON_UNESCAPED_UNICODE);

                    $searchterms_readings[] = $searchterms_reading;
                }


                foreach($entry_senses as $entry_sense) {
                    $sense = $this->GetSense($entry_sense->sense_uid);
                    if(!empty($stagks[$sense['sense_uid']])) {
                        foreach($stagks[$sense['sense_uid']] as $stagk_kanji_uid) {
                            $kanji = $kanji_infos[$stagk_kanji_uid];
                            if(empty($furiganas[$kanji['kanji_uid']])) {
                                Log::info('Furigana not found');
                                Log::info('kanji infos:');
                                Log::info(print_r($kanji_infos,true));
                                Log::info('furiganas:');
                                Log::info(print_r($furiganas,true));
                                throw new \Exception("Furigana not found");
                            }
                            $kanjis_vocabsuggs[] = [
                                'entry_uid' => $entry->entry_uid,
                                'kanji_uid' => $kanji['kanji_uid'],
                                'sense_uid' => $sense['sense_uid'],
                            ];
                        }
                    } else if(!empty($stagrs[$sense['sense_uid']])) {
                        foreach($stagrs[$sense['sense_uid']] as $stagr_reading_uid) {
                            $reading = $reading_infos[$stagr_reading_uid];
                            $reading_vocabsugsgs[] = [
                                'entry_uid' => $entry->entry_uid,
                                'reading_uid' => $reading['reading_uid'],
                                'sense_uid' => $sense['sense_uid'],
                            ];
                        }

                    } else {
                        foreach($kanji_infos as $kanji_info) {
                            if(empty($stagks[$sense['sense_uid']])) {
                                if(empty($furiganas[$kanji_info['kanji_uid']])) {
                                    Log::info('Furigana not found');
                                    Log::info('kanji infos:');
                                    Log::info(print_r($kanji_infos,true));
                                    Log::info('furiganas:');
                                    Log::info(print_r($furiganas,true));
                                    throw new \Exception("Furigana not found");
                                }
                                $kanjis_vocabsuggs[] = [
                                    'entry_uid' => $entry->entry_uid,
                                    'kanji_uid' => $kanji_info['kanji_uid'],
                                    'sense_uid' => $sense['sense_uid'],
                                ];
                            }
                        }
                        foreach($reading_infos as $reading_info) {
                            if(empty($stagrs[$sense['sense_uid']])) {
                                $reading_vocabsugsgs[] = [
                                    'entry_uid' => $entry->entry_uid,
                                    'reading_uid' => $reading_info['reading_uid'],
                                    'sense_uid' => $sense['sense_uid'],
                                ];
                            }
                        }
                    }
                    // insert suggestions
                    $vocabsuggs[] = [
                        'entry_uid' => $entry->entry_uid,
                        'sense_uid' => $sense['sense_uid'],
                        'suggestion' => json_encode([
                            'glosses' => $sense['gloss'],
                            'postags' => $sense['pos'],
                        ], JSON_UNESCAPED_UNICODE)
                    ];
                }
            }

            DB::connection($this->db_connection)->table('mk_searchterms_kanjis')->insert($searchterms_kanjis);
            DB::connection($this->db_connection)->table('mk_searchterms_readings')->insert($searchterms_readings);
            DB::connection($this->db_connection)->table('mk_vocabsuggestions')->insert($vocabsuggs);
            DB::connection($this->db_connection)->table('mk_kanjis_vocabsuggestions')->insert($kanjis_vocabsuggs);
            DB::connection($this->db_connection)->table('mk_readings_vocabsuggestions')->insert($reading_vocabsugsgs);

        } while($entries->count() > 0);
    }

    public function readingIsUncommon($kanji_info): bool {
        if (array_key_exists('ke_inf',$kanji_info)) {
            if (in_array('iK',$kanji_info['ke_inf']) ||
                in_array('ik',$kanji_info['ke_inf']) ||
                in_array('oK',$kanji_info['ke_inf']) ||
                in_array('rK',$kanji_info['ke_inf']) ||
                in_array('io',$kanji_info['ke_inf']) ) {
                return true;
            }
        }
        return false;
    }

	/**
	 * Get kanji by uid
	 *
	 * @param int $kanji_uid
	 * @param bool $xrefs
	 * @param bool $ants
	 */
    public function GetKanji($kanji_uid, $xrefs = true, $ants = true)
    {

		$kanji_data = DB::connection($this->db_connection)->table('mk_kanjis')->where('mk_kanjis.kanji_uid', '=', $kanji_uid)->first();
		$kanji = [
			'kanji_uid' => $kanji_uid,
			'binraw' => $kanji_data->binary_raw,
		];

		$k_infos = DB::connection($this->db_connection)->table('mk_kanji_infos')->select('binary_raw')->where('mk_kanji_infos.kanji_uid', '=', $kanji_uid)->get();
		foreach($k_infos as $k_info) {
            $kanji['ke_inf'][] = $k_info->binary_raw;
        }

        $ke_pris = DB::connection($this->db_connection)->table('mk_kanji_pris')->select('binary_raw')->where('mk_kanji_pris.kanji_uid', '=', $kanji_uid)->get();
		$priority = $this->GetPriorityNumber($ke_pris->toArray());
		$kanji['priority'] = $priority;
		foreach($ke_pris as $ke_pri) {
            $kanji['ke_pri'][] = $ke_pri->binary_raw;
        }

 		//restricted readings
		/* $selected_readings =  DB::connection('mkdict')->table('mk_reading_restrs')
			->select('mk_reading_restrs.reading_uid')
			->where('mk_reading_restrs.kanji_uid', '=', $kanji_uid)
			->get();
		foreach($selected_readings as $selected_reading) {
			$kanji['r_ele'][] = $this->GetReading($selected_reading->reading_uid);
		} */

        /*
		//restricted senses
		$selected_senses =  DB::connection('mkdict')->table('mk_stagks')
			->select('mk_stagks.sense_uid')
			->where('mk_stagks.kanji_uid', '=', $kanji_uid)
			->get();
		foreach($selected_senses as $selected_sense) {
			$kanji['sense'][] = $this->GetSense($selected_sense->sense_uid, $xrefs, $ants);
		} */

		return $kanji;
    }

	/**
	 * Get reading by uid
	 *
	 * @param int $kanji_uid
	 * @param bool $xrefs
	 * @param bool $ants
	 */
    public function GetReading($reading_uid, $xrefs = true, $ants = true)
    {

        $reading_data = DB::connection($this->db_connection)->table('mk_readings')->select('binary_raw', 'no_kanji')->where('mk_readings.reading_uid', '=', $reading_uid)->first();
		$reading = [
            'reading_uid' => $reading_uid,
			'binraw'	=>	$reading_data->binary_raw
        ];
        if($reading_data->no_kanji) $reading['re_no_kanji'] = $reading_data->no_kanji;

        $r_infos = DB::connection($this->db_connection)->table('mk_reading_infos')->select('binary_raw')->where('mk_reading_infos.reading_uid', '=', $reading_uid)->get();
		foreach($r_infos as $r_info) {
            $reading['re_inf'][] = $r_info->binary_raw;
        }

        $re_pris = DB::connection($this->db_connection)->table('mk_reading_pris')->select('binary_raw')->where('mk_reading_pris.reading_uid', '=', $reading_uid)->get();
		$priority = $this->GetPriorityNumber($re_pris->toArray());
		$reading['priority'] = $priority;
		foreach($re_pris as $re_pri) {
            $reading['re_pri'][] = $re_pri->binary_raw;
        }

/*         $stagrs_ids = DB::connection('mkdict')->table('mk_stagrs')->select('sense_uid')->where('reading_uid', '=', $reading_uid)->get();
        foreach($stagrs_ids as $stagrs_id) {
            $reading['sense'][] = $this->GetSense($stagrs_id->sense_uid, $xrefs, $ants);
        } */

		return $reading;
    }

	/**
	 * Get sense by uid
	 *
	 * @param int $kanji_uid
	 * @param bool $xrefs
	 * @param bool $ants
	 */
    public function GetSense($sense_uid, $get_xrefs = true, $get_ants = true)
    {
		$sense = [
			"sense_uid" => $sense_uid
		];

		$fields = DB::connection($this->db_connection)->table('mk_fields')->select('binary_raw')->where('mk_fields.sense_uid', '=', $sense_uid)->get();
		foreach($fields as $field) {
            $sense['field'][] = $field->binary_raw;
        }

        $sense['pos'] = DB::connection($this->db_connection)->table('mk_poses')->select('postags.id', 'postags.title', 'postags.description', 'postags.category')
            ->join('postags', 'postags.id', '=', 'mk_poses.postag_id')
            ->where('mk_poses.sense_uid', '=', $sense_uid)->get()->toArray();

		$miscs = DB::connection($this->db_connection)->table('mk_miscs')->select('binary_raw')->where('mk_miscs.sense_uid', '=', $sense_uid)->get();
		foreach($miscs as $misc) {
            $sense['misc'][] = $misc->binary_raw;
        }

		$s_infs = DB::connection($this->db_connection)->table('mk_sense_infos')->select('binary_raw')->where('mk_sense_infos.sense_uid', '=', $sense_uid)->get();
		foreach($s_infs as $s_inf) {
            $sense['s_inf'][] = $s_inf->binary_raw;
        }

		$dials = DB::connection($this->db_connection)->table('mk_dials')->select('binary_raw')->where('mk_dials.sense_uid', '=', $sense_uid)->get();
		foreach($dials as $dial) {
            $sense['dial'][] = $dial->binary_raw;
        }

		$lsources = DB::connection($this->db_connection)->table('mk_lsources')->select('binary_raw', 'lang', 'type', 'wasei')->where('mk_lsources.sense_uid', '=', $sense_uid)->get();
		foreach($lsources as $lsource) {
            $sense['lsource'][] = [
				'binraw' => $lsource->binary_raw,
				'lang' => $lsource->lang,
				'type' => $lsource->type,
				'wasei' => $lsource->wasei
			];
        }

		$glosses = DB::connection($this->db_connection)->table('mk_glosses')->select('binary_raw', 'gender', 'lang', 'gloss_type')->where('mk_glosses.sense_uid', '=', $sense_uid)->get();
		foreach($glosses as $gloss) {
			$g_type = null;
			switch($gloss->gloss_type) {
				case 'lit': $g_type = 'literal'; break;
				case 'fig': $g_type = 'figurative'; break;
				case 'expl': $g_type = 'explanation'; break;
			}
            $sense['gloss'][] = [
				'binraw' => $gloss->binary_raw,
				'lang' => $gloss->lang,
				'gender' => $gloss->gender,
				'gloss_type' => $g_type
			];
        }

/*         $kanji_restrictions = DB::connection('mkdict')->table('mk_stagks')->select('*')->where('sense_uid', '=', $sense_uid)->get();
        $reading_restrictions = DB::connection('mkdict')->table('mk_stagrs')->select('*')->where('sense_uid', '=', $sense_uid)->get();
        $sense['restrictions'] = [
            'kanjis' => [],
            'readings' => []
        ];
        foreach($kanji_restrictions as $kanji_restriction) {
            $sense['restrictions']['kanjis'][] = $kanji_restriction->kanji_uid;
        }
        foreach($reading_restrictions as $reading_restriction) {
            $sense['restrictions']['readings'][] = $reading_restriction->reading_uid;
        }
        if(empty($sense['restrictions'])) unset($sense['restrictions']);
        if(empty($sense['restrictions']['kanjis'])) unset($sense['restrictions']['kanjis']);
        if(empty($sense['restrictions']['readings'])) unset($sense['restrictions']['readings']); */

		return $sense;
    }
}
