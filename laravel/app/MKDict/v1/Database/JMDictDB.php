<?php

namespace App\MKDict\v1\Database;

use App\MKDict\Database\JMDictDBInterface;
use App\MKDict\Database\DBConnection;
use App\MKDict\Database\DBError;
use App\MKDict\Database\JMDictEntity;
use App\MKDict\Security\Security;
use App\MKDict\Exception\EntityCodeNotFound;

use App\MKDict\v1\Database\JMDictEntry;
use App\MKDict\v1\Database\JMDictKanjiElement;
use App\MKDict\v1\Database\JMDictReadingElement;
use App\MKDict\v1\Database\JMDictSenseElement;
use App\MKDict\v1\Database\JMDictStringElement;
use App\MKDict\v1\Database\JMDictElementList;

use Illuminate\Support\Facades\DB;
use Illuminate\Console\Command;

use App\Traits\HasPriorities;

/**
 * A heavy-weight buffered DB layer for the JMDict version 1
 *
 * @author Taylor B <taylorbrontario@riseup.net>
 *
 * @todo flattened id arrays need to be typified
 * @todo default args for functions are a little messy
 */
class JMDictDB implements JMDictDBInterface
{
    use HasPriorities;

    protected $uid_counter;

    //the data buffers
    protected $entry_buffer;
    protected $kanji_buffer;
    protected $kanji_info_buffer;
    protected $kanji_pri_buffer;
    protected $reading_buffer;
    protected $sense_buffer;
    protected $reading_info_buffer;
    protected $reading_pri_buffer;
    protected $reading_restr_buffer;
    protected $gloss_buffer;
    protected $dial_buffer;
    protected $pos_buffer;
    protected $field_buffer;
    protected $misc_buffer;
    protected $sense_info_buffer;
    protected $sense_lsources_buffer;
    protected $sense_ants_buffer;
    protected $sense_xrefs_buffer;
    protected $stagrs_buffer;
    protected $stagks_buffer;
    protected $entities;

    /** @var Command The Laravel command if needed */
    protected $command;

    /**
     * Constructor
     *
     */
    public function __construct(Command $lcommand)
    {
        $this->uid_counter = 0;

        $this->entry_buffer = array();
        $this->kanji_buffer = array();
        $this->kanji_info_buffer = array();
        $this->kanji_pri_buffer = array();
        $this->reading_buffer = array();
        $this->sense_buffer = array();
        $this->reading_info_buffer = array();
        $this->reading_pri_buffer = array();
        $this->reading_restr_buffer = array();
        $this->gloss_buffer = array();
        $this->dial_buffer = array();
        $this->pos_buffer = array();
        $this->field_buffer = array();
        $this->misc_buffer = array();
        $this->sense_info_buffer = array();
        $this->sense_lsources_buffer = array();
        $this->sense_ants_buffer = array();
        $this->sense_xrefs_buffer = array();
        $this->stagrs_buffer = array();
        $this->stagks_buffer = array();
        $this->reference_type_buffer = array(
           'mk_ants' => array(),
           'mk_xrefs' => array()
        );

        $this->entities = DB::connection(config('jmdict_db_connection'))->table('mk_entities')->get();
        $this->postags = DB::connection(config('jmdict_db_connection'))->table('postags')->get();
        $this->command = $lcommand;
    }

    /**
     * Get the mk_entitity ID (from the DB) given the JMDict entitiy code (from the XML)
     *
     * @param string $entity_code
     *
     * @return int
     * @throws EntityCodeNotFound If an ID for the JMDict entity could not be found
     */
    public function get_entityId(string $entity_code)
    {
        //$this->command->info($entity_code);
        foreach($this->entities as $entity) {
            if(strcmp($entity->title_raw, $entity_code) == 0) {
                return $entity->id;
            }
        }

        throw new EntityCodeNotFound("{$entity_code} was not found in the mk_entities table.");
    }

    /**
     * Get the POS tag ID (from the DB) given the JMDict entitiy code (from the XML)
     *
     * @param string $entity_code
     *
     * @return int
     * @throws EntityCodeNotFound If an ID for the JMDict entity could not be found
     */
    public function get_postagId(string $entity_code)
    {
        //$this->command->info($entity_code);
        foreach($this->postags as $postag) {
            if(strcmp($postag->title_raw, $entity_code) == 0) {
                return $postag->id;
            }
        }
        throw new EntityCodeNotFound("{$entity_code} was not found in the postag table.");
    }

    /**
     * Get entries from database given a list of sequence ids
     *
     * @param string $sequence_ids_flat
     * @param int $version_id
     * @param string $fetch_style
     * @param string $order_by
     * @param array $fields
     *
     * @return array
     */
    public function get_entries(string $sequence_ids_flat, int $version_id = 0)
    {
        $entries = DB::connection(config('jmdict_db_connection'))->table('mk_entries')->select('entry_uid', 'sequence_id')->whereIn('sequence_id', $sequence_ids_flat)->orderBy('entry_uid');
        return $entries->get();
        /*
        global $config;

        $this->db_conn->prepare("SELECT entry_uid, sequence_id FROM ".$config['table_entries']." WHERE sequence_id IN($sequence_ids_flat) AND ".$this->db_conn->version_check()." ORDER BY entry_uid;");
        $this->db_conn->bindValue(":version_added_id", $this->version_id, \PDO::PARAM_INT);
        $this->db_conn->bindValue(":version_removed_id", $this->version_id, \PDO::PARAM_INT);
        $this->db_conn->execute();
        return $this->db_conn->fetchAll(\PDO::FETCH_ASSOC);
        */
    }

    /**
     * Get sequence ids that are present in the DB but not in the passed argument list (these are called expired sequence ids)
     *
     * @param string $ids_values_flat
     *
     * @return array
     */
    public function get_absent_entry_uids(string $sequence_ids_flat)
    {
        $entries = DB::connection(config('jmdict_db_connection'))->table('mk_entries')->select('entry_uid', 'sequence_id')->whereNotIn('sequence_id', $sequence_ids_flat)->orderBy('entry_uid');
        return $entries->get();
        /*
        global $config;

        $this->db_conn->prepare("SELECT sequence_id, entry_uid FROM ".$config['table_entries']." WHERE sequence_id NOT IN($sequence_ids_flat) AND ".$this->db_conn->version_check().";");
        $this->db_conn->bindValue(":version_removed_id", $this->version_id, \PDO::PARAM_INT);
        $this->db_conn->bindValue(":version_added_id", $this->version_id, \PDO::PARAM_INT);
        $this->db_conn->execute();
        return $this->db_conn->fetchAll(\PDO::FETCH_ASSOC);
        */
    }

    /**
     * Get the global uid counter, optionally incremented (bad design, but too late to change)
     *
     * @param bool $increment
     * @return int The uid counter or false upon failure
     */
    public function get_uid(bool $increment = true)
    {
         //global $config;

        if($this->uid_counter == 0)
        {
            //$this->db_conn->query("SELECT key_value, value FROM ".$config['table_meta']." WHERE key_value='uid_counter';");
            //$results = $this->db_conn->fetch(\PDO::FETCH_ASSOC);
            $results = DB::connection(config('jmdict_db_connection'))->table('mk_meta')->select('key_value', 'value')->where('key_value', 'uid_counter')->get();

            if(empty($results))
            {
               return false;
            }

            $this->uid_counter = intval($results[0]->value);
        }

        if($increment)
        {
            ++$this->uid_counter;
        }

        return $this->uid_counter;
    }

    /**
     * Set the global uid counter
     *
     * @return void
     */
    public function update_uid_counter()
    {
        $value = $this->get_uid(false);

        DB::connection(config('jmdict_db_connection'))->table('mk_meta')->where('key_value', 'uid_counter')->update([
            'value' => $value
        ]);

        /*
        global $config;

        $value = $this->get_uid(false);
        $this->db_conn->prepare("UPDATE ".$config['table_meta']." SET value=:uid_counter WHERE key_value='uid_counter';");
        $this->db_conn->bindValue(":uid_counter", strval($value), \PDO::PARAM_STR);
        $this->db_conn->execute();
        */
    }

    /**
     *
     * @global type $config
     * @param int $sequence_id
     * @return boolean|boolCheck if sequence id exists
     *
     * @param int $sequence_id
     * @return bool
     */
    public function sequence_id_exists(int $sequence_id)
    {
        $results = DB::connection(config('jmdict_db_connection'))->table('mk_entries')->where('sequence_id', $sequence_id)->get();
        return count($results) > 0;

        /*
        global $config;

        $this->db_conn->prepare("SELECT * FROM ".$config['table_entries']." WHERE sequence_id=:sequence_id LIMIT 1;");
        $this->db_conn->bindValue(':sequence_id', $sequence_id, \PDO::PARAM_INT);
        $this->db_conn->execute();

        $result = $this->db_conn->fetch(\PDO::FETCH_ASSOC);
        if(empty($result))
        {
            return false;
        }

        return true;
        */
    }

