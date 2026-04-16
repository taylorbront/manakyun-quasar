<?php

namespace Database\Seeders\MKDict;

use Illuminate\Database\Seeder;
use App\Helpers\StringHelpers;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use App\Traits\HasPriorities;

/*
{
	"entry_uid": "NUMBER",
	"ent_seq": "NUMBER",
	"k_ele": [
		{
			"kanji_uid": "NUMBER",
			"binraw": "STRING",
			"ke_inf": [
				"STRING",
				"STRING"
			],
			"ke_pri": [
				"STRING",
				"STRING"
			],
			"r_ele": [
				//reading elements replaces restr
			],
			"sense": [
				//sense elements replaces stagk
			]
		},
		...
	],
	"r_ele": [
		{
			"reading_uid": "NUMBER",
			"binraw": "STRING",
			"re_inf": [
				"STRING",
				"STRING"
			],
			"re_pri": [
				"STRING",
				"STRING"
			]
			"re_no_kanji": "TRUE",
			"sense": [
				//sense elements replaces stagr
			]
		},
		...
	],
	"sense": [
		{
			"sense_uid": "NUMBER",
			"xref": [
				{
					"ke_ele": {},
					"re_ele": {},
					"sense": {},
					entry_uid: "NUMBER"
				},
				...
			],
			"ant": [
				{
					"ke_ele": {},
					"re_ele": {},
					"sense": {},
					entry_uid: "NUMBER"
				},
				...
			],
			"field": [
				"STRING",
				"STRING"
			],
			"pos": [
				"STRING",
				"STRING"
			],
			"misc": [
				"STRING",
				"STRING"
			],
			"s_inf": [
				"STRING",
				"STRING"
			],
			"dial": [
				"STRING",
				"STRING"
			],
			"lsource": [
				{
					"binraw": "STING",
					"lang": "STRING",
					"ls_type": "STRING",
					"ls_wasei": "TRUE"
				},
				...
			],
			"gloss": [
				{
					"binraw": "STRING",
					"g_gend": "STRING",
					"g_type": "STRING"
				},
				...
			]
		},
		...
	]
}
*/

class SuggestionsSeeder extends Seeder
{
    use HasPriorities;

	public $reading_uids_not_in_restrs;
	public $reading_uids_in_restrs;
	public $sense_uids_in_stagrs;
	public $sense_uids_not_in_stagrs;
	public $sense_uids_in_stagks;
	public $sense_uids_not_in_stagks;

