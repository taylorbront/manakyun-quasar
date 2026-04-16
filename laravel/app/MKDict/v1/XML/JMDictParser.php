<?php

namespace App\MKDict\v1\XML;

use App\MKDict\DTD\Exception\DTDError;
use App\MKDict\Unicode\Unicode;
use App\MKDict\FileResource\Exception\FileIOFailureException;
use App\MKDict\XML\DictionaryParser;
use App\MKDict\Security\Security;
use App\MKDict\Database\DBConnection;

use App\MKDict\v1\Database\JMDictDB;
use App\MKDict\v1\Database\JMDictEntry;
use App\MKDict\v1\Database\JMDictKanjiElement;
use App\MKDict\v1\Database\JMDictReadingElement;
use App\MKDict\v1\Database\JMDictSenseElement;
use App\MKDict\v1\Database\JMDictStringElement;
use App\MKDict\v1\Database\JMDictElementList;

/**
* The versioned parser for the JMDict dictionary.
*
* @author Taylor B <taylorbrontario@riseup.net>
*
* @todo the db layer already has a bufffer. probably no performance benefit to buffering here as well
*/
class JMDictParser extends DictionaryParser
{
    /**@var string This property is late static binded from the parent. Every implementation of DictionaryParser must implement this variable */
    protected static $ENTITY_ID = 'd73ilHD34h8dyq';

    protected $attribs;
    protected $entry_buffer;
    protected $duplicate_sequence_id;

    const ELEMENT_ENTRY = 'entry';
    const ELEMENT_ENTRY_SEQUENCE = 'ent_seq';
    const ELEMENT_READING = 'r_ele';
    const ELEMENT_READING_BINARY =  'reb';
    const ELEMENT_READING_NOKANJI = 're_nokanji';
    const ELEMENT_READING_RESTRICTION = 're_restr';
    const ELEMENT_READING_INFO = 're_inf';
    const ELEMENT_READING_PRI = 're_pri';
    const ELEMENT_KANJI = 'k_ele';
    const ELEMENT_KANJI_BINARY = 'keb';
    const ELEMENT_KANJI_INFO = 'ke_inf';
    const ELEMENT_KANJI_PRI = 'ke_pri';
    const ELEMENT_SENSE = 'sense';
    const ELEMENT_POS = 'pos';
    const ELEMENT_SENSE_GLOSS = 'gloss';
    const ELEMENT_SENSE_STAGK = 'stagk';
    const ELEMENT_SENSE_STAGR = 'stagr';
    const ELEMENT_SENSE_XREF = 'xref';
    const ELEMENT_SENSE_ANT = 'ant';
    const ELEMENT_SENSE_FIELD = 'field';
    const ELEMENT_SENSE_MISC = 'misc';
    const ELEMENT_SENSE_INF = 's_inf';
    const ELEMENT_SENSE_LSOURCE = 'lsource';
    const ELEMENT_SENSE_DIAL = 'dial';
    const ELEMENT_GLOSS_PRI = 'pri';
    const ELEMENT_JMDOCUMENT = 'JMdict';

    /**
     * Return an array of the parser pass functions that need to be called as part of the parsing process
     *
     * @return array An array of function names
     */
    public function get_parser_passes()
    {
        return array_merge(parent::get_parser_passes(), array("parser_pass_2"));
    }

    /**
     * character_data_handler() wrapper
     *
     * @param resource $parser   The native parser resource
     * @param resource $name   The character data
     *
     * @return void
     */
    public function character_data_handler($parser, string $data)
    {
        $this->character_buffer .= strval($data);
    }