    /**
     * Write all outstanding buffers to the db
     *
     * @param bool $reference_type_only
     *
     * @return void
     */
    public function write_all_buffers(bool $reference_type_only = false)
    {
        if(!$reference_type_only)
        {
            if(!empty($this->entry_buffer))
            {
                $this->write_entries();
                $this->entry_buffer = array();
            }

            if(!empty($this->kanji_buffer))
            {
                $this->write_kanjis();
                $this->kanji_buffer = array();
            }

            if(!empty($this->kanji_info_buffer))
            {
                $this->write_kanji_infos();
                $this->kanji_info_buffer = array();
            }

            if(!empty($this->kanji_pri_buffer))
            {
                $this->write_kanji_pris();
                $this->kanji_pri_buffer = array();
            }

            if(!empty($this->sense_buffer))
            {
                $this->write_senses();
                $this->sense_buffer = array();
            }

            if(!empty($this->reading_buffer))
            {
                $this->write_readings();
                $this->reading_buffer = array();
            }

            if(!empty($this->reading_info_buffer))
            {
                $this->write_reading_infos();
                $this->reading_info_buffer = array();
            }

            if(!empty($this->reading_pri_buffer))
            {
                $this->write_reading_pris();
                $this->reading_pri_buffer = array();
            }

            if(!empty($this->reading_restr_buffer))
            {
                $this->write_restrs();
                $this->reading_restr_buffer = array();
            }

            if(!empty($this->gloss_buffer))
            {
                $this->write_glosses();
                $this->gloss_buffer = array();
            }

            if(!empty($this->dial_buffer))
            {
                $this->write_dials();
                $this->dial_buffer = array();
            }

            if(!empty($this->pos_buffer))
            {
                $this->write_poses();
                $this->pos_buffer = array();
            }

            if(!empty($this->field_buffer))
            {
                $this->write_fields();
                $this->field_buffer = array();
            }

            if(!empty($this->misc_buffer))
            {
                $this->write_miscs();
                $this->misc_buffer = array();
            }

            if(!empty($this->sense_info_buffer))
            {
                $this->write_sense_infos();
                $this->sense_info_buffer = array();
            }

            if(!empty($this->sense_lsources_buffer))
            {
                $this->write_sense_lsources();
                $this->sense_lsources_buffer = array();
            }

            if(!empty($this->sense_ants_buffer))
            {
                $this->write_sense_ants();
                $this->sense_ants_buffer = array();
            }

            if(!empty($this->sense_xrefs_buffer))
            {
                $this->write_sense_xrefs();
                $this->sense_xrefs_buffer = array();
            }

            if(!empty($this->stagrs_buffer))
            {
                $this->write_stagrs();
                $this->stagrs_buffer = array();
            }

            if(!empty($this->stagks_buffer))
            {
                $this->write_stagks();
                $this->stagks_buffer = array();
            }
        }
        else
        {
            if(!empty($this->reference_type_buffer['mk_ants']))
            {
                $this->write_ants();
                $this->reference_type_buffer['mk_ants'] = array();
            }

            if(!empty($this->reference_type_buffer['mk_xrefs']))
            {
                $this->write_xrefs();
                $this->reference_type_buffer['mk_xrefs'] = array();
            }
        }
    }

    /**
     * Write outstanding restrs to the db
     *
     * @return void
     */
    protected function write_restrs()
    {
        DB::connection(config('jmdict_db_connection'))->table('mk_reading_restrs')->insert($this->reading_restr_buffer);
        $this->reading_restr_buffer = array();

        /*
        global $config;

        $size = count($this->reading_restr_buffer);
        $values = str_repeat("(?,?), ", $size-1) . "(?,?) ";
        $this->db_conn->prepare("INSERT INTO ".$config['table_reading_restrs']." VALUES $values;");
        $index = 0;
        foreach($this->reading_restr_buffer as $restr)
        {
            $this->db_conn->bindValue(++$index, $restr['reading_uid'], \PDO::PARAM_INT); //reading_uid
            $this->db_conn->bindValue(++$index, $restr['kanji_uid'], \PDO::PARAM_INT); //kanji_uid
        }
        $this->db_conn->execute();
        */
    }

    /**
     * Write outstanding kanjis to the db
     *
     * @return void
     */
    protected function write_kanjis()
    {
        /*
        foreach($this->kanji_buffer as &$kanji) {
            $kanji = [
                'entry_uid' => $kanji['entry_uid'],
                'kanji_uid' => $kanji['kanji_uid'],
                'binary_raw' => $kanji['binary_raw'],
                'binary_normalized' => $kanji['binary_normalized'],
                'binary_reduced' => $kanji['binary_reduced']
            ];
        }
        */
        DB::connection(config('jmdict_db_connection'))->table('mk_kanjis')->insert($this->kanji_buffer);
        $this->kanji_buffer = array();

        /*
        global $config;

        $size = count($this->kanji_buffer);
        $values = str_repeat("(?,?,?,?,?,?,?,?,?,?,?,?), ", $size-1) . "(?,?,?,?,?,?,?,?,?,?,?,?) ";
        $this->db_conn->prepare("INSERT INTO ".$config['table_kanjis']." VALUES $values;");
        $index = 0;
        foreach($this->kanji_buffer as $kanji)
        {
            $this->db_conn->bindValue(++$index, $kanji['kanji_uid'], \PDO::PARAM_INT); //kanji_uid
            $this->db_conn->bindValue(++$index, $kanji['entry_uid'], \PDO::PARAM_INT); //entry_uid
            $this->db_conn->bindValue(++$index, $kanji['version_id'], \PDO::PARAM_INT); //version_added_id
            $this->db_conn->bindValue(++$index, isset($kanji['version_removed_id']) ? $kanji['version_removed_id'] : null, \PDO::PARAM_INT); //version_removed_id
            $this->db_conn->bindValue(++$index, $kanji['binary_raw'], \PDO::PARAM_STR);  //binary_raw
            $this->db_conn->bindValue(++$index, $kanji['binary_normalized'], \PDO::PARAM_STR);  //binary_normalized
            $this->db_conn->bindValue(++$index, $kanji['binary_nfd'], \PDO::PARAM_STR); //binary_nfd
            $this->db_conn->bindValue(++$index, $kanji['binary_nfkd'], \PDO::PARAM_STR); //binary_nfkd
            $this->db_conn->bindValue(++$index, $kanji['binary_nfc'], \PDO::PARAM_STR); //binary_nfc
            $this->db_conn->bindValue(++$index, $kanji['binary_nfkc'], \PDO::PARAM_STR); //binary_nfkc
            $this->db_conn->bindValue(++$index, $kanji['binary_nfd_casefolded'], \PDO::PARAM_STR); //binary_nfd_casefold
            $this->db_conn->bindValue(++$index, $kanji['binary_nfkd_casefolded'], \PDO::PARAM_STR); //binary_nfkd_casefold
        }
        $this->db_conn->execute();
        $this->kanji_buffer = array();
        */
    }

    /**
     * Write outstanding kanji infos to the db
     *
     * @return void
     */
    protected function write_kanji_infos()
    {
        /*
        foreach($this->kanji_info_buffer as &$info) {
            $info = [
                'kanji_uid' => $info['kanji_uid'],
                'entity_id' => $this->get_entityId($info['binary_raw'])
            ];
        }
        */
        DB::connection(config('jmdict_db_connection'))->table('mk_kanji_infos')->insert($this->kanji_info_buffer);
        $this->kanji_info_buffer = array();

        /*
        global $config;

        $size = count($this->kanji_info_buffer);
        $values = str_repeat("(?,?), ", $size-1) . "(?,?) ";
        $this->db_conn->prepare("INSERT INTO ".$config['table_kanjis_infos']." VALUES $values;");
        $index = 0;
        foreach($this->kanji_info_buffer as $info)
        {
            $this->db_conn->bindValue(++$index, $info['kanji_uid'], \PDO::PARAM_INT); //kanji_uid
            $this->db_conn->bindValue(++$index, $info['binary_raw'], \PDO::PARAM_INT); //binary_raw
        }
        $this->db_conn->execute();
        $this->kanji_info_buffer = array();
        */
    }

    /**
     * Write outstanding kanji pis to the db
     *
     * @return void
     */
    protected function write_kanji_pris()
    {
        DB::connection(config('jmdict_db_connection'))->table('mk_kanji_pris')->insert($this->kanji_pri_buffer);
        $this->kanji_pri_buffer = array();
        /*
        global $config;

        $size = count($this->kanji_pri_buffer);
        $values = str_repeat("(?,?), ", $size-1) . "(?,?) ";
        $this->db_conn->prepare("INSERT INTO ".$config['table_kanjis_pris']." VALUES $values;");
        $index = 0;
        foreach($this->kanji_pri_buffer as $pri)
        {
            $this->db_conn->bindValue(++$index, $pri['kanji_uid'], \PDO::PARAM_INT); //kanji_uid
            $this->db_conn->bindValue(++$index, $pri['binary_raw'], \PDO::PARAM_INT); //binary_raw
        }
        $this->db_conn->execute();
        $this->kanji_pri_buffer = array();
        */
    }

