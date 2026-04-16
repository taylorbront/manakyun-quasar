<?php

return [
    'version' => 1,
    'EDRDG_domain' => 'http://ftp.edrdg.org',
    'EDRDG_path' => 'pub/Nihongo/',
    'JMDict_filename' => 'JMdict_e.gz',
    'HTTP_stream_chunk_size' => 4096,
    'max_file_size' => 100e6, //100mb limit on all file sizes
    'GZ_buffer_rw_size' => 2048,
    'parser_stream_read_size' => 4096,
    'merge_buffer_size' => 1024,
    'element_buffer_size' => 512,
    'dtd_max_len' => pow(2,18),
    'string_max_byte_len' => 1024,
    'int_array_max_size' => 2048,
    'jmdict_ref_field_delimiter' => "\xE3\x83\xBB", //・
    'export_block_size' => 500,
    // file paths are relative to laravels storage_path() (usuallly laravel/storage/app)
    'tmp_dir' => join(DIRECTORY_SEPARATOR, ['jmdict', 'temp']),
    'log_dir' => join(DIRECTORY_SEPARATOR, ['jmdict', 'logs']),
    //'export_dir' => __DIR__ . '/var/exports',
    'dictionary_dir'  => join(DIRECTORY_SEPARATOR, ['jmdict', 'dictionary']),
    'posttag_dir' => join(DIRECTORY_SEPARATOR, ['src', 'services', 'database'])
];