    /**
     * start_element_handler() wrapper
     *
     * @param resource $parser   The native parser resource
     * @param resource $name   The elements name
     * @param array $attribs   The elements attributes
     *
     * @return void
     */
    public function start_element_handler($parser, string $name, array $attribs)
    {
        $this->attribs = $attribs;

        $is_root = false;
        //check that first element is the document root, then skip it
        if($this->check_doc_name)
        {
            if($name !== $this->dtd->document_name)
            {
                throw new DTDError("Document name missing");
            }
            $is_root = true;
        }
        $this->check_doc_name = false;

        if(!isset($this->dtd->elements[$name]))
        {
           throw new DTDError("Unrecognized element name: $name");
        }

        if(!$is_root)
        {
            switch($name)
            {
                case self::ELEMENT_ENTRY:
                    $this->entry = new JMDictEntry();
                    break;

                case self::ELEMENT_READING:
                    $this->reading = new JMDictReadingElement();
                    break;

                case self::ELEMENT_KANJI:
                    $this->kanji = new JMDictKanjiElement();
                    break;

                case self::ELEMENT_SENSE:
                    $this->sense = new JMDictSenseElement();
                    $this->sense->sense_index = ++$this->entry->sense_count;
                    break;

                case self::ELEMENT_JMDOCUMENT:
                case self::ELEMENT_ENTRY_SEQUENCE:
                case self::ELEMENT_READING_NOKANJI:
                case self::ELEMENT_READING_RESTRICTION:
                case self::ELEMENT_READING_INFO:
                case self::ELEMENT_READING_PRI:
                case self::ELEMENT_READING_BINARY:
                case self::ELEMENT_KANJI_INFO:
                case self::ELEMENT_KANJI_PRI:
                case self::ELEMENT_KANJI_BINARY:
                case self::ELEMENT_SENSE_GLOSS:
                case self::ELEMENT_POS:
                case self::ELEMENT_SENSE_FIELD:
                case self::ELEMENT_SENSE_MISC:
                case self::ELEMENT_SENSE_STAGK:
                case self::ELEMENT_SENSE_STAGR:
                case self::ELEMENT_SENSE_XREF:
                case self::ELEMENT_SENSE_ANT:
                case self::ELEMENT_SENSE_INF:
                case self::ELEMENT_SENSE_LSOURCE:
                case self::ELEMENT_SENSE_DIAL:
                case self::ELEMENT_GLOSS_PRI:
                    break;

                default:
                    throw new DTDError("Unrecognized element name: $name");
                    break;
            }
        }
    }