    /**
     * Create a new kanji
     *
     * @param JMDictEntity $kanji
     * @param int $version_id
     *
     * @return int the newly issued kanji uid
     */
    public function new_kanji(JMDictEntity $kanji)
    {
        $kanji_uid = $this->get_uid();
        $kanji_data = array(
            "kanji_uid" => $kanji_uid,
            "entry_uid" => $kanji->entry_uid,
            "binary_raw" => $kanji->binary_raw,
            "binary_normalized" => $kanji->binary_normalized,
            "binary_reduced" => empty($kanji->binary_reduced) ? $kanji->binary_normalized : $kanji->binary_reduced,
        );

        if(!empty($kanji->infos)) {
            foreach($kanji->infos as $info) {
                $this->kanji_info_buffer[] = array(
                    "kanji_uid" => $kanji_uid,
                    "binary_raw" => $info['binary_raw'],
                    "entity_id" => $this->get_entityId($info['binary_raw'])
                );
            }

            if(count($this->kanji_info_buffer) > config('mkdict.element_buffer_size')) {
                $this->write_kanji_infos();
            }
        }

        if(!empty($kanji->pris)) {
            foreach($kanji->pris as $pri) {
                $this->kanji_pri_buffer[] = array(
                    "kanji_uid" => $kanji_uid,
                    "binary_raw" => $pri['binary_raw']
                );
            }

            $kanji_data['priority'] = $this->GetPriorityNumber($kanji->pris);

            if(count($this->kanji_pri_buffer) > config('mkdict.element_buffer_size')) {
                $this->write_kanji_pris();
            }
        }

        $this->kanji_buffer[] = $kanji_data;
        if(count($this->kanji_buffer) > config('mkdict.element_buffer_size'))
        {
            $this->write_kanjis();
        }

        return $kanji_uid;

        /*
        global $config;

        $kanji_uid = $this->get_uid();

        $this->kanji_buffer[] = array(
            "kanji_uid" => $kanji_uid,
            "entry_uid" => $kanji->entry_uid,
            "version_id" => $version_id,
            "binary_raw" => $kanji->binary_raw,
            "binary_normalized" => $kanji->binary_normalized,
            "binary_nfd" => $kanji->binary_nfd,
            "binary_nfkd" => $kanji->binary_nfkd,
            "binary_nfc" => $kanji->binary_nfc,
            "binary_nfkc" => $kanji->binary_nfkc,
            "binary_nfd_casefolded" => $kanji->binary_nfd_casefolded,
            "binary_nfkd_casefolded" => $kanji->binary_nfkd_casefolded,
        );

        if(!empty($kanji->infos))
        {
            foreach($kanji->infos as $info)
            {
                $this->kanji_info_buffer[] = array(
                    "kanji_uid" => $kanji_uid,
                    "binary_raw" => $info['binary_raw']
                );
            }

            if(count($this->kanji_info_buffer) > $config['element_buffer_size'])
            {
                $this->write_kanji_infos();
            }
        }

        if(!empty($kanji->pris))
        {
            foreach($kanji->pris as $pri)
            {
                $this->kanji_pri_buffer[] = array(
                    "kanji_uid" => $kanji_uid,
                    "binary_raw" => $pri['binary_raw']
                );
            }

            if(count($this->kanji_pri_buffer) > $config['element_buffer_size'])
            {
                $this->write_kanji_pris();
            }
        }

        if(count($this->kanji_buffer) > $config['element_buffer_size'])
        {
            $this->write_kanjis();
        }

        return $kanji_uid;
        */
    }

    /**
     * Write outstanding readings to the db
     *
     * @return void
     */
    protected function write_readings()
    {
        /*
        foreach($this->reading_buffer as &$reading) {
            $reading = [
                'entry_uid' => $reading['entry_uid'],
                'reading_uid' => $reading['reading_uid'],
                'binary_raw' => $reading['binary_raw'],
                'binary_normalized' => $reading['binary_normalized'],
                'binary_reduced' => $reading['binary_reduced'],
                'no_kanji' => $reading['no_kanji']
            ];
        }
        */
        DB::connection(config('jmdict_db_connection'))->table('mk_readings')->insert($this->reading_buffer);
        $this->reading_buffer = array();

        /*
        global $config;

        $size = count($this->reading_buffer);
        $values = str_repeat("(?,?,?,?,?,?,?,?,?,?,?,?,?), ", $size-1) . "(?,?,?,?,?,?,?,?,?,?,?,?,?) ";
        $this->db_conn->prepare("INSERT INTO ".$config['table_readings']." VALUES $values;");
        $index = 0;
        foreach($this->reading_buffer as $reading)
        {
            $this->db_conn->bindValue(++$index, $reading['reading_uid'], \PDO::PARAM_INT); //kanji_uid
            $this->db_conn->bindValue(++$index, $reading['entry_uid'], \PDO::PARAM_INT); //entry_uid
            $this->db_conn->bindValue(++$index, $reading['version_added_id'], \PDO::PARAM_INT); //version_added_id
            $this->db_conn->bindValue(++$index, isset($reading['version_removed_id']) ? $reading['version_removed_id'] : null , \PDO::PARAM_INT); //version_removed_id
            $this->db_conn->bindValue(++$index, $reading['binary_raw'], \PDO::PARAM_STR);  //binary_raw
            $this->db_conn->bindValue(++$index, $reading['binary_normalized'], \PDO::PARAM_STR);  //binary_normalized
            $this->db_conn->bindValue(++$index, $reading['binary_nfd'], \PDO::PARAM_STR); //binary_nfd
            $this->db_conn->bindValue(++$index, $reading['binary_nfkd'], \PDO::PARAM_STR); //binary_nfkd
            $this->db_conn->bindValue(++$index, $reading['binary_nfc'], \PDO::PARAM_STR); //binary_nfc
            $this->db_conn->bindValue(++$index, $reading['binary_nfkc'], \PDO::PARAM_STR); //binary_nfkc
            $this->db_conn->bindValue(++$index, $reading['binary_nfd_casefolded'], \PDO::PARAM_STR); //binary_nfd_casefold
            $this->db_conn->bindValue(++$index, $reading['binary_nfkd_casefolded'], \PDO::PARAM_STR); //binary_nfkd_casefold
            $this->db_conn->bindValue(++$index, $reading['no_kanji'], \PDO::PARAM_INT); //no_kanji
        }
        $this->db_conn->execute();
        $this->reading_buffer = array();
        */
    }

    /**
     * Write outstanding reading infos to the db
     *
     * @return void
     */
    protected function write_reading_infos()
    {
        /*
        foreach($this->reading_info_buffer as &$info) {
            $info = [
                'reading_uid' => $info['reading_uid'],
                'entity_id' => $this->get_entityId($info['binary_raw'])
            ];
        }
        */
        DB::connection(config('jmdict_db_connection'))->table('mk_reading_infos')->insert($this->reading_info_buffer);
        $this->reading_info_buffer = array();

        /*
        global $config;

        $size = count($this->reading_info_buffer);
        $values = str_repeat("(?,?), ", $size-1) . "(?,?) ";
        $this->db_conn->prepare("INSERT INTO ".$config['table_reading_infos']." VALUES $values;");
        $index = 0;
        foreach($this->reading_info_buffer as $reading_info)
        {
            $this->db_conn->bindValue(++$index, $reading_info['reading_uid'], \PDO::PARAM_INT); //reading_uid
            $this->db_conn->bindValue(++$index, $reading_info['binary_raw'], \PDO::PARAM_STR); //binary_raw
        }
        $this->db_conn->execute();
        $this->reading_info_buffer = array();
        */
    }

    /**
     * Write outstanding reading pis to the db
     *
     * @return void
     */
    protected function write_reading_pris()
    {
        DB::connection(config('jmdict_db_connection'))->table('mk_reading_pris')->insert($this->reading_pri_buffer);
        $this->reading_pri_buffer = array();
        /*
        global $config;

        $size = count($this->reading_pri_buffer);
        $values = str_repeat("(?,?), ", $size-1) . "(?,?) ";
        $this->db_conn->prepare("INSERT INTO ".$config['table_reading_pris']." VALUES $values;");
        $index = 0;
        foreach($this->reading_pri_buffer as $reading_pri)
        {
            $this->db_conn->bindValue(++$index, $reading_pri['reading_uid'], \PDO::PARAM_INT); //reading_uid
            $this->db_conn->bindValue(++$index, $reading_pri['binary_raw'], \PDO::PARAM_STR); //binary_raw
        }
        $this->db_conn->execute();
        $this->reading_pri_buffer = array();
        */
    }

