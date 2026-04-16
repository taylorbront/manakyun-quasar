<?php

namespace Database\Seeders\MKDict;

use App\Helpers\StringHelpers;
use Illuminate\Database\Seeder;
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
			"priority": "STRING",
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

class MkEntriesCompactSeeder extends Seeder
{
    use HasPriorities;

	public $reading_uids_not_in_restrs;
	public $reading_uids_in_restrs;
	public $sense_uids_in_stagrs;
	public $sense_uids_not_in_stagrs;
	public $sense_uids_in_stagks;
	public $sense_uids_not_in_stagks;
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
		ini_set('memory_limit', '2048M');//TODO remove since not needed but XAMPP is not respecting php.ini file

		$restrs_preloaded = DB::connection($this->db_connection)->table('mk_reading_restrs')->select('reading_uid')->get();
		$restrs_reading_uids_preloaded = $restrs_preloaded->transform(function($item, $key){return $item->reading_uid;})->unique()->sort()->values()->implode(',');
		$this->reading_uids_not_in_restrs = 'reading_uid NOT IN ('.$restrs_reading_uids_preloaded.')';
		$this->reading_uids_in_restrs = 'reading_uid IN ('.$restrs_reading_uids_preloaded.')';

		$stagrs_preloaded = DB::connection($this->db_connection)->table('mk_stagrs')->select('sense_uid')->get();
		$stagrs_sense_uids_preloaded = $stagrs_preloaded->transform(function($item, $key){return $item->sense_uid;})->unique()->sort()->values()->implode(',');
		$this->sense_uids_not_in_stagrs = 'sense_uid NOT IN ('.$stagrs_sense_uids_preloaded.')';
		$this->sense_uids_in_stagrs = 'sense_uid IN ('.$stagrs_sense_uids_preloaded.')';

		$stagks_preloaded = DB::connection($this->db_connection)->table('mk_stagks')->select('sense_uid')->get();
		$stagks_sense_uids_preloaded = $stagks_preloaded->transform(function($item, $key){return $item->sense_uid;})->unique()->sort()->values()->implode(',');
		$this->sense_uids_not_in_stagks = 'sense_uid NOT IN ('.$stagks_sense_uids_preloaded.')';
		$this->sense_uids_in_stagks = 'sense_uid IN ('.$stagks_sense_uids_preloaded.')';

