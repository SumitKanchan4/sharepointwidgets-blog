---
title: "Retrieve SharePoint List Item Versions in SharePoint Online using PnP"
pubDate: "2021-02-03"
description: "Retrieve SharePoint List Item Versions in SharePoint Online using PnP"
permalink: "/2021/02/retrieve-sharepoint-list-item-versions.html"
categories: ["PowerShell & PnP", "SharePoint Online"]
---
[![Retrieve List Item Versions in SharePoint Online using PnP @SharePointWidgets.com](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgR5LsfmfLxuh2Z4orPyGdiu6lHVvMeUHjuR5GO3xWv3K8C2phwlMW-UqG3cadcWuawU-50SQImodXIFY2YeW-8HQHpzlkfANyLM5x_47LX3EyzFGrMhtqisN1LfHLkDxYGkJ3oHn6Ajdvk/w320-h240/version.png "Retrieve List Item Versions in SharePoint Online using PnP @SharePointWidgets.com")](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgR5LsfmfLxuh2Z4orPyGdiu6lHVvMeUHjuR5GO3xWv3K8C2phwlMW-UqG3cadcWuawU-50SQImodXIFY2YeW-8HQHpzlkfANyLM5x_47LX3EyzFGrMhtqisN1LfHLkDxYGkJ3oHn6Ajdvk/s495/version.png)

  
 

In many cases, we need to identify the versions of the SharePoint List Item. So here is the way to get all the versions of the item using PnP.

  

function Get-ItemVersion {

     param ($spURL, $spListTitle)

     $checked \= (\[char\]8730)

     Write-Host "Creating connection to the SharePoint Online....." \-ForegroundColor Yellow \-NoNewline

    $spConnection \= Connect-PnPOnline \-Url $spURL \-UseWebLogin \-ReturnConnection \-ErrorAction Stop

    Write-Host $checked \-ForegroundColor Green

  

     Write-Host "Reading list items from '$listTitle'....." \-ForegroundColor Yellow \-NoNewline

     $listItems \= Get-PnPListItem \-List $spListTitle \-PageSize 5000  \-Connection $spConnection \-ErrorAction Stop     

     Write-Host $checked" ($($listItems.Count) in $(((Get-Date) \- $start).Seconds) sec)" \-ForegroundColor Green

  

     $listItems | ForEach-Object {

         $listItem \= $\_

  

         $versions \= Get-PnPProperty \-ClientObject $listItem \-Property Versions

  

# Get the latest version

         $version \= $versions | Sort-Object { $\_.VersionId } | Select-Object \-Last 1

  

         # To access the field Values

         $id \= $version.FieldValues\["ID"\]        

    }

}

  

In this way, you can access all the versions of the SharePoint List Item.

  

Happy Coding..!!