    /**
     * Create a new reading
     *
     * @param JMDictEntity $reading
     * @param int $version_id
     *
     * @return int the newly issued reading uid
     */
    public function new_reading(JMDictEntity $reading)
    {
        $reading_uid = $this->get_uid();
        $reading_data = array(
            "reading_uid" => $reading_uid,
            "entry_uid" => $reading->entry_uid,
            "binary_raw" => $reading->binary_raw,
            "binary_normalized" => $reading->binary_normalized,
            "binary_reduced" => empty($reading->binary_reduced) ? $reading->binary_normalized : $reading->binary_reduced,
            "no_kanji" => $reading->b_no_kanji,
        );


        if(!empty($reading->infos)) {
            foreach($reading->infos as $info) {
                $this->reading_info_buffer[] = array(
                    "reading_uid" => $reading_uid,
                    "binary_raw" => $info['binary_raw'],
                    "entity_id" => $this->get_entityId($info['binary_raw'])
                );
            }

            if(count($this->reading_info_buffer) > config('mkdict.element_buffer_size')) {
                $this->write_reading_infos();
            }
        }

        if(!empty($reading->pris)) {
            foreach($reading->pris as $pri) {
                $this->reading_pri_buffer[] = array(
                    "reading_uid" => $reading_uid,
                    "binary_raw" => $pri['binary_raw']
                );
            }

            $reading_data['priority'] = $this->GetPriorityNumber($reading->pris);

            if(count($this->reading_pri_buffer) > config('mkdict.element_buffer_size')) {
                $this->write_reading_pris();
            }
        }

        $this->reading_buffer[] = $reading_data;
        if(count($this->reading_buffer) > config('mkdict.element_buffer_size')) {
            $this->write_readings();
        }

        return $reading_uid;

        /*
        global $config;

        $reading_uid = $this->get_uid();

        $this->reading_buffer[] = array(
            "reading_uid" => $reading_uid,
            "entry_uid" => $reading->entry_uid,
            "version_added_id" => $version_id,
            "binary_raw" => $reading->binary_raw,
            "binary_normalized" => $reading->binary_normalized,
            "binary_nfd" => $reading->binary_nfd,
            "binary_nfkd" => $reading->binary_nfkd,
            "binary_nfc" => $reading->binary_nfc,
            "binary_nfkc" => $reading->binary_nfkc,
            "binary_nfd_casefolded" => $reading->binary_nfd_casefolded,
            "binary_nfkd_casefolded" => $reading->binary_nfkd_casefolded,
            "no_kanji" => $reading->b_no_kanji,
        );
        if(count($this->reading_buffer) > $config['element_buffer_size'])
        {
            $this->write_readings($version_id);
        }

        if(!empty($reading->infos))
        {
            foreach($reading->infos as $info)
            {
                $this->reading_info_buffer[] = array(
                    "reading_uid" => $reading_uid,
                    "binary_raw" => $info['binary_raw']
                );
            }

            if(count($this->reading_info_buffer) > $config['element_buffer_size'])
            {
                $this->write_reading_infos();
            }
        }

        if(!empty($reading->pris))
        {
            foreach($reading->pris as $pri)
            {
                $this->reading_pri_buffer[] = array(
                    "reading_uid" => $reading_uid,
                    "binary_raw" => $pri['binary_raw']
                );
            }

            if(count($this->reading_pri_buffer) > $config['element_buffer_size'])
            {
                $this->write_reading_pris();
            }
        }

        return $reading_uid;
        */
    }

    /**
     * Create a new sense
     *
     * @param JMDictEntity $sense
     * @param int $version_id
     *
     * @return int the newly issued sense uid
     */
    public function new_sense(JMDictEntity $sense)
    {
        $sense_uid = $this->get_uid();

        $this->sense_buffer[] = array(
            "sense_uid" => $sense_uid,
            "entry_uid" => $sense->entry_uid,
            "sense_index" => $sense->sense_index,
        );

        if(count($this->sense_buffer) > config('mkdict.element_buffer_size')) {
            $this->write_senses();
        }

        if(!empty($sense->glosses)) {
            foreach($sense->glosses as $gloss) {
                $this->gloss_buffer[] = array(
                    "sense_uid" => $sense_uid,
                    "binary_raw" => $gloss['binary_raw'],
                    "binary_normalized" => $gloss['binary_normalized'],
                    "binary_reduced" => empty($gloss['binary_reduced']) ? $gloss['binary_normalized'] : $gloss['binary_reduced'],
                    "gloss_type" => $gloss['gloss_type'],
                    "lang" => $gloss['lang'],
                    "gender" => $gloss['gender']
                );
            }
            if(count($this->gloss_buffer) > config('mkdict.element_buffer_size')) {
                $this->write_glosses();
            }
        }

        if(!empty($sense->dials)) {
            foreach($sense->dials as $dial) {
                $this->dial_buffer[] = array(
                    "sense_uid" => $sense_uid,
                    "binary_raw" => $dial['binary_raw'],
                    "entity_id" => $this->get_entityId($dial['binary_raw']),
                );
            }
            if(count($this->dial_buffer) > config('mkdict.element_buffer_size')) {
                $this->write_dials();
            }
        }

        if(!empty($sense->poses)) {
            foreach($sense->poses as $pos) {
                $this->pos_buffer[] = array(
                    "sense_uid" => $sense_uid,
                    "binary_raw" => $pos['binary_raw'],
                    "postag_id" => $this->get_postagId($pos['binary_raw']),
                );
            }
            if(count($this->pos_buffer) > config('mkdict.element_buffer_size')) {
                $this->write_poses();
            }
        }

        if(!empty($sense->fields)) {
            foreach($sense->fields as $field) {
                $this->field_buffer[] = array(
                    "sense_uid" => $sense_uid,
                    "binary_raw" => $field['binary_raw'],
                    "entity_id" => $this->get_entityId($field['binary_raw']),
                );
            }
            if(count($this->field_buffer) > config('mkdict.element_buffer_size')) {
                $this->write_fields();
            }
        }

        if(!empty($sense->miscs)) {
            foreach($sense->miscs as $misc) {
                $this->misc_buffer[] = array(
                    "sense_uid" => $sense_uid,
                    "binary_raw" => $misc['binary_raw'],
                    "entity_id" => $this->get_entityId($misc['binary_raw']),
                );
            }
            if(count($this->misc_buffer) > config('mkdict.element_buffer_size')) {
                $this->write_miscs();
            }
        }

        if(!empty($sense->infos)) {
            foreach($sense->infos as $info) {
                $this->sense_info_buffer[] = array(
                    "sense_uid" => $sense_uid,
                    "binary_raw" => $info['binary_raw'],
                    "binary_normalized" => $info['binary_normalized'],
                );
            }
            if(count($this->sense_info_buffer) > config('mkdict.element_buffer_size')) {
                $this->write_sense_infos();
            }
        }

        if(!empty($sense->lsources)) {
            foreach($sense->lsources as $lsource) {
                $this->sense_lsources_buffer[] = array(
                    "sense_uid" => $sense_uid,
                    "binary_raw" => $lsource['binary_raw'],
                    "binary_normalized" => $lsource['binary_normalized'],
                    "lang" => $lsource['lang'],
                    "type" => $lsource['type'],
                    "wasei" => strtoupper(substr($lsource['wasei'],0,1)) === "Y" ? true : false,
                );
            }
            if(count($this->sense_lsources_buffer) > config('mkdict.element_buffer_size')) {
                $this->write_sense_lsources();
            }
        }

        if(!empty($sense->ants)) {
            foreach($sense->ants as $ant) {
                $this->sense_ants_buffer[] = array(
                    "sense_uid" => $sense_uid,
                    "binary_raw" => $ant['binary_raw'],
                );
            }
            if(count($this->sense_ants_buffer) > config('mkdict.element_buffer_size')) {
                $this->write_sense_ants();
            }
        }

        if(!empty($sense->xrefs)) {
            foreach($sense->xrefs as $xref) {
                $this->sense_xrefs_buffer[] = array(
                    "sense_uid" => $sense_uid,
                    "binary_raw" => $xref['binary_raw'],
                );
            }
            if(count($this->sense_xrefs_buffer) > config('mkdict.element_buffer_size')) {
                $this->write_sense_xrefs();
            }
        }

        return $sense_uid;

        /*
        global $config;

        $sense_uid = $this->get_uid();

        $this->sense_buffer[] = array(
            "sense_uid" => $sense_uid,
            "entry_uid" => $sense->entry_uid,
            "version_added_id" => $version_id,
            "sense_index" => $sense->sense_index,
        );
        if(count($this->sense_buffer) > $config['element_buffer_size'])
        {
            $this->write_senses();
        }

        if(!empty($sense->glosses))
        {
            foreach($sense->glosses as $gloss)
            {
                $this->gloss_buffer[] = array(
                    "sense_uid" => $sense_uid,
                    "binary_raw" => $gloss['binary_raw'],
                    "binary_normalized" => $gloss['binary_normalized'],
                    "lang" => $gloss['lang'],
                    "gend" => $gloss['gend'],
                    "g_type" => $gloss['g_type']
                );
            }
            if(count($this->gloss_buffer) > $config['element_buffer_size'])
            {
                $this->write_glosses();
            }
        }

        if(!empty($sense->dials))
        {
            foreach($sense->dials as $dial)
            {
                $this->dial_buffer[] = array(
                    "sense_uid" => $sense_uid,
                    "binary_raw" => $dial['binary_raw'],
                );
            }
            if(count($this->dial_buffer) > $config['element_buffer_size'])
            {
                $this->write_dials();
            }
        }

        if(!empty($sense->poses))
        {
            foreach($sense->poses as $pos)
            {
                $this->pos_buffer[] = array(
                    "sense_uid" => $sense_uid,
                    "binary_raw" => $pos['binary_raw'],
                );
            }
            if(count($this->pos_buffer) > $config['element_buffer_size'])
            {
                $this->write_poses();
            }
        }

        if(!empty($sense->fields))
        {
            foreach($sense->fields as $field)
            {
                $this->field_buffer[] = array(
                    "sense_uid" => $sense_uid,
                    "binary_raw" => $field['binary_raw'],
                );
            }
            if(count($this->field_buffer) > $config['element_buffer_size'])
            {
                $this->write_fields();
            }
        }

        if(!empty($sense->miscs))
        {
            foreach($sense->miscs as $misc)
            {
                $this->misc_buffer[] = array(
                    "sense_uid" => $sense_uid,
                    "binary_raw" => $misc['binary_raw'],
                );
            }
            if(count($this->misc_buffer) > $config['element_buffer_size'])
            {
                $this->write_miscs();
            }
        }

        if(!empty($sense->infos))
        {
            foreach($sense->infos as $info)
            {
                $this->sense_info_buffer[] = array(
                    "sense_uid" => $sense_uid,
                    "binary_raw" => $info['binary_raw'],
                );
            }
            if(count($this->sense_info_buffer) > $config['element_buffer_size'])
            {
                $this->write_sense_infos();
            }
        }

        if(!empty($sense->lsources))
        {
            foreach($sense->lsources as $lsource)
            {
                $this->sense_lsources_buffer[] = array(
                    "sense_uid" => $sense_uid,
                    "binary_raw" => $lsource['binary_raw'],
                    "lang" => $lsource['lang'],
                    "type" => $lsource['type'],
                    "wasei" => strtoupper(substr($lsource['wasei'],0,1)) === "Y" ? "Y" : null,
                );
            }
            if(count($this->sense_lsources_buffer) > $config['element_buffer_size'])
            {
                $this->write_sense_lsources();
            }
        }

        if(!empty($sense->ants))
        {
            foreach($sense->ants as $ant)
            {
                $this->sense_ants_buffer[] = array(
                    "sense_uid" => $sense_uid,
                    "binary_raw" => $ant['binary_raw'],
                );
            }
            if(count($this->sense_ants_buffer) > $config['element_buffer_size'])
            {
                $this->write_sense_ants();
            }
        }

        if(!empty($sense->xrefs))
        {
            foreach($sense->xrefs as $xref)
            {
                $this->sense_xrefs_buffer[] = array(
                    "sense_uid" => $sense_uid,
                    "binary_raw" => $xref['binary_raw'],
                );
            }
            if(count($this->sense_xrefs_buffer) > $config['element_buffer_size'])
            {
                $this->write_sense_xrefs();
            }
        }

        return $sense_uid;
        */
    }

