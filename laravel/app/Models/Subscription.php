<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Subscription extends Model
{
    const PACKAGE_1 = 'premium_1';
    const PACKAGE_2 = 'premium_2';
    const PACKAGE_TYPES = [self::PACKAGE_1, self::PACKAGE_2];

    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var array
     */
    protected $fillable = [
        'user_id', 'active', 'activation_date', 'termination_date', 'daily_rate', 'package'
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