    /**
     * end_element_handler() wrapper
     *
     * @param resource $parser   The native parser resource
     * @param resource $name   The elements name
     *
     * @return void
     */
    public function end_element_handler($parser, string $name)
    {
        switch($name)
        {
            case self::ELEMENT_ENTRY:
                if($this->duplicate_sequence_id)
                {
                    $this->logger->duplicate_sequence_id($this->entry);
                    $this->entry->invalid_data = true;
                    $this->duplicate_sequence_id = false;
                }
                else
                {
                    $this->insert_entry();
                }
                break;

            case self::ELEMENT_ENTRY_SEQUENCE:
                $this->entry->sequence_id = $this->validate_int($this->character_buffer);
                //NOTE this won't actually ensure each sequence_id is unique in the document globally, only unique up to the current buffer contents
                //but it ensures we wont overwrite an entry in the buffer and thereby fail to record duplicate entries in the tmp file later on
                if(in_array($this->entry->sequence_id, $this->sequence_ids))
                {
                    $this->duplicate_sequence_id = true;
                }
                else
                {
                    $this->sequence_ids[] = $this->entry->sequence_id;
                    if(count($this->sequence_ids) >= config('int_array_max_size'))
                    {
                        $this->write_sequence_ids_to_file();
                    }
                }
                break;

            case self::ELEMENT_READING:
                $this->entry->readings->append($this->reading);
                $this->reading = null;
                break;

            case self::ELEMENT_KANJI:
                $this->entry->kanjis->append($this->kanji);
                $this->kanji = null;
                break;

            case self::ELEMENT_SENSE:
                $this->entry->senses->append($this->sense);
                $this->sense = null;
                break;

            case self::ELEMENT_READING_BINARY:
                $this->reading->binary_raw = $this->clean_raw_text($this->character_buffer);
                $this->set_binary_fields($this->reading);
                break;

            case self::ELEMENT_KANJI_BINARY:
                $this->kanji->binary_raw = $this->clean_raw_text($this->character_buffer);
                $this->set_binary_fields($this->kanji);
                break;

            case self::ELEMENT_READING_NOKANJI:
                $this->reading->b_no_kanji = 1;
                break;

            case self::ELEMENT_READING_RESTRICTION:
                $this->reading->restrs->append(array('binary_raw' => $this->clean_raw_text($this->character_buffer)));
                break;

            case self::ELEMENT_READING_INFO:
                $val = $this->clean_raw_text($this->character_buffer);
                $this->reading->infos->append(array('binary_raw' => $val));
                break;

            case self::ELEMENT_KANJI_INFO:
                $this->kanji->infos->append(array('binary_raw' => $this->clean_raw_text($this->character_buffer)));
                break;

            case self::ELEMENT_SENSE_GLOSS:
                $gloss = array();
                $gloss['binary_raw'] = $this->clean_raw_text($this->character_buffer);
                $gloss['binary_normalized'] = $this->normalize_binary($gloss['binary_raw']);
                $gloss['binary_reduced'] = $this->reduce_binary($gloss['binary_normalized']);
                $gloss['lang'] = isset($this->attribs['xml:lang']) ?  $this->attribs['xml:lang'] : "eng";
                $gloss['gender'] = isset($this->attribs['g_gend']) ? $this->attribs['g_gend'] : null;
                $gloss['gloss_type'] = isset($this->attribs['g_type']) ? $this->attribs['g_type'] : null;
                $this->sense->glosses->append($gloss);
                break;

            case self::ELEMENT_POS:
                $this->sense->poses->append(array('binary_raw' => $this->clean_raw_text($this->character_buffer)));
                break;

            case self::ELEMENT_SENSE_FIELD:
                $this->sense->fields->append(array('binary_raw' => $this->clean_raw_text($this->character_buffer)));
                break;

            case self::ELEMENT_SENSE_MISC:
                $this->sense->miscs->append(array('binary_raw' => $this->clean_raw_text($this->character_buffer)));
                break;

            case self::ELEMENT_SENSE_STAGR:
                $this->sense->stagrs->append(array('binary_raw' => $this->clean_raw_text($this->character_buffer)));
                break;

            case self::ELEMENT_SENSE_STAGK:
                $this->sense->stagks->append(array('binary_raw' => $this->clean_raw_text($this->character_buffer)));
                break;

            case self::ELEMENT_SENSE_XREF:
                $this->sense->xrefs->append(array('binary_raw' => $this->clean_raw_text($this->character_buffer)));
                break;

            case self::ELEMENT_SENSE_ANT:
                $this->sense->ants->append(array('binary_raw' => $this->clean_raw_text($this->character_buffer)));
                break;

            case self::ELEMENT_SENSE_INF:
                $this->sense->infos->append(array(
                    'binary_raw' => $this->clean_raw_text($this->character_buffer),
                    'binary_normalized' => $this->normalize_binary($this->clean_raw_text($this->character_buffer, true))
                ));
                break;

            case self::ELEMENT_SENSE_LSOURCE:
                $lsource = array();
                $lsource['binary_raw'] = $this->clean_raw_text($this->character_buffer, true);
                $lsource['binary_normalized'] = $this->normalize_binary($this->clean_raw_text($this->character_buffer, true));
                $lsource['lang'] = isset($this->attribs['xml:lang']) ? $this->attribs['xml:lang'] : "eng";
                $lsource['type'] = isset($this->attribs['ls_type']) ? $this->attribs['ls_type'] : "full";
                $lsource['wasei'] = isset($this->attribs['ls_wasei']) ? ( strtoupper(substr($this->attribs['ls_wasei'],0,1)) === "Y" ? "Y" : null ) : null;
                $this->sense->lsources->append($lsource);
                break;

            case self::ELEMENT_SENSE_DIAL:
                $this->sense->dials->append(array('binary_raw' => $this->clean_raw_text($this->character_buffer)));
                break;

            case self::ELEMENT_READING_PRI:
                $this->reading->pris->append(array('binary_raw' => $this->clean_raw_text($this->character_buffer)));
                break;

            case self::ELEMENT_KANJI_PRI:
                $this->kanji->pris->append(array('binary_raw' => $this->clean_raw_text($this->character_buffer)));
                break;

            case self::ELEMENT_JMDOCUMENT:
                $this->write_sequence_ids_to_file();
                break;

            case self::ELEMENT_GLOSS_PRI:
                break;

            default:
                throw new DTDError("Unrecognized element name: $name");
                break;
        }
        $this->character_buffer = "";
        $this->attribs = array();
    }


