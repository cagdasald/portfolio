<?php

class Lasagna
{
    public function expectedCookTime()
    {
        $total_cook_time = 40;
        return $total_cook_time;
    }

    public function remainingCookTime($elapsed_minutes)
    {
        $total_cook_time = $this->expectedCookTime();
        return $total_cook_time - $elapsed_minutes;
    }

    public function totalPreparationTime($layers_to_prep)
    {
        $minutes_per_layer= 2;
        return $layers_to_prep * $minutes_per_layer;
    }

    public function totalElapsedTime($layers_to_prep, $elapsed_minutes)
    {
        return $elapsed_minutes + $this->totalPreparationTime($layers_to_prep);
    }

    public function alarm()
    {
        return "Ding!";
    }
}
