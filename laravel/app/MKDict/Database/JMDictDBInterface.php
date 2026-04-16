<?php

namespace App\MKDict\Database;

/**
 * Interface JMDictEntity
 *
 * @author Taylor B <taylorbrontario@riseup.net>
 *
 * @todo need to create an IDList class to typify vars like $sequence_ids_flat
 */
interface JMDictDBInterface
{
    /**
     * Create new entry
     *
     * @param \MKDict\Database\JMDictEntity $entry
     * @param int $version_id The dictionary version
     */
    public function new_entry(JMDictEntity $entry);

    /**
     * Create new kanji
     *
     * @param \MKDict\Database\JMDictEntity $kanji
     * @param int $version_id The dictionary version
     */
    public function new_kanji(JMDictEntity $kanji);

    /**
     * Create new reading
     *
     * @param \MKDict\Database\JMDictEntity $reading
     * @param int $version_id The dictionary version
     */
    public function new_reading(JMDictEntity $reading);

    /**
     * Create new sense
     *
     * @param \MKDict\Database\JMDictEntity $sense
     * @param int $version_id The dictionary version
     */
    public function new_sense(JMDictEntity $sense);

}
