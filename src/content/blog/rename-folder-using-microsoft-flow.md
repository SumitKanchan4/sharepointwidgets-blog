---
title: "Rename Folder using Microsoft Flow / Power Automate in a Document Library in SharePoint Online"
pubDate: "2020-07-22"
description: "Rename Folder using Microsoft Flow / Power Automate in a Document Library in SharePoint Online"
permalink: "/2020/07/rename-folder-using-microsoft-flow.html"
categories: ["Power Platform", "SharePoint Online"]
---
Hi Friends,

  

Today blog is about renaming the folder in the document library using the MS FLOW or MS Power Automate. When I started working on this it seems to be an easy job, but if you look into the connectors you'll find it really difficult as there is no straight forwards connector to do the job.

  

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgScj7w1DG4YRHi5qj2vdNJS2_BgiuQztGPsL9UcaqvAsgjV6plKDG69ldN6Kq6ad4_K3Gf7gomIgrLJ4M2AL701iH-xMIIlygqBuiL6xf54qQwFC6TCfWDxjgP3iuWOx-dkgHIp6Dj-Nctbr_BgQzkoXi-t6Sj4ltt999sNDPnioY1JYf2inJNgBYjzg/w400-h176/PowerAutomate.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgScj7w1DG4YRHi5qj2vdNJS2_BgiuQztGPsL9UcaqvAsgjV6plKDG69ldN6Kq6ad4_K3Gf7gomIgrLJ4M2AL701iH-xMIIlygqBuiL6xf54qQwFC6TCfWDxjgP3iuWOx-dkgHIp6Dj-Nctbr_BgQzkoXi-t6Sj4ltt999sNDPnioY1JYf2inJNgBYjzg/s2834/PowerAutomate.png)

  

  

  

## Issues encountered

*   If you try using the "**Get Folder Metadata**" connector, you'll not be able to get the ID of the folder as it is returning as the negative value.
*   If you get the ID somehow and try to update the folder name using the "**Update File Properties**" connector, you'll end up renaming only the title of the folder, but it will still have the old name as the display name which in case is again a failure.
*   There is no other connector which can be utilized to achieve the task of renaming the folder in a document library directly.

  

## Solution

The solution is a simple three-step (at least in this example).

  

### Step 1: Initialize variables

In case you are computing values for the old name and new name, get them into the variables. In this case, I have added them to the variables

  

[![Rename Folder using Microsoft Flow / Power Automate in a Document Library in SharePoint Online](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjtaSZZvUYTw3uwJLFaWo2HMCAFOQ47R86pNEgg1ZXlUqQBzvewwqN7sYB4W4XJlRPz0IRXsDBwvxHVOpjfUJ5G-iHip3T7EGaTUQ-unNP3xaMtuPyy94NwxAdinLnZV2jhsRcUM3F1_BLx/w625-h158/VariableInitialize.png "Rename Folder using Microsoft Flow / Power Automate in a Document Library in SharePoint Online")](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjtaSZZvUYTw3uwJLFaWo2HMCAFOQ47R86pNEgg1ZXlUqQBzvewwqN7sYB4W4XJlRPz0IRXsDBwvxHVOpjfUJ5G-iHip3T7EGaTUQ-unNP3xaMtuPyy94NwxAdinLnZV2jhsRcUM3F1_BLx/s1031/VariableInitialize.png)

  

### Step 2: Use of "Send an HTTP Request to SharePoint" connector

This is the only way to rename the folder. Add the following configuration:

  

**Site Address:** <Address to your site>

**Method:** "POST"

**Uri:** "\_api/web/GetFolderByServerRelativeUrl('Shared Documents/FolderName')/ListItemAllFields"

**Headers**: 

*   If-Match: \*
*   X-HTTP-Method: MERGE
*   Accept: Application/json;odata-verbose

**Body**: {

              "Title": "NEW FOLDER NAME",

              "FileLeafRef": "NEW FOLDER NAME"

            }

  

[![Rename Folder using Microsoft Flow / Power Automate in a Document Library in SharePoint Online](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiXTzhVtaDfjiTVo3s-yT08o4NQCdPL5PHm4ShlOp396S6Jv3hh1j42AYTD8aK_JF3WdtWZM3fWpNBb7fdUqcCPaix7leqDsEOMLlARNjbWlRa_3w9StrprnF86-bSc9E2i2xndDku1xiYB/w625-h501/FLOW+Connector.png "Rename Folder using Microsoft Flow / Power Automate in a Document Library in SharePoint Online")](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiXTzhVtaDfjiTVo3s-yT08o4NQCdPL5PHm4ShlOp396S6Jv3hh1j42AYTD8aK_JF3WdtWZM3fWpNBb7fdUqcCPaix7leqDsEOMLlARNjbWlRa_3w9StrprnF86-bSc9E2i2xndDku1xiYB/s982/FLOW+Connector.png)

  

  

### Step 3: Test Your Flow

Now test your flow, and you'll see that the folder name is now renamed to the new name.

  

[![Rename Folder using Microsoft Flow / Power Automate in a Document Library in SharePoint Online](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiUH8jlrvy0oh2VXiyVwCt_FATg8i9JoTkX3LutDyjpPfYjyNC9MrWf_sOpMm-1nFOhB8Q5SVqGY8zNNjCC-32BoCNrBDK0GbF7UpsGtf1Chm6_8RDiYN1_A7bCxFcx3GTLWA8Q9iwsdL2x/w576-h976/ConnectorResult.png "Rename Folder using Microsoft Flow / Power Automate in a Document Library in SharePoint Online")](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiUH8jlrvy0oh2VXiyVwCt_FATg8i9JoTkX3LutDyjpPfYjyNC9MrWf_sOpMm-1nFOhB8Q5SVqGY8zNNjCC-32BoCNrBDK0GbF7UpsGtf1Chm6_8RDiYN1_A7bCxFcx3GTLWA8Q9iwsdL2x/s1125/ConnectorResult.png)

  

  

Hope this article would have helped you

  

Happy Coding..!!

#PowerAutomate #Microsoft #SharePointWidgets