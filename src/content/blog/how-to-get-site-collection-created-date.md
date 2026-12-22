---
title: "How to get site collection created date in SharePoint Online"
pubDate: "2021-05-20"
description: "How to get site collection created date in SharePoint Online"
permalink: "/2021/05/how-to-get-site-collection-created-date.html"
categories: ["PowerShell & PnP", "Power Platform", "SharePoint Online"]
---
[![How to get site collection created date in SharePoint Online](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiE-faKXZq9fpAsK4SdZjfaEAc67148fT6bliC9bh6VJRInsdQoIP6xnAUUuaL4AyO8Yn868yKwib0rGyDFstv_t8RGU3OC5ZNKW4cremI2xTM49jYwWDm8tucTNQrBurcVvPlHSUXJEvKB/w400-h243/Question.png "How to get site collection created date in SharePoint Online")](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiE-faKXZq9fpAsK4SdZjfaEAc67148fT6bliC9bh6VJRInsdQoIP6xnAUUuaL4AyO8Yn868yKwib0rGyDFstv_t8RGU3OC5ZNKW4cremI2xTM49jYwWDm8tucTNQrBurcVvPlHSUXJEvKB/s787/Question.png)

  

  

## Q: How to get the site collection created date in SharePoint online

### Answer: 

This can be done using the PnP SharePoint commands

  

$connection \= Connect-PnPOnline \-Url "<SITE URL>" \-ReturnConnection \-UseWebLogin

$web \= Get-PnPWeb \-Includes Created \-Connection $connection

Write-Host $web.Created

  
  
  
Happy Coding...!!!