        $page_size = 5000;
        $index = 0;
		$entries = collect();
        do {
			$entries = collect();
            $entries = DB::connection($this->db_connection)->table('mk_entries')->select('entry_uid', 'sequence_id')->offset($index * $page_size)->limit($page_size)->get();
			$index++;
            //$entries = DB::connection($this->db_connection)->table('mk_entries')->select('entry_uid', 'sequence_id')->where('sequence_id', '=', 1939950)->get();

            foreach($entries as $entry) {
				$entry_data = [
					"entry_uid" => $entry->entry_uid,
					"ent_seq"   => $entry->sequence_id,
					"k_ele"     => [

					],
					"r_ele"     => [

					],
					"sense"     => [

					]
				];

                //kanjis
                $kanjis = DB::connection($this->db_connection)->table('mk_kanjis')
                    ->select('kanji_uid')
                    ->where('entry_uid', '=', $entry->entry_uid)
                    ->get();
                if($kanjis->count() > 0) {
                    foreach($kanjis as $kanji) {
                        $entry_data['k_ele'][] = $this->GetKanji($kanji->kanji_uid);
                    }
                }

                //readings that are not in restrs
				$readings = DB::connection($this->db_connection)->table('mk_readings')
                    ->select('reading_uid')
                    ->where('entry_uid', '=', $entry->entry_uid)
					//->whereRaw('reading_uid NOT IN (SELECT reading_uid from mk_reading_restrs)')
					->whereRaw($this->reading_uids_not_in_restrs)
                    ->get();
                if($readings->count() > 0) {
                    foreach($readings as $reading) {
                        $entry_data['r_ele'][] = $this->GetReading($reading->reading_uid);
                    }
                }

                //senses that are not in mk_stagrs, mk_stagks
				$senses = DB::connection($this->db_connection)->table('mk_senses')
                    ->select('sense_uid')
                    ->where('entry_uid', '=', $entry->entry_uid)
					//->whereRaw('sense_uid NOT IN (SELECT sense_uid from mk_stagrs UNION SELECT sense_uid from mk_stagks)')
					->whereRaw($this->sense_uids_not_in_stagrs)
					->whereRaw($this->sense_uids_not_in_stagks)
                    ->get();
                if($senses->count() > 0) {
                    foreach($senses as $sense) {
                        $entry_data['sense'][] = $this->GetSense($sense->sense_uid);
                    }
                }

                foreach($entry_data['k_ele'] as &$kanji) {
                    $furigana = [];
                    foreach($entry_data['r_ele'] as $reading) {
                        $furigana[] = StringHelpers::tokenizeFurigana($kanji['binraw'], $reading['binraw']);
                    }
                    if(isset($kanji['r_ele'])) {
                        foreach($kanji['r_ele'] as $reading) {
                            $furigana[] = StringHelpers::tokenizeFurigana($kanji['binraw'], $reading['binraw']);
                        }
                    }
                    $kanji['furigana'] = $furigana;
                }

				//Log::info(json_encode($entry_data, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));
				DB::connection($this->db_connection)->table('mk_entries_compact')->insert([
					'entry_uid' => $entry_data['entry_uid'],
					'entry' =>  json_encode($entry_data, JSON_UNESCAPED_UNICODE)
				]);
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
		$selected_readings =  DB::connection($this->db_connection)->table('mk_reading_restrs')
			->select('mk_reading_restrs.reading_uid')
			->where('mk_reading_restrs.kanji_uid', '=', $kanji_uid)
			->get();
		foreach($selected_readings as $selected_reading) {
			$kanji['r_ele'][] = $this->GetReading($selected_reading->reading_uid);
		}

		//restricted senses
		$selected_senses =  DB::connection($this->db_connection)->table('mk_stagks')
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

        $stagrs_ids = DB::connection($this->db_connection)->table('mk_stagrs')->select('sense_uid')->where('reading_uid', '=', $reading_uid)->get();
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

		$fields = DB::connection($this->db_connection)->table('mk_fields')->select('binary_raw')->where('mk_fields.sense_uid', '=', $sense_uid)->get();
		foreach($fields as $field) {
            $sense['field'][] = $field->binary_raw;
        }

		$poses = DB::connection($this->db_connection)->table('mk_poses')->select('binary_raw')->where('mk_poses.sense_uid', '=', $sense_uid)->get();
		foreach($poses as $pos) {
            $sense['pos'][] = $pos->binary_raw;
        }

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

		if($get_xrefs) {
			$xrefs = DB::connection($this->db_connection)->table('mk_xrefs')
				->select('mk_xrefs.sense_uid', 'mk_xrefs.t_kanji_uid', 'mk_xrefs.t_reading_uid', 'mk_xrefs.t_sense_uid')
				->where('mk_xrefs.sense_uid', '=', $sense_uid)
				->get();
			foreach($xrefs as $xref) {
				$xref_entry_uid = null;
				if($xref->t_sense_uid)
					$xref_entry_uid = DB::connection($this->db_connection)->table('mk_senses')->select('entry_uid')->where('mk_senses.sense_uid', $xref->t_sense_uid)->pluck('entry_uid')[0];
				else if($xref->t_reading_uid)
					$xref_entry_uid = DB::connection($this->db_connection)->table('mk_readings')->select('entry_uid')->where('mk_readings.reading_uid', $xref->t_reading_uid)->pluck('entry_uid')[0];
				else if($xref->t_kanji_uid)
					$xref_entry_uid = DB::connection($this->db_connection)->table('mk_kanjis')->select('entry_uid')->where('mk_kanjis.kanji_uid', $xref->t_kanji_uid)->pluck('entry_uid')[0];
				$xref_data = [
					'entry_uid' => $xref_entry_uid
				];
				if($xref->t_kanji_uid) {
					$xref_data['ke_ele'] = $this->GetKanji($xref->t_kanji_uid, false, false);
				}
				if($xref->t_reading_uid) {
					$xref_data['re_ele'] = $this->GetReading($xref->t_reading_uid, false, false);
				} else {
					//might be a restr associated with this kanji
					$reading = DB::connection($this->db_connection)->table('mk_readings')
						->select('reading_uid')
						//->whereRaw('reading_uid IN (SELECT reading_uid FROM mk_reading_restrs)')
						->whereRaw($this->reading_uids_in_restrs)
						->whereRaw('entry_uid IN (SELECT entry_uid FROM mk_kanjis WHERE kanji_uid=?)', [$xref->t_kanji_uid])
						->first();
					if($reading) {
						$xref_data['re_ele'] = $this->GetReading($reading->reading_uid, false, false);
					} else {
						//no target reading, no restr reading so grab an abitrary reading
						$reading = DB::connection($this->db_connection)->table('mk_readings')
							->select('reading_uid')
							//->whereRaw('reading_uid NOT IN (SELECT reading_uid FROM mk_reading_restrs)')
							->whereRaw($this->reading_uids_not_in_restrs)
							->whereRaw('entry_uid IN (SELECT entry_uid FROM mk_kanjis WHERE kanji_uid=?)', [$xref->t_kanji_uid])
							->first();
						if($reading) {
							$xref_data['re_ele'] = $this->GetReading($reading->reading_uid, false, false);
						}
					}
				}
				if($xref->t_sense_uid) {
					$xref_data['sense'] = $this->GetSense($xref->t_sense_uid, false, false);
				} else {
					if($xref->t_kanji_uid) {
						//might be a stagk associated with this kanji
						$t_sense_data = DB::connection($this->db_connection)->table('mk_senses')
							->select('sense_uid')
							//->whereRaw('sense_uid IN (SELECT sense_uid FROM mk_stagks)')
							->whereRaw($this->sense_uids_in_stagks)
							->whereRaw('entry_uid IN (SELECT entry_uid FROM mk_kanjis WHERE kanji_uid=?)', [$xref->t_kanji_uid])
							->first();
						if($t_sense_data) {
							$xref_data['sense'] = $this->GetSense($t_sense_data->sense_uid, false, false);
						} else {
							//no target sense, no stagk reading so grab an abitrary sense
							$t_sense_data = DB::connection($this->db_connection)->table('mk_senses')
								->select('sense_uid')
								//->whereRaw('sense_uid NOT IN (SELECT sense_uid FROM mk_stagks)')
								->whereRaw($this->sense_uids_not_in_stagks)
								->whereRaw('entry_uid IN (SELECT entry_uid FROM mk_kanjis WHERE kanji_uid=?)', [$xref->t_kanji_uid])
								->first();
							if($t_sense_data) {
								$xref_data['sense'] = $this->GetSense($t_sense_data->sense_uid, false, false);
							}
						}
					} else if($xref->t_reading_uid){
						//might be a stagk associated with this kanji
						$t_sense_data = DB::connection($this->db_connection)->table('mk_senses')
							->select('sense_uid')
							//->whereRaw('sense_uid IN (SELECT sense_uid FROM mk_stagrs)')
							->whereRaw($this->sense_uids_in_stagrs)
							->whereRaw('entry_uid IN (SELECT entry_uid FROM mk_readings WHERE reading_uid=?)', [$xref->t_reading_uid])
							->first();
						if($t_sense_data) {
							$xref_data['sense'] = $this->GetSense($t_sense_data->sense_uid, false, false);
						} else {
							//no target sense, no stagk reading so grab an abitrary sense
							$t_sense_data = DB::connection($this->db_connection)->table('mk_senses')
								->select('sense_uid')
								//->whereRaw('sense_uid NOT IN (SELECT sense_uid FROM mk_stagrs)')
								->whereRaw($this->sense_uids_not_in_stagrs)
								->whereRaw('entry_uid IN (SELECT entry_uid FROM mk_readings WHERE reading_uid=?)', [$xref->t_reading_uid])
								->first();
							if($t_sense_data) {
								$xref_data['sense'] = $this->GetSense($t_sense_data->sense_uid, false, false);
							}
						}
					}
				}
				$sense['xref'][] = $xref_data;
			}
		}

		if($get_ants) {
			$ants = DB::connection($this->db_connection)->table('mk_ants')
				->leftJoin('mk_senses', 'mk_senses.sense_uid', '=', 'mk_ants.t_sense_uid')
				->select('mk_senses.entry_uid', 'mk_ants.sense_uid', 'mk_ants.t_kanji_uid', 'mk_ants.t_reading_uid', 'mk_ants.t_sense_uid')
				->where('mk_ants.sense_uid', '=', $sense_uid)
				->get();
			foreach($ants as $ant) {
				$ant_entry_uid = null;
				if($ant->t_sense_uid)
					$ant_entry_uid = DB::connection($this->db_connection)->table('mk_senses')->select('entry_uid')->where('mk_senses.sense_uid', $ant->t_sense_uid)->pluck('entry_uid')[0];
				else if($ant->t_reading_uid)
					$ant_entry_uid = DB::connection($this->db_connection)->table('mk_readings')->select('entry_uid')->where('mk_readings.reading_uid', $ant->t_reading_uid)->pluck('entry_uid')[0];
				else if($ant->t_kanji_uid)
					$ant_entry_uid = DB::connection($this->db_connection)->table('mk_kanjis')->select('entry_uid')->where('mk_kanjis.kanji_uid', $ant->t_kanji_uid)->pluck('entry_uid')[0];
				$ant_data = [
					'entry_uid' => $ant_entry_uid
				];
				if($ant->t_kanji_uid) {
					$ant_data['ke_ele'] = $this->GetKanji($ant->t_kanji_uid, false, false);
				}
				if($ant->t_reading_uid) {
					$ant_data['re_ele'] = $this->GetReading($ant->t_reading_uid, false, false);
				} else {
					$reading = DB::connection($this->db_connection)->table('mk_readings')
						->select('reading_uid')
						//->whereRaw('reading_uid IN (SELECT reading_uid FROM mk_reading_restrs)')
						->whereRaw($this->reading_uids_in_restrs)
						->whereRaw('entry_uid IN (SELECT entry_uid FROM mk_kanjis WHERE kanji_uid=?)', [$ant->t_kanji_uid])
						->first();
					if($reading) {
						$ant_data['re_ele'] = $this->GetReading($reading->reading_uid, false, false);
					} else {
						//no target reading, so grab an abitrary reading
						$reading = DB::connection($this->db_connection)->table('mk_readings')
							->select('reading_uid')
							//->whereRaw('reading_uid NOT IN (SELECT reading_uid FROM mk_reading_restrs)')
							->whereRaw($this->reading_uids_not_in_restrs)
							->whereRaw('entry_uid IN (SELECT entry_uid FROM mk_kanjis WHERE kanji_uid=?)', [$ant->t_kanji_uid])
							->first();
						if($reading) {
							$ant_data['re_ele'] = $this->GetReading($reading->reading_uid, false, false);
						}
					}
				}
				if($ant->t_sense_uid) {
					$ant_data['sense'] = $this->GetSense($ant->t_sense_uid, false, false);
				} else {
					if($ant->t_kanji_uid) {
						//might be a stagk associated with this kanji
						$t_sense_data = DB::connection($this->db_connection)->table('mk_senses')
							->select('sense_uid')
							//->whereRaw('sense_uid IN (SELECT sense_uid FROM mk_stagks)')
							->whereRaw($this->sense_uids_in_stagks)
							->whereRaw('entry_uid IN (SELECT entry_uid FROM mk_kanjis WHERE kanji_uid=?)', [$ant->t_kanji_uid])
							->first();
						if($t_sense_data) {
							$ant_data['sense'] = $this->GetSense($t_sense_data->sense_uid, false, false);
						} else {
							//no target reading, no restr reading so grab an abitrary reading
							$t_sense_data = DB::connection($this->db_connection)->table('mk_senses')
								->select('sense_uid')
								//->whereRaw('sense_uid NOT IN (SELECT sense_uid FROM mk_stagks)')
								->whereRaw($this->sense_uids_not_in_stagks)
								->whereRaw('entry_uid IN (SELECT entry_uid FROM mk_kanjis WHERE kanji_uid=?)', [$ant->t_kanji_uid])
								->first();
							if($t_sense_data) {
								$ant_data['sense'] = $this->GetSense($t_sense_data->sense_uid, false, false);
							}
						}
					} else if($ant->t_reading_uid){
						//might be a stagk associated with this kanji
						$t_sense_data = DB::connection($this->db_connection)->table('mk_senses')
							->select('sense_uid')
							//->whereRaw('sense_uid IN (SELECT sense_uid FROM mk_stagrs)')
							->whereRaw($this->sense_uids_in_stagrs)
							->whereRaw('entry_uid IN (SELECT entry_uid FROM mk_readings WHERE reading_uid=?)', [$ant->t_reading_uid])
							->first();
						if($t_sense_data) {
							$ant_data['sense'] = $this->GetSense($t_sense_data->sense_uid, false, false);
						} else {
							//no target reading, no restr reading so grab an abitrary reading
							$t_sense_data = DB::connection($this->db_connection)->table('mk_senses')
								->select('sense_uid')
								//->whereRaw('sense_uid NOT IN (SELECT sense_uid FROM mk_stagrs)')
								->whereRaw($this->sense_uids_not_in_stagrs)
								->whereRaw('entry_uid IN (SELECT entry_uid FROM mk_readings WHERE reading_uid=?)', [$ant->t_reading_uid])
								->first();
							if($t_sense_data) {
								$ant_data['sense'] = $this->GetSense($t_sense_data->sense_uid, false, false);
							}
						}
					}
				}

				$sense['ant'][] = $ant_data;
			}
		}

		return $sense;
    }
}
