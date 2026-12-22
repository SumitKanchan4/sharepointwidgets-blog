---
title: "Adding Script Editor web part to SharePoint classic page using PowerShell"
pubDate: "2021-01-08"
description: "Adding Script Editor web part to SharePoint classic page using PowerShell"
permalink: "/2021/01/adding-script-editor-web-part-to.html"
categories: ["PowerShell & PnP", "SharePoint Online", "Power Platform", "SPFx & Dev"]
---
 Hi friends,

When we are migrating the SharePoint on-prem to SharePoint online, we need to tell the users about the site is migrated and there are multiple ways of doing it. One of them is to add the redirection script on the page so that the user will get redirected by itself to the newly migrated site.

[![Adding Script Editor webpart to SharePoint classis page using powershell](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgCZGiOLNK9oJfPtUdSqT7XyLNkAqgXR5A3_-cvTOr_jKddAywuyRlzMtWORvr1vTENmfFN47W7yVLZ052f2Djk78qMKD9X7X0Vc0Tci5W92L_QEP0ZdKoapcTzn_CD1re766Wuc44hf3nd/w400-h266/luca-bravo-XJXWbfSo2f0-unsplash.jpg "Adding Script Editor webpart to SharePoint classis page using powershell")](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgCZGiOLNK9oJfPtUdSqT7XyLNkAqgXR5A3_-cvTOr_jKddAywuyRlzMtWORvr1vTENmfFN47W7yVLZ052f2Djk78qMKD9X7X0Vc0Tci5W92L_QEP0ZdKoapcTzn_CD1re766Wuc44hf3nd/s2048/luca-bravo-XJXWbfSo2f0-unsplash.jpg)

  

  

In this blog, I will be showing how to add the script editor web part using the PowerShell and add the script as well.

## Problem Statement

I have a SharePoint list where all the old sites and new sites are mapped. Need to read all the items and add the script editor web part along with the script for the redirection of the page to the new site URL.

Script added - It highlights the page and redirects the user to the new site after 10 seconds.

Note: If there is a need to change in the script, do change in the $WebPartXml variable.

  

  

Hope this script will save a lot of time and will help you.

Happy Coding..!!