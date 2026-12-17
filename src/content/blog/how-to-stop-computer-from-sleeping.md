---
title: "How to stop computer from sleeping"
pubDate: "2021-04-25"
description: "How to stop computer from sleeping"
permalink: "/2021/04/how-to-stop-computer-from-sleeping.html"
categories: ["Power Platform"]
---
[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgLochlGrG345o6ZrK6eO6qNJX0fuY75cd8_rgupwtMR2_kG2mkL8IgprrYxGiI-MOX5zhdDpOJRLphgIvhirSSQN12fBq_CDGhWeVI9DUjLy5A-kIUoce_mxQ7BX9t6POMlXMUKqIXBaeV/w400-h268/No+Sleep.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgLochlGrG345o6ZrK6eO6qNJX0fuY75cd8_rgupwtMR2_kG2mkL8IgprrYxGiI-MOX5zhdDpOJRLphgIvhirSSQN12fBq_CDGhWeVI9DUjLy5A-kIUoce_mxQ7BX9t6POMlXMUKqIXBaeV/s875/No+Sleep.png)

  

This is a very generic post, but I felt though this is small thing but can be of good use. So, many times we do run the PowerShell scripts or some processing on our local computer and it is blocked due to the system entering into sleep mode.

Due to which the process gets stopped. There are third-party apps for this but do not rely on installing many 3rd party apps to my system. So I found the script which does the job for me. I know what's written in the script so I am confident while running this script.

Here is the script,

Clear-Host

$myshell \= New-Object \-com "Wscript.Shell"

  

while ($true) {

    Write-Host (\[char\]9829) \-ForegroundColor Red \-NoNewline

    $myshell.sendkeys(".")

    Start-Sleep \-Seconds 300

}

  

Hope this will help you as well, do comment and share if you like it.

  

Happy Coding..!!

Sumit Kanchan