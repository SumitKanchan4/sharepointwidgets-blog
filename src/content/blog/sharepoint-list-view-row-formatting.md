---
title: "SharePoint List View Row Formatting: Deployment Schedule"
pubDate: "2020-08-04"
description: "SharePoint List View Row Formatting: Deployment Schedule"
permalink: "/2020/08/sharepoint-list-view-row-formatting.html"
categories: ["SharePoint Online", "Modern JS / TypeScript"]
---
Hi Friends,

  

Many of us have maintains the deployment schedule in SharePoint List and with a lot of columns and information, it is really painful to have a view with all relevant information. Today I had worked on the SharePoint Deployment Schedule list to give it an interactive view so that one can know about the status one first sight.

  

[![SharePoint List View Row Formatting: Deployment Schedule](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhV0kPxEpnfSdZNMz3Gk4obmul9p3DSD1890w0ZHPXnWNLPyxPe1cKjuXQMQ806fWo-cwCm0mRDTdKTJ2J-n2HlK_UZGqzPZAtSdWRn2hwilbzYJ85st53lyeNTWwz-bFVMrOycAkw-sMZX/w640-h360/DeploymentSchedule.png "SharePoint List View Row Formatting: Deployment Schedule")](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhV0kPxEpnfSdZNMz3Gk4obmul9p3DSD1890w0ZHPXnWNLPyxPe1cKjuXQMQ806fWo-cwCm0mRDTdKTJ2J-n2HlK_UZGqzPZAtSdWRn2hwilbzYJ85st53lyeNTWwz-bFVMrOycAkw-sMZX/s1422/DeploymentSchedule.png)

  

### [Code can be found here](https://github.com/SumitKanchan4/SP-List-Formatting/tree/master/Row%20Formatting/Deployment%20Schedule)

  

With the help of JSON, the view displays the current status of the deployment for different environments, the responsible person, and the spring in which it was to be deployed.

There are two views,

#### List View

[![SharePoint List View Row Formatting: Deployment Schedule](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiSV6eoLI-r15ihwBrCloJTQKVSBO7aK3_5dW26g0aWmmoyGv8t89vc9t5t78qdvOBJIxdci-2AftszptW3ZxxI7pcXy-lk0cdp_oOYRL6lQRcoEmf7EZ1VCBGXBJVg02Zlq-kZoAyw9-Es/w640-h297/DeploymentScheduleListView.png "SharePoint List View Row Formatting: Deployment Schedule")](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiSV6eoLI-r15ihwBrCloJTQKVSBO7aK3_5dW26g0aWmmoyGv8t89vc9t5t78qdvOBJIxdci-2AftszptW3ZxxI7pcXy-lk0cdp_oOYRL6lQRcoEmf7EZ1VCBGXBJVg02Zlq-kZoAyw9-Es/s1941/DeploymentScheduleListView.png)

  

#### Tile View

[![SharePoint List View Row Formatting: Deployment Schedule](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiBkSGtqjMKAj7GOGpyDz8I4VrgDUB8sRhY8-2N6k3baYVCKXoE1bJyIerCscjxZOXEK7csziP50WDhe4vWlLHqNEnjj-QplFzgNH6iD8Av1GGjV2t99zQL0Bl_-g7aO0EsOlbZoMePUchp/w640-h155/DeploymentScheduleTileView.png "SharePoint List View Row Formatting: Deployment Schedule")](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiBkSGtqjMKAj7GOGpyDz8I4VrgDUB8sRhY8-2N6k3baYVCKXoE1bJyIerCscjxZOXEK7csziP50WDhe4vWlLHqNEnjj-QplFzgNH6iD8Av1GGjV2t99zQL0Bl_-g7aO0EsOlbZoMePUchp/s1800/DeploymentScheduleTileView.png)

  

To get the view following columns will be needed

*   Title
*   Application
*   Package Version
*   Status
*   QA Deployment
*   UAT Deployment
*   PROD Deployment
*   Responsible
*   QA Deployment Sprint
*   UAT Deployment Sprint
*   PROD Deployment Sprint

  

Hope this post will help you.

  

  

Happy Coding..!!

#Microsoft #SharePointWidgets #ListViewFormatting