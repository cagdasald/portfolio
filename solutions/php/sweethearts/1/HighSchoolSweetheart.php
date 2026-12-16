<?php

class HighSchoolSweetheart
{
    public function firstLetter(string $name): string
    {
        $trimmedName = trim($name);
        $firstLetter = mb_substr($trimmedName, 0, 1);
        return $firstLetter;
    }

    public function initial(string $name): string
    {
        $firstLetter = $this->firstLetter($name);
        $initial = mb_strtoupper($firstLetter) . ".";
        return $initial;
    }

    public function initials(string $name): string
    {
        $exploded = explode(" ", $name);
        $firstLetter = $this->initial($exploded[0]);
        $secondLetter = $this->initial($exploded[1]);
        return $firstLetter . " " . $secondLetter;
    }

    public function pair(string $sweetheart_a, string $sweetheart_b): string
    {
        $a = $this->initials($sweetheart_a);
        $b = $this->initials($sweetheart_b);
         return <<<EOT
     ******       ******
   **      **   **      **
 **         ** **         **
**            *            **
**                         **
**     $a  +  $b     **
 **                       **
   **                   **
     **               **
       **           **
         **       **
           **   **
             ***
              *
EOT;
    }
}