    /**
     * Write outstanding sense xrefs
     *
     * @return void
     */
    protected function write_sense_xrefs()
    {
        DB::connection(config('jmdict_db_connection'))->table('mk_xrefs_raw')->insert($this->sense_xrefs_buffer);
        $this->sense_xrefs_buffer = array();
        /*
        global $config;

        $size = count($this->sense_xrefs_buffer);
        $values = str_repeat("(?,?), ", $size-1) . "(?,?)";
        $this->db_conn->prepare("INSERT INTO ".$config['table_xrefs_raw']." VALUES $values;");
        $index = 0;
        foreach($this->sense_xrefs_buffer as $xref)
        {
            $this->db_conn->bindValue(++$index, $xref['sense_uid'], \PDO::PARAM_INT); //sense_uid
            $this->db_conn->bindValue(++$index, $xref['binary_raw'], \PDO::PARAM_STR); //binary_raw
        }
        $this->db_conn->execute();
        $this->sense_xrefs_buffer = array();
        */
    }

    /**
     * Write outstanding sense ants
     *
     * @return void
     */
    protected function write_sense_ants()
    {
        DB::connection(config('jmdict_db_connection'))->table('mk_ants_raw')->insert($this->sense_ants_buffer);
        $this->sense_ants_buffer = array();
        /*
        global $config;

        $size = count($this->sense_ants_buffer);
        $values = str_repeat("(?,?), ", $size-1) . "(?,?)";
        $this->db_conn->prepare("INSERT INTO ".$config['table_ants_raw']." VALUES $values;");
        $index = 0;
        foreach($this->sense_ants_buffer as $ants)
        {
            $this->db_conn->bindValue(++$index, $ants['sense_uid'], \PDO::PARAM_INT); //sense_uid
            $this->db_conn->bindValue(++$index, $ants['binary_raw'], \PDO::PARAM_STR); //binary_raw
        }
        $this->db_conn->execute();
        $this->sense_ants_buffer = array();
        */
    }

    /**
     * Write outstanding sense lsources
     *
     * @return void
     */
    protected function write_sense_lsources()
    {
        DB::connection(config('jmdict_db_connection'))->table('mk_lsources')->insert($this->sense_lsources_buffer);
        $this->sense_lsources_buffer = array();
        /*
        global $config;

        $size = count($this->sense_lsources_buffer);
        $values = str_repeat("(?,?,?,?,?), ", $size-1) . "(?,?,?,?,?)";
        $this->db_conn->prepare("INSERT INTO ".$config['table_lsources']." VALUES $values;");
        $index = 0;
        foreach($this->sense_lsources_buffer as $lsource)
        {
            $this->db_conn->bindValue(++$index, $lsource['sense_uid'], \PDO::PARAM_INT); //sense_uid
            $this->db_conn->bindValue(++$index, $lsource['binary_raw'], \PDO::PARAM_STR); //binary_raw
            $this->db_conn->bindValue(++$index, $lsource['lang'], \PDO::PARAM_STR); //lang
            $this->db_conn->bindValue(++$index, $lsource['type'], \PDO::PARAM_STR); //type
            $this->db_conn->bindValue(++$index, $lsource['wasei'], \PDO::PARAM_STR); //wasei
        }
        $this->db_conn->execute();
        $this->sense_lsources_buffer = array();
        */
    }

    /**
     * Write outstanding sense infos
     *
     * @return void
     */
    protected function write_sense_infos()
    {
        DB::connection(config('jmdict_db_connection'))->table('mk_sense_infos')->insert($this->sense_info_buffer);
        $this->sense_info_buffer = array();
        /*
        global $config;

        $size = count($this->sense_info_buffer);
        $values = str_repeat("(?,?), ", $size-1) . "(?,?)";
        $this->db_conn->prepare("INSERT INTO ".$config['table_sense_infos']." VALUES $values;");
        $index = 0;
        foreach($this->sense_info_buffer as $info)
        {
            $this->db_conn->bindValue(++$index, $info['sense_uid'], \PDO::PARAM_INT); //sense_uid
            $this->db_conn->bindValue(++$index, $info['binary_raw'], \PDO::PARAM_STR); //binary_raw
        }
        $this->db_conn->execute();
        $this->sense_info_buffer = array();
        */
    }

    /**
     * Write outstanding sense miscs
     *
     * @return void
     */
    protected function write_miscs()
    {
        DB::connection(config('jmdict_db_connection'))->table('mk_miscs')->insert($this->misc_buffer);
        $this->misc_buffer = array();

        /*
        global $config;

        $size = count($this->misc_buffer);
        $values = str_repeat("(?,?), ", $size-1) . "(?,?)";
        $this->db_conn->prepare("INSERT INTO ".$config['table_miscs']." VALUES $values;");
        $index = 0;
        foreach($this->misc_buffer as $misc)
        {
            $this->db_conn->bindValue(++$index, $misc['sense_uid'], \PDO::PARAM_INT); //sense_uid
            $this->db_conn->bindValue(++$index, $misc['binary_raw'], \PDO::PARAM_STR); //binary_raw
        }
        $this->db_conn->execute();
        $this->misc_buffer = array();
        */
    }