	/**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
		ini_set('memory_limit', '2048M');//TODO remove since not needed but XAMPP is not respecting php.ini file

		$restrs_preloaded = DB::connection('mkdict')->table('mk_reading_restrs')->select('reading_uid')->get();
		$restrs_reading_uids_preloaded = $restrs_preloaded->transform(function($item, $key){return $item->reading_uid;})->unique()->sort()->values()->implode(',');
		$this->reading_uids_not_in_restrs = 'reading_uid NOT IN ('.$restrs_reading_uids_preloaded.')';
		$this->reading_uids_in_restrs = 'reading_uid IN ('.$restrs_reading_uids_preloaded.')';

		$stagrs_preloaded = DB::connection('mkdict')->table('mk_stagrs')->select('sense_uid')->get();
		$stagrs_sense_uids_preloaded = $stagrs_preloaded->transform(function($item, $key){return $item->sense_uid;})->unique()->sort()->values()->implode(',');
		$this->sense_uids_not_in_stagrs = 'sense_uid NOT IN ('.$stagrs_sense_uids_preloaded.')';
		$this->sense_uids_in_stagrs = 'sense_uid IN ('.$stagrs_sense_uids_preloaded.')';

		$stagks_preloaded = DB::connection('mkdict')->table('mk_stagks')->select('sense_uid')->get();
		$stagks_sense_uids_preloaded = $stagks_preloaded->transform(function($item, $key){return $item->sense_uid;})->unique()->sort()->values()->implode(',');
		$this->sense_uids_not_in_stagks = 'sense_uid NOT IN ('.$stagks_sense_uids_preloaded.')';
		$this->sense_uids_in_stagks = 'sense_uid IN ('.$stagks_sense_uids_preloaded.')';

        $page_size = 5000;
        $index = 0;
		$entries = collect();
        do {
			$entries = collect();
            $entries = DB::connection('mkdict')->table('mk_entries')->select('entry_uid', 'sequence_id')->orderBy('entry_uid')->offset($index * $page_size)->limit($page_size)->get();
			$index++;

            foreach($entries as $entry) {
                //Log::info("*********************");
                //Log::info("entry_uid " . $entry->entry_uid);
                $vocabsuggestions_kanjis = [];
                $vocabsuggestions_readings = [];

                //kanjis
                $kanjis = DB::connection('mkdict')->table('mk_kanjis')
                    ->select('*')
                    ->where('entry_uid', '=', $entry->entry_uid)
                    ->get();

                //readings that are not in restrs
				$general_readings = DB::connection('mkdict')->table('mk_readings')
                    ->select('*')
                    ->where('entry_uid', '=', $entry->entry_uid)
                    ->whereRaw($this->reading_uids_not_in_restrs)
                    ->get();

                $general_senses = DB::connection('mkdict')->table('mk_senses')
                    ->select('*')
                    ->where('entry_uid', '=', $entry->entry_uid)
					->whereRaw($this->sense_uids_not_in_stagrs)
					->whereRaw($this->sense_uids_not_in_stagks)
                    ->get();

                foreach($general_readings as $general_reading) {
                    $reading = $this->GetReading($general_reading->reading_uid, false, false);
                    $reading_reduced = StringHelpers::makeSearchableText($reading['binraw']);
                    foreach($general_senses as $general_sense) {
                        $furiganas = [];
                        $sense = $this->GetSense($general_sense->sense_uid);
                        foreach($kanjis as $kanji) {
                            if(isset($kanji_info['r_ele'])) continue;
                            $furiganas[] = StringHelpers::tokenizeFurigana($kanji->binary_raw, $reading['binraw']);
                        }
                        if(isset($sense['gloss']) && count($sense['gloss']) > 0) {
                            $vocabsuggestions_reading_data = [
                                'entry_uid' => $entry->entry_uid,
                                'reading_uid' => $reading['reading_uid'],
                                'sense_uid' => $sense['sense_uid'],
                                'binary_reduced' => $reading_reduced,
                                'priority' => $reading['priority'],
                                'suggestion' => [
                                    'entry_uid' => $entry->entry_uid,
                                    'head' => $reading['binraw'],
                                    'glosses' => $sense['gloss'],
                                    'postags' => $sense['pos'],
                                ]
                            ];
                            if(count($furiganas) > 0) {
                                $vocabsuggestions_reading_data['suggestion']['furiganas'] = $furiganas;
                            }
                            $vocabsuggestions_reading_data['suggestion'] = json_encode($vocabsuggestions_reading_data['suggestion'], JSON_UNESCAPED_UNICODE);
                            $vocabsuggestions_readings[] = $vocabsuggestions_reading_data;
                        }
                    }
                }

                foreach($kanjis as $kanji) {
                    $kanji_info = $this->GetKanji($kanji->kanji_uid, false, false);
                    $binary_reduced = StringHelpers::makeSearchableText($kanji_info['binraw']);
                    if(empty($binary_reduced)) $binary_reduced = $kanji_info['binraw'];

                    $general_furiganas = [];
                    foreach($general_readings as $general_reading) {
                        $reading = $this->GetReading($general_reading->reading_uid, false, false);
                        $furiganas = StringHelpers::tokenizeFurigana($kanji->binary_raw, $reading['binraw']);
                        $general_furiganas[] = $furiganas;
                    }

                    $specific_furiganas = [];
                    if(isset($kanji_info['r_ele'])) {
                        foreach($kanji_info['r_ele'] as $reading) {
                            if(isset($reading['sense'])) {
                                foreach($reading['sense'] as $sense) {
                                    if(isset($sense['gloss'])) {
                                        $vocabsuggestions_kanji_data = [
                                            'entry_uid' => $entry->entry_uid,
                                            'reading_uid' => $reading['reading_uid'],
                                            're_restr' => StringHelpers::makeSearchableText($reading['binraw']),
                                            'kanji_uid' => $kanji->kanji_uid,
                                            'sense_uid' => $sense['sense_uid'],
                                            'binary_reduced' => $binary_reduced,
                                            'priority' => $kanji_info['priority'],
                                            'suggestion' => [
                                                'entry_uid' => $entry->entry_uid,
                                                'head' => $kanji_info['binraw'],
                                                'glosses' => $sense['gloss'],
                                                'postags' => $sense['pos'],
                                                'furiganas' => [StringHelpers::tokenizeFurigana($kanji->binary_raw, $reading['binraw'])]
                                            ]
                                        ];
                                        $vocabsuggestions_kanji_data['suggestion'] = json_encode($vocabsuggestions_kanji_data['suggestion'], JSON_UNESCAPED_UNICODE);
                                        $vocabsuggestions_kanjis[] = $vocabsuggestions_kanji_data;

                                        $vocabsuggestions_reading_data = [
                                            'entry_uid' => $entry->entry_uid,
                                            'reading_uid' => $reading['reading_uid'],
                                            'kanji_uid' => $kanji->kanji_uid,
                                            'sense_uid' => $sense['sense_uid'],
                                            'binary_reduced' => StringHelpers::makeSearchableText($reading['binraw']),
                                            'priority' => $kanji_info['priority'],
                                            'suggestion' => [
                                                'entry_uid' => $entry->entry_uid,
                                                'head' => $reading['binraw'],
                                                'glosses' => $sense['gloss'],
                                                'postags' => $sense['pos'],
                                                'furiganas' => [StringHelpers::tokenizeFurigana($kanji->binary_raw, $reading['binraw'])]
                                            ]
                                        ];
                                        $vocabsuggestions_reading_data['suggestion'] = json_encode($vocabsuggestions_reading_data['suggestion'], JSON_UNESCAPED_UNICODE);
                                        $vocabsuggestions_readings[] = $vocabsuggestions_reading_data;
                                    }
                                }
                            } else {
                                $specific_furiganas[] = StringHelpers::tokenizeFurigana($kanji->binary_raw, $reading['binraw']);
                            }
                        }
                    }
                    //TODO might need to order furigana by reading priorities
                    $furiganas = array_merge($specific_furiganas, $general_furiganas);
                    if(isset($kanji_info['sense'])) {
                        foreach($kanji_info['sense'] as $sense) {
                            if(isset($sense['gloss']) && count($sense['gloss']) > 0) {
                                $vocabsuggestions_kanji_data = [
                                    'entry_uid' => $entry->entry_uid,
                                    'kanji_uid' => $kanji->kanji_uid,
                                    'sense_uid' => $sense['sense_uid'],
                                    'binary_reduced' => $binary_reduced,
                                    'priority' => $kanji_info['priority'],
                                    'suggestion' => [
                                        'entry_uid' => $entry->entry_uid,
                                        'head' => $kanji_info['binraw'],
                                        'glosses' => $sense['gloss'],
                                        'postags' => $sense['pos'],
                                    ]
                                ];
                                if(count($furiganas) > 0) {
                                    $vocabsuggestions_kanji_data['suggestion']['furiganas'] = $furiganas;
                                }
                                $vocabsuggestions_kanji_data['suggestion'] = json_encode($vocabsuggestions_kanji_data['suggestion'], JSON_UNESCAPED_UNICODE);
                                $vocabsuggestions_kanjis[] = $vocabsuggestions_kanji_data;
                            }
                        }
                    }

                    foreach($general_senses as $general_sense) {
                        $sense = $this->GetSense($general_sense->sense_uid);
                        if(isset($sense['gloss']) && count($sense['gloss']) > 0) {
                            $vocabsuggestions_kanji_data = [
                                'entry_uid' => $entry->entry_uid,
                                'kanji_uid' => $kanji->kanji_uid,
                                'sense_uid' => $sense['sense_uid'],
                                'binary_reduced' => $binary_reduced,
                                'priority' => $kanji_info['priority'],
                                'suggestion' => [
                                    'entry_uid' => $entry->entry_uid,
                                    'head' => $kanji_info['binraw'],
                                    'glosses' => $sense['gloss'],
                                    'postags' => $sense['pos'],
                                ]
                            ];
                            if(count($furiganas) > 0) {
                                $vocabsuggestions_kanji_data['suggestion']['furiganas'] = $furiganas;
                            }
                            $vocabsuggestions_kanji_data['suggestion'] = json_encode($vocabsuggestions_kanji_data['suggestion'], JSON_UNESCAPED_UNICODE);
                            $vocabsuggestions_kanjis[] = $vocabsuggestions_kanji_data;
                        }
                    }
                }

				foreach($vocabsuggestions_kanjis as $vocabsuggestions_kanji) {
					DB::connection('mkdict')->table('vocabsuggestions_kanjis')->insert($vocabsuggestions_kanji);
				}
                foreach($vocabsuggestions_readings as $vocabsuggestions_reading) {
					DB::connection('mkdict')->table('vocabsuggestions_readings')->insert($vocabsuggestions_reading);
				}
                $vocabsuggestions_kanjis = [];
                $vocabsuggestions_readings = [];
            }
        } while($entries->count() > 0);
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

		$kanji_data = DB::connection('mkdict')->table('mk_kanjis')->where('mk_kanjis.kanji_uid', '=', $kanji_uid)->first();
		$kanji = [
			'kanji_uid' => $kanji_uid,
			'binraw' => $kanji_data->binary_raw,
		];

		$k_infos = DB::connection('mkdict')->table('mk_kanji_infos')->select('binary_raw')->where('mk_kanji_infos.kanji_uid', '=', $kanji_uid)->get();
		foreach($k_infos as $k_info) {
            $kanji['ke_inf'][] = $k_info->binary_raw;
        }

        $ke_pris = DB::connection('mkdict')->table('mk_kanji_pris')->select('binary_raw')->where('mk_kanji_pris.kanji_uid', '=', $kanji_uid)->get();
		$priority = $this->GetPriorityNumber($ke_pris->toArray());
		$kanji['priority'] = $priority;
		foreach($ke_pris as $ke_pri) {
            $kanji['ke_pri'][] = $ke_pri->binary_raw;
        }

		//restricted readings
		$selected_readings =  DB::connection('mkdict')->table('mk_reading_restrs')
			->select('mk_reading_restrs.reading_uid')
			->where('mk_reading_restrs.kanji_uid', '=', $kanji_uid)
			->get();
		foreach($selected_readings as $selected_reading) {
			$kanji['r_ele'][] = $this->GetReading($selected_reading->reading_uid);
		}

		//restricted senses
		$selected_senses =  DB::connection('mkdict')->table('mk_stagks')
			->select('mk_stagks.sense_uid')
			->where('mk_stagks.kanji_uid', '=', $kanji_uid)
			->get();
		foreach($selected_senses as $selected_sense) {
			$kanji['sense'][] = $this->GetSense($selected_sense->sense_uid, $xrefs, $ants);
		}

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

        $reading_data = DB::connection('mkdict')->table('mk_readings')->select('binary_raw', 'no_kanji')->where('mk_readings.reading_uid', '=', $reading_uid)->first();
		$reading = [
            'reading_uid' => $reading_uid,
			'binraw'	=>	$reading_data->binary_raw
        ];
        if($reading_data->no_kanji) $reading['re_no_kanji'] = $reading_data->no_kanji;

        $r_infos = DB::connection('mkdict')->table('mk_reading_infos')->select('binary_raw')->where('mk_reading_infos.reading_uid', '=', $reading_uid)->get();
		foreach($r_infos as $r_info) {
            $reading['re_inf'][] = $r_info->binary_raw;
        }

        $re_pris = DB::connection('mkdict')->table('mk_reading_pris')->select('binary_raw')->where('mk_reading_pris.reading_uid', '=', $reading_uid)->get();
		$priority = $this->GetPriorityNumber($re_pris->toArray());
		$reading['priority'] = $priority;
		foreach($re_pris as $re_pri) {
            $reading['re_pri'][] = $re_pri->binary_raw;
        }

        $stagrs_ids = DB::connection('mkdict')->table('mk_stagrs')->select('sense_uid')->where('reading_uid', '=', $reading_uid)->get();
        foreach($stagrs_ids as $stagrs_id) {
            $reading['sense'][] = $this->GetSense($stagrs_id->sense_uid, $xrefs, $ants);
        }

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

		$fields = DB::connection('mkdict')->table('mk_fields')->select('binary_raw')->where('mk_fields.sense_uid', '=', $sense_uid)->get();
		foreach($fields as $field) {
            $sense['field'][] = $field->binary_raw;
        }

        $sense['pos'] = DB::connection('mkdict')->table('mk_poses')->select('postags.id', 'postags.title', 'postags.description', 'postags.category')
            ->join('postags', 'postags.id', '=', 'mk_poses.postag_id')
            ->where('mk_poses.sense_uid', '=', $sense_uid)->get()->toArray();

		$miscs = DB::connection('mkdict')->table('mk_miscs')->select('binary_raw')->where('mk_miscs.sense_uid', '=', $sense_uid)->get();
		foreach($miscs as $misc) {
            $sense['misc'][] = $misc->binary_raw;
        }

		$s_infs = DB::connection('mkdict')->table('mk_sense_infos')->select('binary_raw')->where('mk_sense_infos.sense_uid', '=', $sense_uid)->get();
		foreach($s_infs as $s_inf) {
            $sense['s_inf'][] = $s_inf->binary_raw;
        }

		$dials = DB::connection('mkdict')->table('mk_dials')->select('binary_raw')->where('mk_dials.sense_uid', '=', $sense_uid)->get();
		foreach($dials as $dial) {
            $sense['dial'][] = $dial->binary_raw;
        }

		$lsources = DB::connection('mkdict')->table('mk_lsources')->select('binary_raw', 'lang', 'type', 'wasei')->where('mk_lsources.sense_uid', '=', $sense_uid)->get();
		foreach($lsources as $lsource) {
            $sense['lsource'][] = [
				'binraw' => $lsource->binary_raw,
				'lang' => $lsource->lang,
				'type' => $lsource->type,
				'wasei' => $lsource->wasei
			];
        }

		$glosses = DB::connection('mkdict')->table('mk_glosses')->select('binary_raw', 'gender', 'lang', 'gloss_type')->where('mk_glosses.sense_uid', '=', $sense_uid)->get();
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

		return $sense;
    }
}
