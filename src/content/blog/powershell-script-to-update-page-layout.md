---
title: "PowerShell Script to update Page Layout in SharePoint online using PnP"
pubDate: "2019-02-16"
description: "PowerShell Script to update Page Layout in SharePoint online using PnP"
permalink: "/2019/02/powershell-script-to-update-page-layout.html"
categories: ["SharePoint Online", "Power Platform", "SPFx & Dev", "PowerShell & PnP"]
---
Hi Friends,  
  
I have came across a very common requirement where I need to update the page layout of the SharePoint online page (classic page), but I think same can be used to update the page layout to the modern SharePoint site.  
  

[![https://www.sharepointwidgets.com/](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjnU3aOSBG_BFUvwiGvkJmZ1VkFrixnYfy0B2lcPjDakJw1KSXPRWcIiEXS1MVIzxzvc_z7jhyphenhyphend3OD2fFTgjG5KvOmTseZ6jrBxdcUcRCPsf2dCrwDUR1mKUbxOEeb_3si_vgf4-yGnLA4g/s320/spv5.png "https://www.sharepointwidgets.com/")](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjnU3aOSBG_BFUvwiGvkJmZ1VkFrixnYfy0B2lcPjDakJw1KSXPRWcIiEXS1MVIzxzvc_z7jhyphenhyphend3OD2fFTgjG5KvOmTseZ6jrBxdcUcRCPsf2dCrwDUR1mKUbxOEeb_3si_vgf4-yGnLA4g/s1600/spv5.png)

  
  
For this I have written a PowerShell script which will update the pages from a specif page layout to the desired page layout. In this script I have also taken care if you are updating the page layout of the subsite, than also this script will handle the scenario.  
  
There are 2 parameters which you need to update  

*   Old page layout title
*   New page layout title

  

The updation due to this script will not change the modified by as well as modified date, so the original data is not lost.

  

  

  

Please provide your comment if you feel that something can be enhanced in the script or if there is any issue