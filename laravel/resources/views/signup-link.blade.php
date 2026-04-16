@extends('app')

@section('content')
@if ($used)
<div class="w-full h-full flex flex-col justify-center items-center">
    <p class="text-2xl" >This sign-up link has already been used.</p>
    <p class="text-xl mt-6" >If you are still having trouble signing up, please contact us.</p>
    <div class="flex flex-row w-1/2 justify-around items-center mt-8">
        <p><a class="text-blue-500 underline hover:text-blue-700" href="https://www.manakyun.com/help">Help</a></p>
        <p><a class="text-blue-500 underline hover:text-blue-700" href="https://www.manakyun.com">Manakyun.com</a></p>
    </div>
</div>
@elseif (!$valid)
<div class="w-full h-full flex flex-col justify-center items-center">
    <p class="text-2xl" >This sign-up link is not valid.</p>
    <div class="flex flex-row w-1/2 justify-around items-center mt-8">
        <p><a class="text-blue-500 underline hover:text-blue-700" href="https://www.manakyun.com/help">Help</a></p>
        <p><a class="text-blue-500 underline hover:text-blue-700" href="https://www.manakyun.com">Manakyun.com</a></p>
    </div>
</div>
@elseif ($expired)
<div class="w-full h-full flex flex-col justify-center items-center">
    <p class="text-2xl" >Your sign-up link has expired.</p>
    <p class="text-xl mt-6" >You can request another login from Manakyun and try again.</p>
    <div class="flex flex-row w-1/2 justify-around items-center mt-8">
        <p><a class="text-blue-500 underline hover:text-blue-700" href="https://www.manakyun.com/help">Help</a></p>
        <p><a class="text-blue-500 underline hover:text-blue-700" href="https://www.manakyun.com">Manakyun.com</a></p>
    </div>
</div>
@else
<div class="w-full h-full flex flex-col justify-center items-center">
    <p class="text-2xl" >Your sign up process is almost complete.</p>
    <p class="text-xl mt-6" >Close this browser tab and return to Manakyun to complete the sign up process.</p>
    <div class="flex flex-row w-1/2 justify-around items-center mt-8">
        <p><a class="text-blue-500 underline hover:text-blue-700" href="https://www.manakyun.com/help">Help</a></p>
        <p><a class="text-blue-500 underline hover:text-blue-700" href="https://www.manakyun.com">Manakyun.com</a></p>
    </div>
</div>
@endif
@endsection