    /**
     * Prepares raw data to be set as the binary fields of a text element
     *
     * @param JMDictStringElement $element   The XML element
     *
     * @return void
     */
    protected function set_binary_fields(JMDictStringElement &$element)
    {
        /*
        $binary_nfc = Unicode::normalize_text($element->binary_raw, Unicode::UTF_NORMALIZE_NFC, self::$ENTITY_ID);
        $element->binary_nfc = $element->binary_raw === $binary_nfc ? null : $binary_nfc;

        $binary_nfd = Unicode::normalize_text($element->binary_raw, Unicode::UTF_NORMALIZE_NFD, self::$ENTITY_ID);
        $element->binary_nfd = $element->binary_raw === $binary_nfd ? null : $binary_nfd;

        $binary_nfkc = Unicode::normalize_text($element->binary_raw, Unicode::UTF_NORMALIZE_NFKC, self::$ENTITY_ID);
        $element->binary_nfkc = $element->binary_raw === $binary_nfkc ? null : $binary_nfkc;

        $binary_nfkd = Unicode::normalize_text($element->binary_raw, Unicode::UTF_NORMALIZE_NFKD, self::$ENTITY_ID);
        $element->binary_nfkd = $element->binary_raw === $binary_nfkd ? null : $binary_nfkd;

        $binary_nfd_casefolded = Unicode::normalize_text($element->binary_raw, Unicode::UTF_NORMALIZE_NFD_CASEFOLD, self::$ENTITY_ID);
        $element->binary_nfd_casefolded = $element->binary_raw === $binary_nfd_casefolded ? null : $binary_nfd_casefolded;

        $binary_nfkd_casefolded = Unicode::normalize_text($element->binary_raw, Unicode::UTF_NORMALIZE_NFKD_CASEFOLD, self::$ENTITY_ID);
        $element->binary_nfkd_casefolded = $element->binary_raw === $binary_nfkd_casefolded ? null : $binary_nfkd_casefolded;
        */

        $element->binary_normalized = $this->normalize_binary($element->binary_raw);
        $element->binary_reduced = $this->reduce_binary($element->binary_normalized);
    }

    /**
     * Normalizes sense gloss text
     *
     * @param string $binary_raw   Binary raw of gloss
     *
     * @return void
     */
    protected function reduce_binary($binary_raw)
    {
        return mb_ereg_replace("[^\w\d]", "", $binary_raw);
        //return Unicode::normalize_text($binary_raw, Unicode::UTF_NORMALIZE_NFKD_CASEFOLD, self::$ENTITY_ID);
    }

    /**
     * Normalizes sense gloss text
     *
     * @param string $binary_raw   Binary raw of gloss
     *
     * @return void
     */
    protected function normalize_binary($binary_raw)
    {
        return mb_convert_case(\Normalizer::normalize($binary_raw, \Normalizer::FORM_KC), MB_CASE_FOLD);
        //return Unicode::normalize_text($binary_raw, Unicode::UTF_NORMALIZE_NFKD_CASEFOLD, self::$ENTITY_ID);
    }

    /**
     * Cleans up raw text
     *
     * @param string $text The input string
     * @param bool $can_be_empty Whether or not the input string can be empty to be considered valid data
     *
     * @return string
     */
    protected function clean_raw_text(string $text, bool $can_be_empty = false)
    {
        $result = $this->validate_string($text, $can_be_empty);
        if($result === false)
        {
            $this->entry->invalid_data = true;
        }
        $val = trim($this->handle_entities($result));
        return strval($val);
    }

    /**
     * Validate the current entry
     *
     * @return bool True if the entry's data is valid, false otherwise
     */
    protected function entry_validate()
    {
        if($this->entry->invalid_data)
        {
            return false;
        }

        if(empty($this->entry->sequence_id)) //remember boolean false evaluates to empty
        {
            $this->logger->sequence_id_missing_or_invalid($this->entry);
            return false;
        }

        if(empty($this->entry->readings))
        {
            $this->logger->missing_reading_element($this->entry);
            return false;
        }

        if(empty($this->entry->senses))
        {
            $this->logger->missing_sense_element($this->entry);
            return false;
        }

        foreach($this->entry->readings as $reading)
        {
            if(empty($reading->binary_raw))
            {
                $this->logger->missing_binary_field($this->entry);
                return false;
            }
        }

        foreach($this->entry->kanjis as $kanji)
        {
            if(empty($kanji->binary_raw))
            {
                $this->logger->missing_binary_field($this->entry);
                return false;
            }
        }

        return true;
    }