    /**
     * Write outstanding sense fields
     *
     * @return void
     */
    protected function write_fields()
    {
        DB::connection(config('jmdict_db_connection'))->table('mk_fields')->insert($this->field_buffer);
        $this->field_buffer = array();

        /*
        global $config;

        $size = count($this->field_buffer);
        $values = str_repeat("(?,?), ", $size-1) . "(?,?)";
        $this->db_conn->prepare("INSERT INTO ".$config['table_fields']." VALUES $values;");
        $index = 0;
        foreach($this->field_buffer as $field)
        {
            $this->db_conn->bindValue(++$index, $field['sense_uid'], \PDO::PARAM_INT); //sense_uid
            $this->db_conn->bindValue(++$index, $field['binary_raw'], \PDO::PARAM_STR); //binary_raw
        }
        $this->db_conn->execute();
        $this->field_buffer = array();
        */
    }

    /**
     * Write outstanding sense poses
     *
     * @return void
     */
    protected function write_poses()
    {
        DB::connection(config('jmdict_db_connection'))->table('mk_poses')->insert($this->pos_buffer);
        $this->pos_buffer = array();
        /*
        global $config;

        $size = count($this->pos_buffer);
        $values = str_repeat("(?,?), ", $size-1) . "(?,?)";
        $this->db_conn->prepare("INSERT INTO ".$config['table_poses']." VALUES $values;");
        $index = 0;
        foreach($this->pos_buffer as $pos)
        {
            $this->db_conn->bindValue(++$index, $pos['sense_uid'], \PDO::PARAM_INT); //sense_uid
            $this->db_conn->bindValue(++$index, $pos['binary_raw'], \PDO::PARAM_STR); //binary_raw
        }
        $this->db_conn->execute();
        $this->pos_buffer = array();
        */
    }

    /**
     * Write outstanding sense dials
     *
     * @return void
     */
    protected function write_dials()
    {
        DB::connection(config('jmdict_db_connection'))->table('mk_dials')->insert($this->dial_buffer);
        $this->dial_buffer = array();

        /*
        global $config;

        $size = count($this->dial_buffer);
        $values = str_repeat("(?,?), ", $size-1) . "(?,?)";
        $this->db_conn->prepare("INSERT INTO ".$config['table_dials']." VALUES $values;");
        $index = 0;
        foreach($this->dial_buffer as $dial)
        {
            $this->db_conn->bindValue(++$index, $dial['sense_uid'], \PDO::PARAM_INT); //sense_uid
            $this->db_conn->bindValue(++$index, $dial['binary_raw'], \PDO::PARAM_STR); //binary_raw
        }
        $this->db_conn->execute();
        $this->dial_buffer = array();
        */
    }

    /**
     * Write outstanding sense glosses
     *
     * @return void
     */
    protected function write_glosses()
    {
        DB::connection(config('jmdict_db_connection'))->table('mk_glosses')->insert($this->gloss_buffer);
        $this->gloss_buffer = array();

        /*
        global $config;

        $size = count($this->gloss_buffer);
        $values = str_repeat("(?,?,?,?,?,?), ", $size-1) . "(?,?,?,?,?,?)";
        $this->db_conn->prepare("INSERT INTO ".$config['table_glosses']." VALUES $values;");
        $index = 0;
        foreach($this->gloss_buffer as $gloss)
        {
            $this->db_conn->bindValue(++$index, $gloss['sense_uid'], \PDO::PARAM_INT); //sense_uid
            $this->db_conn->bindValue(++$index, $gloss['binary_raw'], \PDO::PARAM_STR); //binary_raw
            $this->db_conn->bindValue(++$index, $gloss['binary_normalized'], \PDO::PARAM_STR); //binary_normalized
            $this->db_conn->bindValue(++$index, isset($gloss['lang']) ? $gloss['lang'] : null, \PDO::PARAM_STR); //lang
            $this->db_conn->bindValue(++$index, isset($gloss['gend']) ? $gloss['gend'] : null, \PDO::PARAM_STR); //lang
            $this->db_conn->bindValue(++$index, isset($gloss['g_type']) ? $gloss['g_type'] : null, \PDO::PARAM_STR); //lang
        }
        $this->db_conn->execute();
        $this->gloss_buffer = array();
        */
    }

    /**
     * Write outstanding senses
     *
     * @return void
     */
    protected function write_senses()
    {
        DB::connection(config('jmdict_db_connection'))->table('mk_senses')->insert($this->sense_buffer);
        $this->sense_buffer = array();

        /*
        global $config;

        $size = count($this->sense_buffer);
        $values = str_repeat("(?,?,?,?,?), ", $size-1) . "(?,?,?,?,?)";
        $this->db_conn->prepare("INSERT INTO ".$config['table_senses']." VALUES $values;");
        $index = 0;
        foreach($this->sense_buffer as $sense)
        {
            $this->db_conn->bindValue(++$index, $sense['sense_uid'], \PDO::PARAM_INT); //sense_uid
            $this->db_conn->bindValue(++$index, $sense['entry_uid'], \PDO::PARAM_INT); //entry_uid
            $this->db_conn->bindValue(++$index, $sense['version_added_id'], \PDO::PARAM_INT); //version_added_id
            $this->db_conn->bindValue(++$index, isset($sense['version_removed_id']) ? $sense['version_removed_id'] : null, \PDO::PARAM_INT); //version_removed_id
            $this->db_conn->bindValue(++$index, $sense['sense_index'], \PDO::PARAM_INT); //sense_index
        }
        $this->db_conn->execute();
        $this->sense_buffer = array();
        */
    }

    /**
     * Write outstanding entries
     *
     * @return void
     */
    protected function write_entries()
    {
        DB::connection(config('jmdict_db_connection'))->table('mk_entries')->insert($this->entry_buffer);
        $this->entry_buffer = array();

        /*
        global $config;

        $size = count($this->entry_buffer);
        $values = str_repeat("(?,?,?,?), ", $size-1) . "(?,?,?,?) ";
        $this->db_conn->prepare("INSERT INTO ".$config['table_entries']." VALUES $values;");
        $index = 0;
        foreach($this->entry_buffer as  $entry)
        {
            $this->db_conn->bindValue(++$index, $entry['entry_uid'], \PDO::PARAM_INT); //entry_uid
            $this->db_conn->bindValue(++$index, $entry['sequence_id'], \PDO::PARAM_INT); //sequence_id
            $this->db_conn->bindValue(++$index, $entry['version_added_id'], \PDO::PARAM_INT); //version_added_id
            $this->db_conn->bindValue(++$index, isset($entry['version_removed_id']) ? $entry['version_removed_id'] : null, \PDO::PARAM_INT); //version_removed_id
        }
        $this->db_conn->execute();
        $this->entry_buffer = array();
        */
    }

    /**
     * Create a new entry
     *
     * @param JMDictEntity $entry
     * @param type $version_id
     *
     * @return int The newly issues entry id
     */
    public function new_entry(JMDictEntity $entry)
    {
        //global $config;

        $entry_uid = $this->get_uid();
        $this->entry_buffer[] = array(
            "entry_uid" => $entry_uid,
            "sequence_id" => $entry->sequence_id,
        );
        if(count($this->entry_buffer) > config('mkdict.element_buffer_size'))
        {
            $this->write_entries();
        }

        return $entry_uid;
    }

    /**
     * Write outstanding restrs
     *
     * @param \MKDict\v1\Database\JMDictReadingElement $reading
     *
     * @return void
     */
    public function update_restrs(JMDictReadingElement $reading)
    {
        foreach($reading->restrs as $restr) {
            if(isset($restr['kanji_uid'])) {
                $this->reading_restr_buffer[] = array(
                    'reading_uid' => $reading->reading_uid,
                    'kanji_uid' => $restr['kanji_uid']
                );
            }
        }

        if(count($this->reading_restr_buffer) > config('mkdict.element_buffer_size')) {
            $this->write_restrs();
            $this->reading_restr_buffer = array();
        }
    }

    /**
     * Update stagr records
     *
     * @param JMDictElementList $stagrs
     * @param int $sense_uid
     *
     * @return void
     */
    public function update_stagrs(JMDictElementList $stagrs, int $sense_uid)
    {
        foreach($stagrs as $stagr) {
            if(isset($stagr['reading_uid'])) {
                $this->stagrs_buffer[] = array(
                    'sense_uid' => $sense_uid,
                    'reading_uid' => $stagr['reading_uid']
                );
            }
        }

        if(count($this->stagrs_buffer) > config('mkdict.element_buffer_size')) {
            $this->write_stagrs();
        }
    }

    /**
     * Write outstanding stagrs
     *
     * @return void
     */
    protected function write_stagrs()
    {
        DB::connection(config('jmdict_db_connection'))->table('mk_stagrs')->insert($this->stagrs_buffer);
        $this->stagrs_buffer = array();

        /*
        global $config;

        $size = count($this->stagrs_buffer);
        $values = str_repeat("(?,?), ", $size-1) . "(?,?)";
        $this->db_conn->prepare("INSERT INTO ".$config['table_stagrs']." VALUES $values;");
        $index = 0;
        foreach($this->stagrs_buffer as $stagr)
        {
            $this->db_conn->bindValue(++$index, $stagr['sense_uid'], \PDO::PARAM_INT); //sense_uid
            $this->db_conn->bindValue(++$index, $stagr['reading_uid'], \PDO::PARAM_INT); //reading_uid
        }
        $this->db_conn->execute();
        $this->stagrs_buffer = array();
        */
    }

