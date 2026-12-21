<?php

class PizzaPi
{
    public function calculateDoughRequirement($pizzas, $persons)
    {
        $grams = $pizzas * (($persons *20) + 200);
        return $grams;  
    }

    public function calculateSauceRequirement($pizzas, $sauceCanVolume)
    {
        $saucePerPizza = 125;
        $cansOfSauce = $pizzas * $saucePerPizza/ $sauceCanVolume;
        return $cansOfSauce;
    }

    public function calculateCheeseCubeCoverage($cheeseDimension, $thickness, $diameter)
    {
        $pizzas = ($cheeseDimension**3) / ($thickness * pi() * $diameter);
        return floor($pizzas);
     }

    public function calculateLeftOverSlices($pizzas, $friends)
    {
        $totalSlice = $pizzas * 8;
        return $totalSlice % $friends;
    }
}