    /**
     * Insert the current entry into the db
     *
     * @return void
     */
    protected function insert_entry()
    {
        //if the entry does not contain valid data, it's safe now to skip this entry's processing
        if(false === $this->entry_validate())
        {
            return;
        }

        //set pos child elements for each sense. see comment on the pos element in the dictionary's xml file for explanation before inserting senses
        $pos = "";
        foreach($this->entry->senses as $sense)
        {
            if(!empty($sense->poses))
            {
                $pos = $sense->poses;
            }

            if(!empty($pos))
            {
                $sense->poses = $pos;
            }
        }

        $this->insert_new_entry();
    }

    /**
     * Insert a new entry into the db
     *
     * @param JMDictEntry $entry
     * @return void
     */
    protected function insert_new_entry(JMDictEntry $entry = null)
    {
        if(empty($entry))
        {
            $entry = &$this->entry;
        }

        $entry->entry_uid = $this->jmdb->new_entry($this->entry);

        //insert kanjis
        foreach($entry->kanjis as $kanji)
        {
            $kanji->entry_uid = $entry->entry_uid;
            $kanji->kanji_uid = $this->jmdb->new_kanji($kanji);
        }

        //insert readings
        foreach($entry->readings as $reading)
        {
            $reading->entry_uid = $entry->entry_uid;
            $reading->reading_uid = $this->jmdb->new_reading($reading);
        }

        //identify the kanjis to which the readings are restricted
        foreach($entry->readings as $reading)
        {
            if(!empty($reading->restrs))
            {
                foreach($reading->restrs as &$restr)
                {
                    foreach($entry->kanjis as $kanji)
                    {
                        if($this->binary_compare($restr['binary_raw'], $kanji->binary_raw))
                        {
                            $restr['kanji_uid'] = $kanji->kanji_uid;
                            continue 2;
                        }
                    }
                    $this->logger->restr_target_not_found($entry, $reading);
                }
                unset($restr);
                $this->jmdb->update_restrs($reading);
            }
        }

        //insert senses
        foreach($entry->senses as $sense)
        {
            $sense->entry_uid = $entry->entry_uid;
            $sense->sense_uid = $this->jmdb->new_sense($sense);
        }

        foreach($entry->senses as $sense)
        {
            if(!empty($sense->stagrs))
            {
                foreach($sense->stagrs as &$stagr)
                {
                    foreach($entry->readings as $reading)
                    {
                        if($this->binary_compare($stagr['binary_raw'], $reading->binary_raw))
                        {
                            $stagr['reading_uid'] = $reading->reading_uid;
                            $stagr['sense_uid'] = $sense->sense_uid;
                            continue 2;
                        }
                    }
                    $this->processing_errors_collection->stagr_target_not_found($entry, $sense);
                }
                unset($stagr);
                $this->jmdb->update_stagrs($sense->stagrs, $sense->sense_uid);
            }

            if(!empty($sense->stagks))
            {
                foreach($sense->stagks as &$stagk)
                {
                    foreach($entry->kanjis as $kanji)
                    {
                        if($this->binary_compare($stagk['binary_raw'], $kanji->binary_raw))
                        {
                            $stagk['kanji_uid'] = $kanji->kanji_uid;
                            $stagk['sense_uid'] = $sense->sense_uid;
                            continue 2;
                        }
                    }
                    $this->processing_errors_collection->stagk_target_not_found($entry, $sense);
                }
                unset($stagk);
                $this->jmdb->update_stagks($sense->stagks, $sense->sense_uid);
            }
        }

        return $entry->entry_uid;
    }

    /**
     * Compares to binarys strings for eqaulity
     *
     * @param string $binary1 Input string
     * @param string $binary2 Input string
     *
     * @return bool True if the binary strings are equal, false otherwise
     */
    protected function binary_compare($binary1, $binary2)
    {
        return $binary1 === $binary2 ? true : false;
    }


