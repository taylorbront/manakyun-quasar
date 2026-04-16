<?php

namespace App\MKDict\Exception;

/**
 * FatalException
 *
 * @author Taylor B <taylorbrontario@riseup.net>
 */
abstract class FatalException extends \Exception
{
    protected $stack_trace;

    /**
     * @return string
     */
    public abstract function get_message();

    /**
     * Constructor
     *
     * @param array $stack_trace The returned value of debug_backtrace()
     */
    public function __construct(array $stack_trace)
    {
        $this->stack_trace = $stack_trace;
    }

    /**
     * Return the back trace
     *
     * @return array
     */
    public function get_stack_trace()
    {
        return $this->stack_trace;
    }
}