    /**
     * Update stagk records
     *
     * @param JMDictElementList $stagks
     * @param int $sense_uid
     *
     * @return void
     */
    public function update_stagks(JMDictElementList $stagks, int $sense_uid)
    {
        foreach($stagks as $stagk) {
            if(isset($stagk['kanji_uid'])) {
                $this->stagks_buffer[] = array(
                    'sense_uid' => $sense_uid,
                    'kanji_uid' => $stagk['kanji_uid']
                );
            }
        }

        if(count($this->stagks_buffer) > config('mkdict.element_buffer_size')) {
            $this->write_stagks();
        }
    }

    /**
     * Write outstanding stagks
     *
     * @return void
     */
    protected function write_stagks()
    {
        DB::connection(config('jmdict_db_connection'))->table('mk_stagks')->insert($this->stagks_buffer);
        $this->stagks_buffer = array();

        /*
        global $config;

        $size = count($this->stagks_buffer);
        $values = str_repeat("(?,?), ", $size-1) . "(?,?)";
        $this->db_conn->prepare("INSERT INTO ".$config['table_stagks']." VALUES $values;");
        $index = 0;
        foreach($this->stagks_buffer as $stagk)
        {
            $this->db_conn->bindValue(++$index, $stagk['sense_uid'], \PDO::PARAM_INT); //sense_uid
            $this->db_conn->bindValue(++$index, $stagk['kanji_uid'], \PDO::PARAM_INT); //kanji_uid
        }
        $this->db_conn->execute();
        $this->stagks_buffer = array();
        */
    }

    /**
     * Flush xrefs from db
     *
     * @return array
     */
    public function flush_xrefs()
    {
        return DB::connection(config('jmdict_db_connection'))->table('mk_xrefs_raw')->get();
        /*
        global $config;

        $this->db_conn->query("SELECT * FROM ".$config['table_xrefs_raw'].";");
        return $this->db_conn->fetchAll(\PDO::FETCH_ASSOC);
        */
    }

    /**
     * Flush ants from db
     *
     * @return array
     */
    public function flush_ants()
    {
        return DB::connection(config('jmdict_db_connection'))->table('mk_ants_raw')->get();
        /*
        global $config;

        $this->db_conn->query("SELECT * FROM ".$config['table_ants_raw'].";");
        return $this->db_conn->fetchAll(\PDO::FETCH_ASSOC);
        */
    }

    /**
     * Search the kanji list and the reading list for a match to the provided string.
     *
     * Use this when searching for a binary string when it is not known if the string is a kanji or a reading
     *
     * @param string $stringv
     * @param int $sense_index
     *
     * @return array|boolean The results or false upon failure
     */
    public function k_or_r_search(string $stringv, int $sense_index = 0)
    {
        $readings_query = DB::connection(config('jmdict_db_connection'))->table('mk_readings')->selectRaw("'reading' AS type, mk_readings.entry_uid, mk_readings.reading_uid AS t_uid, mk_readings.binary_raw")->where('mk_readings.binary_raw', $stringv);
        $pre_results = DB::connection(config('jmdict_db_connection'))->table('mk_kanjis')->selectRaw("'kanji' AS type, mk_kanjis.entry_uid, mk_kanjis.kanji_uid AS t_uid, mk_kanjis.binary_raw")->where('mk_kanjis.binary_raw', $stringv)
            ->union($readings_query)->get();

        /*
        $this->db_conn->prepare("
            SELECT 'reading' AS type, A.entry_uid, A.reading_uid AS t_uid, A.binary_raw FROM ".$config['table_readings']." AS A WHERE A.binary_raw=:stringv1 AND ".$this->db_conn->version_check("A")."
            UNION
            SELECT 'kanji' AS type, B.entry_uid, B.kanji_uid AS t_uid, B.binary_raw FROM ".$config['table_kanjis']." AS B WHERE B.binary_raw=:stringv2 AND ".$this->db_conn->version_check("B")."
        ;");
        $this->db_conn->bindValue(":stringv1", $stringv, \PDO::PARAM_STR);
        $this->db_conn->bindValue(":stringv2", $stringv, \PDO::PARAM_STR);
        $this->db_conn->bindValue(":A_version_removed_id", $version_id, \PDO::PARAM_INT);
        $this->db_conn->bindValue(":A_version_added_id", $version_id, \PDO::PARAM_INT);
        $this->db_conn->bindValue(":B_version_removed_id", $version_id, \PDO::PARAM_INT);
        $this->db_conn->bindValue(":B_version_added_id", $version_id, \PDO::PARAM_INT);
        $this->db_conn->execute();
        $pre_results = $this->db_conn->fetchAll(\PDO::FETCH_ASSOC);
        */

        if(empty($pre_results)) {
            return false;
        }

        $results = array();
        foreach($pre_results as &$result) {
            if($result->type == "kanji") {
                $result->t_kanji_uid = $result->t_uid;
            } else if ($result->type == "reading") {
                $result->t_reading_uid = $result->t_uid;
            }
            //$result["t_".$result['type']."_uid"] = $result["t_uid"];
            //unset($result["t_uid"]);
            unset($result->t_uid);

            if(!empty($sense_index)) {
                $senses = DB::connection(config('jmdict_db_connection'))->table('mk_senses')->select('sense_uid')->where('entry_uid', $result->entry_uid)->where('sense_index', $sense_index)->get();
                /*
                $this->db_conn->prepare("SELECT sense_uid FROM ".$config['table_senses']." WHERE entry_uid=:entry_uid AND sense_index=:sense_index AND ".$this->db_conn->version_check().";");
                $this->db_conn->bindValue(":entry_uid", $result['entry_uid'], \PDO::PARAM_INT);
                $this->db_conn->bindValue(":sense_index", $sense_index, \PDO::PARAM_INT);
                $this->db_conn->bindValue(":version_removed_id", $version_id, \PDO::PARAM_INT);
                $this->db_conn->bindValue(":version_added_id", $version_id, \PDO::PARAM_INT);
                $this->db_conn->execute();

                $senses = $this->db_conn->fetchAll(\PDO::FETCH_ASSOC);
                */
                if(empty($senses)) {
                    continue;
                }

                foreach($senses as $sense) {
                    $result->t_sense_uid = $sense->sense_uid;
                    $results[] = $result;
                }
            }
            else {
                $results[] = $result;
            }
        }
        unset($result);

        if(empty($results)) {
            return false;
        }

        return $results;
    }

    /**
     * Search for a target reading given a kanji string and the reading string
     *
     * @param string $kanji_binary
     * @param string $reading_binary
     * @param int $sense_index
     *
     * @return array|boolean The results or false upon failure
     */
    public function k_and_r_search(string $kanji_binary, string $reading_binary, int $sense_index = 0)
    {
        //$log = false;
        //if($kanji_binary == "丸" && $reading_binary == "まる" && $sense_index == 1) {
        //    $log = true;
        //    $this->command->info('ladies and gentlemen, we got him!');
        //}
        $pre_results = DB::connection(config('jmdict_db_connection'))->table('mk_readings')->selectRaw('
            mk_readings.entry_uid AS entry_uid, mk_readings.binary_raw AS reading_binary_raw, mk_readings.reading_uid AS t_reading_uid,
            mk_kanjis.binary_raw AS kanji_binary_raw, mk_kanjis.kanji_uid AS t_kanji_uid'
            )
            ->join('mk_kanjis', 'mk_kanjis.entry_uid', '=', 'mk_readings.entry_uid')
            ->where("mk_kanjis.binary_raw", $kanji_binary)->where("mk_readings.binary_raw", $reading_binary)
            ->get();

        //if($log) {
        //    $this->command->info(print_r($pre_results,true));
        //}
        /*
        global $config;

        $this->db_conn->prepare("SELECT R.entry_uid AS entry_uid, R.binary_raw, R.reading_uid AS t_reading_uid, K.binary_raw, K.kanji_uid AS t_kanji_uid FROM ".$config['table_readings']." AS R JOIN ".$config['table_kanjis']." AS K
             USING(entry_uid) WHERE K.binary_raw=:kanji_binary AND R.binary_raw=:reading_binary  AND ".$this->db_conn->version_check("R")."
             AND ".$this->db_conn->version_check("K").";"
        );

        $this->db_conn->bindValue(":kanji_binary", $kanji_binary, \PDO::PARAM_STR);
        $this->db_conn->bindValue(":reading_binary", $reading_binary, \PDO::PARAM_STR);
        $this->db_conn->bindValue(":R_version_removed_id", $version_id, \PDO::PARAM_INT);
        $this->db_conn->bindValue(":R_version_added_id", $version_id, \PDO::PARAM_INT);
        $this->db_conn->bindValue(":K_version_removed_id", $version_id, \PDO::PARAM_INT);
        $this->db_conn->bindValue(":K_version_added_id", $version_id, \PDO::PARAM_INT);
        $this->db_conn->execute();
        $pre_results = $this->db_conn->fetchAll(\PDO::FETCH_ASSOC);
        */

        if(empty($pre_results)) {
            return false;
        }

        $results = array();
        foreach($pre_results as $result) {
            if(!empty($sense_index)) {
                $senses = DB::connection(config('jmdict_db_connection'))->table('mk_senses')->select('entry_uid', 'sense_uid')->where('entry_uid', $result->entry_uid)->where('sense_index', $sense_index)->get();
                /*
                $this->db_conn->prepare("SELECT entry_uid, sense_uid FROM ".$config['table_senses']." WHERE entry_uid=:entry_uid AND sense_index=:sense_index AND ".$this->db_conn->version_check().";");
                $this->db_conn->bindValue(":entry_uid", $result['entry_uid'], \PDO::PARAM_INT);
                $this->db_conn->bindValue(":sense_index", $sense_index, \PDO::PARAM_INT);
                $this->db_conn->bindValue(":version_removed_id", $version_id, \PDO::PARAM_INT);
                $this->db_conn->bindValue(":version_added_id", $version_id, \PDO::PARAM_INT);
                $this->db_conn->execute();

                $senses = $this->db_conn->fetchAll(\PDO::FETCH_ASSOC);
                */
                if(empty($senses)) {
                    continue;
                }

                foreach($senses as $sense) {
                    $new_result = $result;
                    $new_result->t_sense_uid = $sense->sense_uid;
                    $results[] = $new_result;
                }
            }
            else {
                $results[] = $result;
            }
        }

        if(empty($results)){
            return false;
        }

        return $results;
    }