    /**
     * The parser pass of this class
     *
     * @return void
     *
     * @throws FileIOFailureException If reading temp file fails
     */
    public function parser_pass_2()
    {
        //write any outstanding data to the db
        $this->jmdb->write_all_buffers();

        //aggregate the reference types
        $reference_types = array();

        $ants = $this->jmdb->flush_ants();
        foreach($ants as $ant)
        {
            $reference_types[] = [
                'sense_uid' => $ant->sense_uid,
                'binary_raw' => $ant->binary_raw,
                'ref_type' => "ant"
            ];
        }
        unset($ant);
        unset($ants);

        $xrefs = $this->jmdb->flush_xrefs();
        foreach($xrefs as $xref)
        {
            $reference_types[] = [
                'sense_uid' => $xref->sense_uid,
                'binary_raw' => $xref->binary_raw,
                'ref_type' => "xref"
            ];
        }
        unset($xref);
        unset($xrefs);

        //$quit = false;
        //$log = false;
        //insert reference types into db
        foreach($reference_types as $reference_type)
        {
            //if($quit) return;
            $values = Security::explode_safe(config('mkdict.jmdict_ref_field_delimiter'), $reference_type['binary_raw'], "string");

            /*
            if($reference_type['sense_uid'] == 31)  {
                $log = true;
            } else {
                $log = false;
            }
            if($reference_type['sense_uid'] > 31)  $quit = true;

            if($log) {
                $this->command->info(print_r($reference_type,true));
                $this->command->info(print_r($values, true));
            }
            */

            $results = "";
            $reference_format = count($values);
            $invalid_reference = false;
            switch($reference_format)
            {
                case 1:
                    //the reference is either a reading or kanji entry
                    $results = $this->jmdb->k_or_r_search(trim(strval($values[0])), 0);
                    break;

                case 2:
                    if(is_numeric($values[1]))
                    {
                        //if the second value is a number, then the first value is either a reb or keb
                        $results = $this->jmdb->k_or_r_search(trim(strval($values[0])), intval(trim($values[1])));

                        //if the second value is a number, then the first value is a keb
                        //$results = $this->jmdb->k_search($this->version_id, trim(strval($values[0])), intval(trim($values[1])));
                    }
                    else
                    {
                        //else the first value must be a keb and the second value a reb
                        $results = $this->jmdb->k_and_r_search(trim(strval($values[0])), trim(strval($values[1])), 0);
                    }
                    break;

                case 3:
                    if(!is_numeric($values[2]))
                    {
                        //$this->logger->invalid_reference_type($reference_type, "Invalid reference element. 3rd component is not a valid integer");
                        $results = false;
                    }
                    else
                    {

                        $results = $this->jmdb->k_and_r_search(trim(strval($values[0])), trim(strval($values[1])), intval(trim($values[2])));
                        //if($log) {
                            //$this->command->info("results:");
                            //$this->command->info(print_r($results, true));
                        //}
                    }
                    break;

                default:
                    $this->logger->invalid_reference_type($reference_type, "Invalid reference element format:\n");
                    $invalid_reference = true;
                    break;
            }

            if($invalid_reference) continue;

            switch($reference_type['ref_type'])
            {
                case "ant":
                    $ref_type = 'mk_ants';
                    break;

                case "xref":
                    $ref_type = 'mk_xrefs';
                    break;
            }

            if(false === $results)
            {
                //try the reference type again but with the raw string data, or in other words, assume now the delimiter character used is part of the string data
                if(false === $results = $this->jmdb->k_or_r_search(trim(strval($reference_type['binary_raw'])), 0))
                {
                    $this->logger->invalid_reference_type($reference_type, "Invalid reference type");
                    continue;
                }
            }

            $this->jmdb->new_reference_types($reference_type['sense_uid'], $results, $ref_type, $reference_type['binary_raw']);
        }

        $this->jmdb->write_all_buffers(true);

        $this->tmp_file->unlink();
        $this->jmdb->update_uid_counter();
    }

    /**
     * Write sequence_ids to temp file for later
     *
     * @return void
     */
    protected function write_sequence_ids_to_file()
    {
        $ids_flat = Security::flatten_array($this->sequence_ids);
        $this->tmp_file->write("$ids_flat\n");
        $this->sequence_ids = array();
    }

}
