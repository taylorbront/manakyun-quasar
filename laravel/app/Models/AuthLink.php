<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Contracts\Encryption\DecryptException;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;
use Carbon\Carbon;

class AuthLink extends Model
{
    /**
     * The attributes that are mass assignable.
     *
     * @var array
     */
    protected $fillable = [
        'auth_type', 'client_id', 'link_token', 'secret', 'link_id', 'email', 'user_id', 'visited', 'used', 'created_at', 'expires'
    ];

    /**
     * Indicates if the model should be timestamped.
     *
     * @var bool
     */
    public $timestamps = false;

    public function isAuthLinkExpired() {
        return (Carbon::now())->greaterThanOrEqualTo(new Carbon($this->expires));
    }

    public function visitAuthLink(): bool {
        if(!$this->used && !$this->isAuthLinkExpired()) {
            $this->visited = true;
            $this->save();
            return true;
        }
        return false;
    }

    public function useAuthLink(): bool {
        if(!$this->used && !$this->isAuthLinkExpired()) {
            $this->used = true;
            $this->save();
            return true;
        }
        throw ValidationException::withMessages(['secret' => 'Auth link already used, cannot use again.']);
    }

    public function validateAuthLink($encrypted_secret): bool {
        $decrypted_secret = '';
        try {
            $decrypted_secret = Crypt::decryptString($encrypted_secret);
        } catch (DecryptException $e) {
            throw ValidationException::withMessages(['secret' => 'Could not decrypt auth link secret.']);
        }

        if($this->used) {
            throw ValidationException::withMessages(['link' => 'auth link already used.']);
        }
        if(!$this->visited) {
            throw ValidationException::withMessages(['link' => 'auth link has not been verified yet.']);
        }
        if($this->isAuthLinkExpired()) {
            throw ValidationException::withMessages(['link' => 'Auth link expired.']);
        }

        if(!Hash::check($decrypted_secret, $this->secret))
            throw ValidationException::withMessages(['data' => 'Auth link secrets dont match']);

        return true;
    }
}
