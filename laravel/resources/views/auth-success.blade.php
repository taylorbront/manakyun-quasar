@extends('app')

@section('content')
<div class="w-full h-full flex flex-col justify-center items-center">
    <p class="text-2xl" >Authentication successful.</p>
    <p class="text-xl mt-6" >Please close this page and return to Manakyun.</p>
    <div class="flex flex-row w-1/2 justify-around items-center mt-8">
        <p><a class="text-blue-500 underline hover:text-blue-700" href="https://www.manakyun.com/help">Help</a></p>
        <p><a class="text-blue-500 underline hover:text-blue-700" href="https://www.manakyun.com">Manakyun.com</a></p>
    </div>
</div>
@endsection
