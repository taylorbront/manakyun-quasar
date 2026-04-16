<?php


namespace App\MKDict\DTD;

use App\MKDict\FileResource\FileResource;
use App\MKDict\DTD\Canonicalizable;
use App\MKDict\DTD\DTDParser;

/**
 * Class representing a DTD
 *
 * @author Taylor B <taylorbrontario@riseup.net>
 */
class DTD implements Canonicalizable
{
    public $raw;
    public $canonical;
    public $version;
    public $dictionary_version;
    public $version_id;

    public $document_name;
    public $elements;
    public $attributes;
    public $entities, $entities_flat;

    protected $file;
    protected $dtd_parser;

    /**
     * Constructor
     *
     * @param FileResource $file The dictionary file
     */
    public function __construct(FileResource $file)
    {
        if(!empty($file))
        {
            $this->dtd_parser = new DTDParser($file);
        }

    }

    /**
     * Translate xml entities from shorthand to longform
     *
     * @param string $entity_raw The shorthand entity form
     */
    public function translate_entity($entity_raw)
    {
        return isset($this->entities_flat[$entity_raw]) ? $this->entities_flat[$entity_raw] : $entity_raw;
    }

    /**
     * Check for two canonicalizable objects for equality
     *
     * @param \MKDict\DTD\Canonicalizable $dtd
     *
     * @return bool True if canonicalized forms are eqaul, false otherwise
     */
    public function is_equal(Canonicalizable $dtd)
    {
        return $this->canonical === $dtd->canonical;
    }

    /**
     * @return void
     */
    public function canonicalize()
    {
        $this->canonical = $this->dtd_parser->canonicalize();
        $this->raw = $this->dtd_parser->get_raw();
        $this->document_name = $this->dtd_parser->get_document_name();
        $this->elements = $this->dtd_parser->get_elements();
        $this->attributes = $this->dtd_parser->get_attributes();
        $this->entities = $this->dtd_parser->get_entities();

        foreach($this->entities as $entity)
        {
            $this->entities_flat[$entity['name']] = $entity['value'];
        }
    }

    /**
     * Serialize returns canonical form as a string
     *
     * @return string
     */
    public function serialize()
    {
        return $this->canonical;
    }

    /**
     * Unserialize
     *
     * @param type $canonicalizable
     */
    public function unserialize($canonicalizable)
    {

    }
}
