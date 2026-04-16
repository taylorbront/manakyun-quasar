<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Role extends Model
{
    use HasFactory;

    const USER = 'USER'; //default users
    const ADMIN = 'ADMIN';
    const DEVELOPER = 'DEVELOPER';
    const TESTER = 'TESTER';
    const ROLE_TYPES = [self::USER, self::ADMIN, self::DEVELOPER, self::TESTER];

    /**
     * The attributes that are mass assignable.
     *
     * @var array
     */
    protected $fillable = [
        'name', 'email', 'description',
    ];

    public function users()
    {
        return $this->belongsToMany(User::class);
    }

    public function isAdmin()
    {
        return strcasecmp($this->name, self::ADMIN) == 0;
    }

    /* static function getRole($roleString) {
        switch($roleString) {
            case self::ADMIN:
                return self::ADMIN;
            case self::DEVELOPER:
                return self::DEVELOPER;
            case self::TESTER:
                return self::TESTER;
            default:
                return null;
        }
    } */
}