    /**
     * Search for a target reading given a kanji string and the reading string
     *
     * @param int $version_id
     * @param string $kanji_binary
     * @param string $reading_binary
     * @param int $sense_index
     *
     * @return array|boolean The results or false upon failure
     */
    public function k_search(string $kanji_binary, int $sense_index = 0)
    {
        $pre_results = DB::connection(config('jmdict_db_connection'))->table('mk_kanjis')->selectRaw('entry_uid, binary_raw, kanji_uid AS t_kanji_uid')->where('binary_raw', $kanji_binary)->get();
        /*
        global $config;

        $this->db_conn->prepare("SELECT K.entry_uid, K.binary_raw, K.kanji_uid AS t_kanji_uid FROM ".$config['table_kanjis']." AS K
            WHERE K.binary_raw=:kanji_binary AND ".$this->db_conn->version_check("K").";"
        );

        $this->db_conn->bindValue(":kanji_binary", $kanji_binary, \PDO::PARAM_STR);
        $this->db_conn->bindValue(":K_version_removed_id", $version_id, \PDO::PARAM_INT);
        $this->db_conn->bindValue(":K_version_added_id", $version_id, \PDO::PARAM_INT);
        $this->db_conn->execute();
        $pre_results = $this->db_conn->fetchAll(\PDO::FETCH_ASSOC);
        */

        if(empty($pre_results)) {
            return false;
        }

        $results = array();
        foreach($pre_results as $result) {
            if(!empty($sense_index)) {
                $senses = DB::connection(config('jmdict_db_connection'))->table('mk_senses')->select('entry_uid', 'sense_uid')->where('entry_uid', $result->entry_uid)->where('sense_index', $sense_index)->get();
                /*
                $this->db_conn->prepare("SELECT entry_uid, sense_uid FROM ".$config['table_senses']." WHERE entry_uid=:entry_uid AND sense_index=:sense_index AND ".$this->db_conn->version_check().";");
                $this->db_conn->bindValue(":entry_uid", $result['entry_uid'], \PDO::PARAM_INT);
                $this->db_conn->bindValue(":sense_index", $sense_index, \PDO::PARAM_INT);
                $this->db_conn->bindValue(":version_removed_id", $version_id, \PDO::PARAM_INT);
                $this->db_conn->bindValue(":version_added_id", $version_id, \PDO::PARAM_INT);
                $this->db_conn->execute();

                $senses = $this->db_conn->fetchAll(\PDO::FETCH_ASSOC);
                */
                if(empty($senses)) {
                    continue;
                }

                foreach($senses as $sense) {
                    $new_result = $result;
                    $new_result->t_sense_uid = $sense->sense_uid;
                    $results[] = $new_result;
                }
            }
            else {
                $results[] = $result;
            }
        }

        if(empty($results)) {
            return false;
        }

        return $results;
    }

    /**
     * Write outstanding xrefs to the db
     *
     * @return void
     */
    protected function write_xrefs()
    {
        DB::connection(config('jmdict_db_connection'))->table('mk_xrefs')->insert($this->reference_type_buffer['mk_xrefs']);
        $this->reference_type_buffer['mk_xrefs'] = array();
        /*
        global $config;

        $size = count($this->reference_type_buffer[$config['table_xrefs']]);
        $values = str_repeat("(?,?,?,?,?), ", $size-1) . "(?,?,?,?,?) ";
        $this->db_conn->prepare("INSERT INTO ".$config['table_xrefs']." VALUES $values;");
        $index = 0;
        foreach($this->reference_type_buffer[$config['table_xrefs']] as $ref)
        {
            $this->db_conn->bindValue(++$index, $ref['sense_uid'], \PDO::PARAM_INT); //sense_uid
            $this->db_conn->bindValue(++$index, $ref['binary_raw'], \PDO::PARAM_STR); //binary_raw
            $this->db_conn->bindValue(++$index, isset($ref['t_kanji_uid']) ? $ref['t_kanji_uid'] : null, \PDO::PARAM_INT); //t_kanji_uid
            $this->db_conn->bindValue(++$index, isset($ref['t_reading_uid']) ? $ref['t_reading_uid'] : null, \PDO::PARAM_INT); //t_reading_uid
            $this->db_conn->bindValue(++$index, isset($ref['t_sense_uid']) ? $ref['t_sense_uid'] : null, \PDO::PARAM_INT); //t_sense_uid
        }
        $this->db_conn->execute();
        $this->reference_type_buffer[$config['table_xrefs']] = array();
        */
    }

    /**
     * Write outstanding ants to the db
     *
     * @return void
     */
    protected function write_ants()
    {
        DB::connection(config('jmdict_db_connection'))->table('mk_ants')->insert($this->reference_type_buffer['mk_ants']);
        $this->reference_type_buffer['mk_ants'] = array();
        /*
        global $config;

        $size = count($this->reference_type_buffer[$config['table_ants']]);
        $values = str_repeat("(?,?,?,?,?), ", $size-1) . "(?,?,?,?,?) ";
        $this->db_conn->prepare("INSERT INTO ".$config['table_ants']." VALUES $values;");
        $index = 0;
        foreach($this->reference_type_buffer[$config['table_ants']] as $ref)
        {
            $this->db_conn->bindValue(++$index, $ref['sense_uid'], \PDO::PARAM_INT); //sense_uid
            $this->db_conn->bindValue(++$index, $ref['binary_raw'], \PDO::PARAM_STR); //binary_raw
            $this->db_conn->bindValue(++$index, isset($ref['t_kanji_uid']) ? $ref['t_kanji_uid'] : null, \PDO::PARAM_INT); //t_kanji_uid
            $this->db_conn->bindValue(++$index, isset($ref['t_reading_uid']) ? $ref['t_reading_uid'] : null, \PDO::PARAM_INT); //t_reading_uid
            $this->db_conn->bindValue(++$index, isset($ref['t_sense_uid']) ? $ref['t_sense_uid'] : null, \PDO::PARAM_INT); //t_sense_uid
        }
        $this->db_conn->execute();
        $this->reference_type_buffer[$config['table_ants']] = array();
        */
    }

    /**
     * Create a new reference type
     *
     * @param int $sense_uid
     * @param array $results
     * @param string $insertion_point
     * @param string $binary_raw
     *
     * @return boolean
     */
    public function new_reference_types(int $sense_uid, array $results, string $ref_type, string $binary_raw)
    {
        /*
        global $config;

        if(false === $tablename_clean = $this->clean_tablename($insertion_point))
        {
            return false;
        }
        */

        foreach($results as $result) {
            $this->reference_type_buffer[$ref_type][] = array(
                "sense_uid" => $sense_uid,
                "binary_raw" => $binary_raw,
                "t_reading_uid" => isset($result->t_reading_uid) ? $result->t_reading_uid : null,
                "t_kanji_uid" => isset($result->t_kanji_uid) ? $result->t_kanji_uid : null,
                "t_sense_uid" => isset($result->t_sense_uid) ? $result->t_sense_uid : null,
            );
        }

        if(count($this->reference_type_buffer['mk_ants']) > config('mkdict.element_buffer_size')){
            $this->write_ants();
        }
        if(count($this->reference_type_buffer['mk_xrefs']) > config('mkdict.element_buffer_size')) {
            $this->write_xrefs();
        }
    }
}
