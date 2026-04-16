<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

class DiffDB extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'manakyun:diffdb';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Testing command for comparing to legacy DB';

    protected $entities;
    protected $postags;

    /**
     * Create a new command instance.
     *
     * @return void
     */
    public function __construct()
    {
        parent::__construct();
    }

    /**
     * Entity ID to raw string
     *
     * @param int $entity_id
     *
     * @return string raw string from DB
     * @throws Error
     */
    public function expand_entity(int $entity_id): string
    {
        foreach($this->entities as $entity) {
            if($entity->id === $entity_id) {
                return $entity->title_raw;
            }
        }

        $this->command->info("Could not expand entity: $entity_id");
        throw new Error("entity {$entity_id} could not be expanded");
    }

    /**
     * Postag ID to raw string
     *
     * @param int $postag_id
     *
     * @return string raw string from DB
     * @throws Error
     */
    public function expand_postag(int $postag_id): string
    {
        foreach($this->postags as $postag) {
            if($postag->id === $postag_id) {
                return $postag->title_raw;
            }
        }

        $this->command->info("Could not expand postag: $postag_id");
        throw new Error("postag {$postag_id} could not be expanded");
    }

    /**
     * Execute the console command.
     *
     * @return int
     */
    public function handle()
    {
        $this->entities = DB::table('mk_entities')->get();
        $this->postags = DB::table('postags')->get();

        //if(!$this->check_kanjis()) return 1;
        //if(!$this->check_readings()) return 1;
        //if(!$this->check_glosses()) return 1;
        //if(!$this->check_stagrs()) return 1;
        //if(!$this->check_stagks()) return 1;
        //if(!$this->check_sense_infos()) return 1;
        //if(!$this->check_xrefs_raw()) return 1;
        //if(!$this->check_xrefs()) return 1;
        //if(!$this->check_ants_raw()) return 1;
        //if(!$this->check_ants()) return 1;
        //if(!$this->check_senses()) return 1;
        //if(!$this->check_kanji_pris()) return 1;
        //if(!$this->check_reading_pris()) return 1;
        //if(!$this->check_kanji_infos()) return 1;
        //if(!$this->check_reading_infos()) return 1;
        //if(!$this->check_restrs()) return 1;
        //if(!$this->check_poses()) return 1;
        //if(!$this->check_fields()) return 1;
        //if(!$this->check_miscs()) return 1;
        //if(!$this->check_dials()) return 1;
        //if(!$this->check_lsources()) return 1;
        $this->info("DB is okay!");
        return Command::SUCCESS;
    }

    protected function check_kanjis(): bool
    {
        $this->info("checking kanjis");
        $take_size = 2000;
        $checked = 0;
        $different = false;
        for($k = 0; $k < 10000; $k++) {
            $confirmed = DB::connection('manakyun_legacy')->table('mk_kanjis')->orderBy('kanji_uid')->skip($k * $take_size)->take($take_size)->get();
            $test = DB::connection('mysql')->table('mk_kanjis')->orderBy('kanji_uid')->skip($k * $take_size)->take($take_size)->get();
            if(count($confirmed) !== count($test)) {
                $this->error('kanji count different!');
                return false;
            }

            for($i = 0; $i < count($confirmed); $i ++) {
                $okanji = $confirmed[$i];
                $tkanji = $test[$i];
                if($okanji->kanji_uid !== $tkanji->kanji_uid) {
                    $this->error('kanji_uid different!');
                    $different = true;
                }
                if($okanji->entry_uid !== $tkanji->entry_uid) {
                    $this->error('entry_uid different!');
                    $different = true;
                }
                if($okanji->binary_raw !== $tkanji->binary_raw) {
                    $this->error('binary_raw different!');
                    $different = true;
                }

                if($different) {
                    $this->info('okanji:');
                    $this->info(print_r($okanji, true));
                    $this->info('tkanji:');
                    $this->info(print_r($tkanji, true));
                    return false;
                }
                $checked++;
            }
            if(count($confirmed) < $take_size) break;
        }
        $this->info("kanjis are okay. checked: $checked");
        return true;
    }

    protected function check_readings(): bool
    {
        $this->info("checking readings");
        $take_size = 2000;
        $checked = 0;
        $different = false;
        for($k = 0; $k < 10000; $k++) {
            $confirmed = DB::connection('manakyun_legacy')->table('mk_readings')->orderBy('reading_uid')->skip($k * $take_size)->take($take_size)->get();
            $test = DB::connection('mysql')->table('mk_readings')->orderBy('reading_uid')->skip($k * $take_size)->take($take_size)->get();

            if(count($confirmed) !== count($test)) {
                $this->error('reading count different!');
                return false;
            }

            for($i = 0; $i < count($confirmed); $i ++) {
                $oreading = $confirmed[$i];
                $treading = $test[$i];
                if($oreading->reading_uid !== $treading->reading_uid) {
                    $this->error('reading_uid different!');
                    $different = true;
                }
                if($oreading->entry_uid !== $treading->entry_uid) {
                    $this->error('entry_uid different!');
                    $different = true;
                }
                if($oreading->binary_raw !== $treading->binary_raw) {
                    $this->error('binary_raw different!');
                    $different = true;
                }
                if($oreading->nokanji !== $treading->no_kanji) {
                    $this->error('binary_raw different!');
                    $different = true;
                }

                if($different) {
                    $this->info('oreading:');
                    $this->info(print_r($oreading, true));
                    $this->info('treading:');
                    $this->info(print_r($treading, true));
                    return false;
                }
                $checked++;
            }
            if(count($confirmed) < $take_size) break;
        }
        $this->info("readings are okay. checked: $checked");
        return true;
    }

    protected function check_glosses(): bool
    {
        $this->info("checking glosses");
        $take_size = 2000;
        $checked = 0;
        $different = false;
        for($k = 0; $k < 10000; $k++) {
            $confirmed = DB::connection('manakyun_legacy')->table('mk_glosses')->orderBy('sense_uid')->orderBy('binary_raw')->skip($k * $take_size)->take($take_size)->get();
            $test = DB::connection('mysql')->table('mk_glosses')->orderBy('sense_uid')->orderBy('binary_raw')->skip($k * $take_size)->take($take_size)->get();

            if(count($confirmed) !== count($test)) {
                $this->error('glosses count different!');
                return false;
            }

            for($i = 0; $i < count($confirmed); $i ++) {
                $ogloss = $confirmed[$i];
                $tgloss = $test[$i];
                if($ogloss->sense_uid !== $tgloss->sense_uid) {
                    $this->error('sense_uid different!');
                    $different = true;
                }
                if($ogloss->binary_raw !== $tgloss->binary_raw) {
                    $this->error('binary_raw different!');
                    $different = true;
                }
                if($ogloss->g_type !== $tgloss->g_type) {
                    $this->error('g_type different!');
                    $different = true;
                }

                if($different) {
                    $this->info('ogloss:');
                    $this->info(print_r($ogloss, true));
                    $this->info('tgloss:');
                    $this->info(print_r($tgloss, true));
                    return 1;
                }
                $checked++;
            }
            if(count($confirmed) < $take_size) break;
        }

        $this->info("glosses are okay. checked: $checked");
        return true;
    }

    protected function check_stagrs(): bool
    {
        $this->info("checking stagrs");
        $take_size = 2000;
        $checked = 0;
        $different = false;
        for($k = 0; $k < 10000; $k++) {
            $confirmed = DB::connection('manakyun_legacy')->table('mk_stagrs')->orderBy('sense_uid')->orderBy('reading_uid')->skip($k * $take_size)->take($take_size)->get();
            $test = DB::connection('mysql')->table('mk_stagrs')->orderBy('sense_uid')->orderBy('reading_uid')->skip($k * $take_size)->take($take_size)->get();

            if(count($confirmed) !== count($test)) {
                $this->error('stagrs count different!');
                return false;
            }

            for($i = 0; $i < count($confirmed); $i ++) {
                $ostagr = $confirmed[$i];
                $tstagr = $test[$i];
                if($ostagr->sense_uid !== $tstagr->sense_uid) {
                    $this->error('sense_uid different!');
                    $different = true;
                }
                if($ostagr->reading_uid !== $tstagr->reading_uid) {
                    $this->error('reading_uid different!');
                    $different = true;
                }

                if($different) {
                    $this->info('ostagr:');
                    $this->info(print_r($ostagr, true));
                    $this->info('tstagr:');
                    $this->info(print_r($tstagr, true));
                    return 1;
                }
                $checked++;
            }
            if(count($confirmed) < $take_size) break;
        }
        $this->info("stagrs are okay. checked: $checked");
        return true;
    }

    protected function check_stagks(): bool
    {
        $this->info("checking stagks");
        $take_size = 2000;
        $checked = 0;
        $different = false;
        for($k = 0; $k < 10000; $k++) {
            $confirmed = DB::connection('manakyun_legacy')->table('mk_stagks')->orderBy('sense_uid')->orderBy('kanji_uid')->skip($k * $take_size)->take($take_size)->get();
            $test = DB::connection('mysql')->table('mk_stagks')->orderBy('sense_uid')->orderBy('kanji_uid')->skip($k * $take_size)->take($take_size)->get();

            if(count($confirmed) !== count($test)) {
                $this->error('stagks count different!');
                return false;
            }

            for($i = 0; $i < count($confirmed); $i ++) {
                $ostagk = $confirmed[$i];
                $tstagk = $test[$i];
                if($ostagk->sense_uid !== $tstagk->sense_uid) {
                    $this->error('sense_uid different!');
                    $different = true;
                }
                if($ostagk->kanji_uid !== $tstagk->kanji_uid) {
                    $this->error('kanji_uid different!');
                    $different = true;
                }

                if($different) {
                    $this->info('ostagk:');
                    $this->info(print_r($ostagk, true));
                    $this->info('tstagk:');
                    $this->info(print_r($tstagk, true));
                    return 1;
                }
                $checked++;
            }
            if(count($confirmed) < $take_size) break;
        }
        $this->info("stagks are okay. checked: $checked");
        return true;
    }

    protected function check_sense_infos(): bool
    {
        $this->info("checking sense infos");
        $take_size = 2000;
        $checked = 0;
        $different = false;
        for($k = 0; $k < 10000; $k++) {
            $confirmed = DB::connection('manakyun_legacy')->table('mk_s_infos')->orderBy('sense_uid')->orderBy('binary_raw')->skip($k * $take_size)->take($take_size)->get();
            $test = DB::connection('mysql')->table('mk_sense_infos')->orderBy('sense_uid')->orderBy('info')->skip($k * $take_size)->take($take_size)->get();

            if(count($confirmed) !== count($test)) {
                $this->error('sense infos count different!');
                return false;
            }

            for($i = 0; $i < count($confirmed); $i ++) {
                $osinfo = $confirmed[$i];
                $tsinfo = $test[$i];
                if($osinfo->sense_uid !== $tsinfo->sense_uid) {
                    $this->error('sense_uid different!');
                    $different = true;
                }
                if($osinfo->binary_raw !== $tsinfo->info) {
                    $this->error('binary_raw different!');
                    $different = true;
                }

                if($different) {
                    $this->info('osinfo:');
                    $this->info(print_r($osinfo, true));
                    $this->info('tsinfo:');
                    $this->info(print_r($tsinfo, true));
                    return 1;
                }
                $checked++;
            }
            if(count($confirmed) < $take_size) break;
        }
        $this->info("sense infos are okay. checked: $checked");
        return true;
    }

    protected function check_xrefs_raw(): bool
    {
        $this->info("checking xref raws");
        $take_size = 2000;
        $checked = 0;
        $different = false;
        for($k = 0; $k < 10000; $k++) {
            $confirmed = DB::connection('manakyun_legacy')->table('mk_xrefs_raw')
                ->orderBy('sense_uid')->orderBy('binary_raw')
                ->skip($k * $take_size)->take($take_size)->get();
            $test = DB::connection('mysql')->table('mk_xrefs_raw')
                ->orderBy('sense_uid')->orderBy('binary_raw')
                ->skip($k * $take_size)->take($take_size)->get();

            if(count($confirmed) !== count($test)) {
                $this->error('xref count different!');
                return false;
            }

            for($i = 0; $i < count($confirmed); $i ++) {
                $oxref = $confirmed[$i];
                $txref = $test[$i];
                if($oxref->sense_uid !== $txref->sense_uid) {
                    $this->error('sense_uid different!');
                    $different = true;
                }
                if($oxref->binary_raw !== $txref->binary_raw) {
                    $this->error('binary_raw different!');
                    $different = true;
                }

                if($different) {
                    $this->info('oxref:');
                    $this->info(print_r($oxref, true));
                    $this->info('txref:');
                    $this->info(print_r($txref, true));
                    return 1;
                }
                $checked++;
            }
            if(count($confirmed) < $take_size) break;
        }
        $this->info("xref raws are okay. checked: $checked");
        return true;
    }

    protected function check_xrefs(): bool
    {
        $this->info("checking xrefs");
        $take_size = 2000;
        $checked = 0;
        $different = false;
        for($k = 0; $k < 10000; $k++) {
            $confirmed = DB::connection('manakyun_legacy')->table('mk_xrefs')
                ->orderBy('sense_uid')->orderBy('t_sense_uid')->orderBy('t_kanji_uid')->orderBy('t_reading_uid')
                ->skip($k * $take_size)->take($take_size)->get();
            $test = DB::connection('mysql')->table('mk_xrefs')
                ->orderBy('sense_uid')->orderBy('t_sense_uid')->orderBy('t_kanji_uid')->orderBy('t_reading_uid')
                ->skip($k * $take_size)->take($take_size)->get();

            if(count($confirmed) !== count($test)) {
                $this->error('xref count different!');
                return false;
            }

            for($i = 0; $i < count($confirmed); $i ++) {
                $oxref = $confirmed[$i];
                $txref = $test[$i];
                if($oxref->sense_uid !== $txref->sense_uid) {
                    $this->error('sense_uid different!');
                    $different = true;
                }
                if($oxref->t_sense_uid !== $txref->t_sense_uid) {
                    $this->error('t_sense_uid different!');
                    $different = true;
                }
                if($oxref->t_kanji_uid !== $txref->t_kanji_uid) {
                    $this->error('t_kanji_uid different!');
                    $different = true;
                }
                if($oxref->t_reading_uid !== $txref->t_reading_uid) {
                    $this->error('t_reading_uid different!');
                    $different = true;
                }

                if($different) {
                    $this->info('oxref:');
                    $this->info(print_r($oxref, true));
                    $this->info('txref:');
                    $this->info(print_r($txref, true));
                    return 1;
                }
                $checked++;
            }
            if(count($confirmed) < $take_size) break;
        }
        $this->info("xrefs are okay. checked: $checked");
        return true;
    }

    protected function check_ants_raw(): bool
    {
        $this->info("checking ant raws");
        $take_size = 2000;
        $checked = 0;
        $different = false;
        for($k = 0; $k < 10000; $k++) {
            $confirmed = DB::connection('manakyun_legacy')->table('mk_ants_raw')
                ->orderBy('sense_uid')->orderBy('binary_raw')
                ->skip($k * $take_size)->take($take_size)->get();
            $test = DB::connection('mysql')->table('mk_ants_raw')
                ->orderBy('sense_uid')->orderBy('binary_raw')
                ->skip($k * $take_size)->take($take_size)->get();

            if(count($confirmed) !== count($test)) {
                $this->error('xref count different!');
                return false;
            }

            for($i = 0; $i < count($confirmed); $i ++) {
                $oant = $confirmed[$i];
                $tant = $test[$i];
                if($oant->sense_uid !== $tant->sense_uid) {
                    $this->error('sense_uid different!');
                    $different = true;
                }
                if($oant->binary_raw !== $tant->binary_raw) {
                    $this->error('binary_raw different!');
                    $different = true;
                }

                if($different) {
                    $this->info('oant:');
                    $this->info(print_r($oant, true));
                    $this->info('tant:');
                    $this->info(print_r($tant, true));
                    return 1;
                }
                $checked++;
            }
            if(count($confirmed) < $take_size) break;
        }
        $this->info("ant raws are okay. checked: $checked");
        return true;
    }

    protected function check_ants(): bool
    {
        $this->info("checking ants");
        $take_size = 2000;
        $checked = 0;
        $different = false;
        for($k = 0; $k < 10000; $k++) {
            $confirmed = DB::connection('manakyun_legacy')->table('mk_ants')
                ->orderBy('sense_uid')->orderBy('t_sense_uid')->orderBy('t_kanji_uid')->orderBy('t_reading_uid')
                ->skip($k * $take_size)->take($take_size)->get();
            $test = DB::connection('mysql')->table('mk_ants')
                ->orderBy('sense_uid')->orderBy('t_sense_uid')->orderBy('t_kanji_uid')->orderBy('t_reading_uid')
                ->skip($k * $take_size)->take($take_size)->get();

            if(count($confirmed) !== count($test)) {
                $this->error('xref count different!');
                return false;
            }

            for($i = 0; $i < count($confirmed); $i ++) {
                $oant = $confirmed[$i];
                $tant = $test[$i];
                if($oant->sense_uid !== $tant->sense_uid) {
                    $this->error('sense_uid different!');
                    $different = true;
                }
                if($oant->t_sense_uid !== $tant->t_sense_uid) {
                    $this->error('t_sense_uid different!');
                    $different = true;
                }
                if($oant->t_kanji_uid !== $tant->t_kanji_uid) {
                    $this->error('t_kanji_uid different!');
                    $different = true;
                }
                if($oant->t_reading_uid !== $tant->t_reading_uid) {
                    $this->error('t_reading_uid different!');
                    $different = true;
                }

                if($different) {
                    $this->info('oant:');
                    $this->info(print_r($oant, true));
                    $this->info('tant:');
                    $this->info(print_r($tant, true));
                    return 1;
                }
                $checked++;
            }
            if(count($confirmed) < $take_size) break;
        }
        $this->info("ants are okay. checked: $checked");
        return true;
    }

    protected function check_senses(): bool
    {
        $this->info("checking senses");
        $take_size = 2000;
        $checked = 0;
        $different = false;
        for($k = 0; $k < 10000; $k++) {
            $confirmed = DB::connection('manakyun_legacy')->table('mk_senses')
                ->orderBy('sense_uid')->orderBy('entry_uid')->orderBy('sense_index')
                ->skip($k * $take_size)->take($take_size)->get();
            $test = DB::connection('mysql')->table('mk_senses')
                ->orderBy('sense_uid')->orderBy('entry_uid')->orderBy('sense_index')
                ->skip($k * $take_size)->take($take_size)->get();

            if(count($confirmed) !== count($test)) {
                $this->error('sense count different!');
                return false;
            }

            for($i = 0; $i < count($confirmed); $i ++) {
                $osense = $confirmed[$i];
                $tsense = $test[$i];
                if($osense->sense_uid !== $tsense->sense_uid) {
                    $this->error('sense_uid different!');
                    $different = true;
                }
                if($osense->entry_uid !== $tsense->entry_uid) {
                    $this->error('entry_uid different!');
                    $different = true;
                }
                if($osense->sense_index !== $tsense->sense_index) {
                    $this->error('sense_index different!');
                    $different = true;
                }

                if($different) {
                    $this->info('osense:');
                    $this->info(print_r($osense, true));
                    $this->info('tsense:');
                    $this->info(print_r($tsense, true));
                    return 1;
                }
                $checked++;
            }
            if(count($confirmed) < $take_size) break;
        }
        $this->info("senses are okay. checked: $checked");
        return true;
    }

    protected function check_kanji_pris(): bool
    {
        $this->info("checking kanji pris");
        $take_size = 2000;
        $checked = 0;
        $different = false;
        for($k = 0; $k < 10000; $k++) {
            $confirmed = DB::connection('manakyun_legacy')->table('mk_k_pris')->orderBy('kanji_uid')->orderBy('binary_raw')->skip($k * $take_size)->take($take_size)->get();
            $test = DB::connection('mysql')->table('mk_kanji_pris')->orderBy('kanji_uid')->orderBy('binary_raw')->skip($k * $take_size)->take($take_size)->get();
            if(count($confirmed) !== count($test)) {
                $this->error('kanji pris count different!');
                return false;
            }

            for($i = 0; $i < count($confirmed); $i ++) {
                $okanjipri = $confirmed[$i];
                $tkanjipri = $test[$i];
                if($okanjipri->kanji_uid !== $tkanjipri->kanji_uid) {
                    $this->error('kanji_uid different!');
                    $different = true;
                }
                if($okanjipri->binary_raw !== $tkanjipri->binary_raw) {
                    $this->error('binary_raw different!');
                    $different = true;
                }

                if($different) {
                    $this->info('okanjipri:');
                    $this->info(print_r($okanjipri, true));
                    $this->info('tkanjipri:');
                    $this->info(print_r($tkanjipri, true));
                    return false;
                }
                $checked++;
            }
            if(count($confirmed) < $take_size) break;
        }
        $this->info("kanji pris are okay. checked: $checked");
        return true;
    }

    protected function check_reading_pris(): bool
    {
        $this->info("checking reading pris");
        $take_size = 2000;
        $checked = 0;
        $different = false;
        for($k = 0; $k < 10000; $k++) {
            $confirmed = DB::connection('manakyun_legacy')->table('mk_r_pris')->orderBy('reading_uid')->orderBy('binary_raw')->skip($k * $take_size)->take($take_size)->get();
            $test = DB::connection('mysql')->table('mk_reading_pris')->orderBy('reading_uid')->orderBy('binary_raw')->skip($k * $take_size)->take($take_size)->get();
            if(count($confirmed) !== count($test)) {
                $this->error('kanji pris count different!');
                return false;
            }

            for($i = 0; $i < count($confirmed); $i ++) {
                $oreadingpri = $confirmed[$i];
                $treadingpri = $test[$i];
                if($oreadingpri->reading_uid !== $treadingpri->reading_uid) {
                    $this->error('reading_uid different!');
                    $different = true;
                }
                if($oreadingpri->binary_raw !== $treadingpri->binary_raw) {
                    $this->error('binary_raw different!');
                    $different = true;
                }

                if($different) {
                    $this->info('oreadingpri:');
                    $this->info(print_r($oreadingpri, true));
                    $this->info('treadingpri:');
                    $this->info(print_r($treadingpri, true));
                    return false;
                }
                $checked++;
            }
            if(count($confirmed) < $take_size) break;
        }
        $this->info("reading pris are okay. checked: $checked");
        return true;
    }

    protected function check_kanji_infos(): bool
    {
        $this->info("checking kanji infos");
        $take_size = 2000;
        $checked = 0;
        $different = false;
        for($k = 0; $k < 10000; $k++) {
            $confirmed = DB::connection('manakyun_legacy')->table('mk_k_infos')->orderBy('kanji_uid')->orderBy('binary_raw')->skip($k * $take_size)->take($take_size)->get();
            $test = DB::connection('mysql')->table('mk_kanji_infos')->orderBy('kanji_uid')->orderBy('binary_raw')->skip($k * $take_size)->take($take_size)->get();
            if(count($confirmed) !== count($test)) {
                $this->error('kanji infos count different!');
                return false;
            }

            for($i = 0; $i < count($confirmed); $i ++) {
                $okanjiinfo = $confirmed[$i];
                $tkanjiinfo = $test[$i];
                if($okanjiinfo->kanji_uid !== $tkanjiinfo->kanji_uid) {
                    $this->error('kanji_uid different!');
                    $different = true;
                }
                if($okanjiinfo->binary_raw !== $tkanjiinfo->binary_raw) {
                    $this->error('binary_raw different!');
                    $different = true;
                }

                if($different) {
                    $this->info('okanjiinfo:');
                    $this->info(print_r($okanjiinfo, true));
                    $this->info('tkanjiinfo:');
                    $this->info(print_r($tkanjiinfo, true));
                    return false;
                }
                $checked++;
            }
            if(count($confirmed) < $take_size) break;
        }
        $this->info("kanji infos are okay. checked: $checked");
        return true;
    }

    protected function check_reading_infos(): bool
    {
        $this->info("checking readings infos");
        $take_size = 2000;
        $checked = 0;
        $different = false;
        for($k = 0; $k < 10000; $k++) {
            $confirmed = DB::connection('manakyun_legacy')->table('mk_r_infos')->orderBy('reading_uid')->orderBy('binary_raw')->skip($k * $take_size)->take($take_size)->get();
            $test = DB::connection('mysql')->table('mk_reading_infos')->orderBy('reading_uid')->orderBy('binary_raw')->skip($k * $take_size)->take($take_size)->get();
            if(count($confirmed) !== count($test)) {
                $this->error('reading infos count different!');
                return false;
            }

            for($i = 0; $i < count($confirmed); $i ++) {
                $oreadinginfo = $confirmed[$i];
                $treadinginfo = $test[$i];
                if($oreadinginfo->reading_uid !== $treadinginfo->reading_uid) {
                    $this->error('reading_uid different!');
                    $different = true;
                }
                if($oreadinginfo->binary_raw !== $treadinginfo->binary_raw) {
                    $this->error('binary_raw different!');
                    $different = true;
                }

                if($different) {
                    $this->info('oreadinginfo:');
                    $this->info(print_r($oreadinginfo, true));
                    $this->info('treadinginfo:');
                    $this->info(print_r($treadinginfo, true));
                    return false;
                }
                $checked++;
            }
            if(count($confirmed) < $take_size) break;
        }
        $this->info("reading infos are okay. checked: $checked");
        return true;
    }

    protected function check_restrs(): bool
    {
        $this->info("checking restrs");
        $take_size = 2000;
        $checked = 0;
        $different = false;
        for($k = 0; $k < 10000; $k++) {
            $confirmed = DB::connection('manakyun_legacy')->table('mk_restrs')->orderBy('reading_uid')->orderBy('kanji_uid')->skip($k * $take_size)->take($take_size)->get();
            $test = DB::connection('mysql')->table('mk_reading_restrs')->orderBy('reading_uid')->orderBy('kanji_uid')->skip($k * $take_size)->take($take_size)->get();
            if(count($confirmed) !== count($test)) {
                $this->error('reading restrs count different!');
                return false;
            }

            for($i = 0; $i < count($confirmed); $i ++) {
                $oreadingrestr = $confirmed[$i];
                $treadingrestr = $test[$i];
                if($oreadingrestr->reading_uid !== $treadingrestr->reading_uid) {
                    $this->error('reading_uid different!');
                    $different = true;
                }
                if($oreadingrestr->kanji_uid !== $treadingrestr->kanji_uid) {
                    $this->error('kanji_uid different!');
                    $different = true;
                }

                if($different) {
                    $this->info('oreadingrestr:');
                    $this->info(print_r($oreadingrestr, true));
                    $this->info('treadingrestr:');
                    $this->info(print_r($treadingrestr, true));
                    return false;
                }
                $checked++;
            }
            if(count($confirmed) < $take_size) break;
        }
        $this->info("reading restrs are okay. checked: $checked");
        return true;
    }

    protected function check_poses(): bool
    {
        $this->info("checking poses");
        $take_size = 2000;
        $checked = 0;
        $different = false;
        for($k = 0; $k < 10000; $k++) {
            $confirmed = DB::connection('manakyun_legacy')->table('mk_poses')->orderBy('sense_uid')->orderBy('binary_raw')->skip($k * $take_size)->take($take_size)->get();
            $test = DB::connection('mysql')->table('mk_poses')->orderBy('sense_uid')->orderBy('binary_raw')->skip($k * $take_size)->take($take_size)->get();
            if(count($confirmed) !== count($test)) {
                $this->error('poses count different!');
                return false;
            }

            for($i = 0; $i < count($confirmed); $i ++) {
                $opos = $confirmed[$i];
                $tpos = $test[$i];
                if($opos->sense_uid !== $tpos->sense_uid) {
                    $this->error('sense_uid different!');
                    $different = true;
                }
                if($opos->binary_raw !== $tpos->binary_raw) {
                    $this->error('binary_raw different!');
                    $different = true;
                }

                if($different) {
                    $this->info('opos:');
                    $this->info(print_r($opos, true));
                    $this->info('tpos:');
                    $this->info(print_r($tpos, true));
                    return false;
                }
                $checked++;
            }
            if(count($confirmed) < $take_size) break;
        }
        $this->info("poses are okay. checked: $checked");
        return true;
    }

    protected function check_fields(): bool
    {
        $this->info("checking fields");
        $take_size = 2000;
        $checked = 0;
        $different = false;
        for($k = 0; $k < 10000; $k++) {
            $confirmed = DB::connection('manakyun_legacy')->table('mk_fields')->orderBy('sense_uid')->orderBy('binary_raw')->skip($k * $take_size)->take($take_size)->get();
            $test = DB::connection('mysql')->table('mk_fields')->orderBy('sense_uid')->orderBy('binary_raw')->skip($k * $take_size)->take($take_size)->get();
            if(count($confirmed) !== count($test)) {
                $this->error('fields count different!');
                return false;
            }

            for($i = 0; $i < count($confirmed); $i ++) {
                $ofield = $confirmed[$i];
                $tfield = $test[$i];
                if($ofield->sense_uid !== $tfield->sense_uid) {
                    $this->error('sense_uid different!');
                    $different = true;
                }
                if($ofield->binary_raw !== $tfield->binary_raw) {
                    $this->error('binary_raw different!');
                    $different = true;
                }

                if($different) {
                    $this->info('ofield:');
                    $this->info(print_r($ofield, true));
                    $this->info('tfield:');
                    $this->info(print_r($tfield, true));
                    return false;
                }
                $checked++;
            }
            if(count($confirmed) < $take_size) break;
        }
        $this->info("fields are okay. checked: $checked");
        return true;
    }

    protected function check_miscs(): bool
    {
        $this->info("checking miscs");
        $take_size = 2000;
        $checked = 0;
        $different = false;
        for($k = 0; $k < 10000; $k++) {
            $confirmed = DB::connection('manakyun_legacy')->table('mk_miscs')->orderBy('sense_uid')->orderBy('binary_raw')->skip($k * $take_size)->take($take_size)->get();
            $test = DB::connection('mysql')->table('mk_miscs')->orderBy('sense_uid')->orderBy('binary_raw')->skip($k * $take_size)->take($take_size)->get();
            if(count($confirmed) !== count($test)) {
                $this->error('miscs count different!');
                return false;
            }

            for($i = 0; $i < count($confirmed); $i ++) {
                $omisc = $confirmed[$i];
                $tmisc = $test[$i];
                if($omisc->sense_uid !== $tmisc->sense_uid) {
                    $this->error('sense_uid different!');
                    $different = true;
                }
                if($omisc->binary_raw !== $tmisc->binary_raw) {
                    $this->error('binary_raw different!');
                    $different = true;
                }

                if($different) {
                    $this->info('omisc:');
                    $this->info(print_r($omisc, true));
                    $this->info('tmisc:');
                    $this->info(print_r($tmisc, true));
                    return false;
                }
                $checked++;
            }
            if(count($confirmed) < $take_size) break;
        }
        $this->info("miscs are okay. checked: $checked");
        return true;
    }

    protected function check_dials(): bool
    {
        $this->info("checking dials");
        $take_size = 2000;
        $checked = 0;
        $different = false;
        for($k = 0; $k < 10000; $k++) {
            $confirmed = DB::connection('manakyun_legacy')->table('mk_dials')->orderBy('sense_uid')->orderBy('binary_raw')->skip($k * $take_size)->take($take_size)->get();
            $test = DB::connection('mysql')->table('mk_dials')->orderBy('sense_uid')->orderBy('binary_raw')->skip($k * $take_size)->take($take_size)->get();
            if(count($confirmed) !== count($test)) {
                $this->error('dials count different!');
                return false;
            }

            for($i = 0; $i < count($confirmed); $i ++) {
                $odial = $confirmed[$i];
                $tdial = $test[$i];
                if($odial->sense_uid !== $tdial->sense_uid) {
                    $this->error('sense_uid different!');
                    $different = true;
                }
                if($odial->binary_raw !== $tdial->binary_raw) {
                    $this->error('binary_raw different!');
                    $different = true;
                }

                if($different) {
                    $this->info('odial:');
                    $this->info(print_r($odial, true));
                    $this->info('tdial:');
                    $this->info(print_r($tdial, true));
                    return false;
                }
                $checked++;
            }
            if(count($confirmed) < $take_size) break;
        }
        $this->info("dials are okay. checked: $checked");
        return true;
    }

    protected function check_lsources(): bool
    {
        $this->info("checking lsources");
        $take_size = 2000;
        $checked = 0;
        $different = false;
        for($k = 0; $k < 10000; $k++) {
            $confirmed = DB::connection('manakyun_legacy')->table('mk_lsources')
                ->orderBy('sense_uid')->orderBy('binary_raw')->orderBy('lang')->orderBy('type')
                ->skip($k * $take_size)->take($take_size)->get();
            $test = DB::connection('mysql')->table('mk_lsources')
                ->orderBy('sense_uid')->orderBy('binary_raw')->orderBy('lang')->orderBy('type')
                ->skip($k * $take_size)->take($take_size)->get();
            if(count($confirmed) !== count($test)) {
                $this->error('lsources count different!');
                return false;
            }

            for($i = 0; $i < count($confirmed); $i ++) {
                $olsource = $confirmed[$i];
                $tlsource = $test[$i];
                if($olsource->sense_uid !== $tlsource->sense_uid) {
                    $this->error('sense_uid different!');
                    $different = true;
                }
                if($olsource->binary_raw !== $tlsource->binary_raw) {
                    $this->error('binary_raw different!');
                    $different = true;
                }
                if($olsource->lang !== $tlsource->lang) {
                    $this->error('lang different!');
                    $different = true;
                }
                if($olsource->type !== $tlsource->type) {
                    $this->error('type different!');
                    $different = true;
                }
                if(( empty($olsource->wasei) ? 0 : 1 ) !== $tlsource->wasei) {
                    $this->error('wasei different!');
                    $different = true;
                }

                if($different) {
                    $this->info('olsource:');
                    $this->info(print_r($olsource, true));
                    $this->info('tlsource:');
                    $this->info(print_r($tlsource, true));
                    return false;
                }
                $checked++;
            }
            if(count($confirmed) < $take_size) break;
        }
        $this->info("lsources are okay. checked: $checked");
        return true;
    }
}
