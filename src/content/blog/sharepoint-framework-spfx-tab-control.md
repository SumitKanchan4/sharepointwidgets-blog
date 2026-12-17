---
title: "SharePoint Framework (SPFx) Tab Control (react)"
pubDate: "2019-09-02"
description: "SharePoint Framework (SPFx) Tab Control (react)"
permalink: "/2019/09/sharepoint-framework-spfx-tab-control.html"
categories: ["SPFx & Dev"]
---
Hi Friends,  
  
This time I have worked upon a tab control which is still missing from Microsoft sample collection. I personally felt this tab control webpart can be of use in many scenarios.  
  

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgxp7YfP6F1rDsTElWvMiM9CfzIQDyGdOw-zpdPLQg6_H7veqPtBHo5Gn6ZuqDYAm_oBUON2nEAJTWeGxpEiNmNCOibRq-TbZtPt1mBmPEVKb4JAYdNw50tuaiRqauK_mW0rEWePT1swJ72/s320/spv5.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgxp7YfP6F1rDsTElWvMiM9CfzIQDyGdOw-zpdPLQg6_H7veqPtBHo5Gn6ZuqDYAm_oBUON2nEAJTWeGxpEiNmNCOibRq-TbZtPt1mBmPEVKb4JAYdNw50tuaiRqauK_mW0rEWePT1swJ72/s1600/spv5.png)

  
I have used the Rich Text editor for the implementation, where whenever a new tab is added , the text editor automatically gets associated with the tab. Since it is the rich text editor so you can do almost everything you want to display with all the custom formatting options available.  
  
**[Source Code on GitHub](https://github.com/SumitKanchan4/SPFx-Tab-Control)**  
  

### Features !

*   No configuration for the webpart to use
*   Safe and fast as there is no external saving of data
*   Rich Text editor increases lot of possibilities how you use it
*   Light weight control

  

### Installation

$ npm install
$ gulp clean
$ gulp bundle --ship
$ gulp package-solution --ship

  
Below are some of the images that demonstrates the webpart.  
  
  

### View Mode

[![SharePoint Framework (SPFx) Tab Control (react)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhCKpYaqembpkJUuZpT4KPrPYctiq3QCq2k1PfP1rjcH8_K6eeJHt5eU6ern502BC_6YnCrAROjqYjdm5Bubh7Rl3i40nCqTNs8N2hbx856q4pWcByknUELTZ1Fp_zQwSyMZoPXktxApqAb/w625-h435/SPFxTab-ViewMode.png "SharePoint Framework (SPFx) Tab Control (react)")](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhCKpYaqembpkJUuZpT4KPrPYctiq3QCq2k1PfP1rjcH8_K6eeJHt5eU6ern502BC_6YnCrAROjqYjdm5Bubh7Rl3i40nCqTNs8N2hbx856q4pWcByknUELTZ1Fp_zQwSyMZoPXktxApqAb/s1600/SPFxTab-ViewMode.png)

  

### Edit Mode

[![SharePoint Framework (SPFx) Tab Control (react)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEil_bgCZrmni20WEI-5lzq8lahYCTBo76m9aocflz4rQJxfbT6krKhNq9ibco4PZyMpJV1DbFqltM-IujJZ7-yIcDqCFBhEIeR872lRjNlM7TrjeDJ-5Y2_konJqt88N0htqAjK-hTnPV5u/w625-h458/SPFxTab-EditMode.png "SharePoint Framework (SPFx) Tab Control (react)")](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEil_bgCZrmni20WEI-5lzq8lahYCTBo76m9aocflz4rQJxfbT6krKhNq9ibco4PZyMpJV1DbFqltM-IujJZ7-yIcDqCFBhEIeR872lRjNlM7TrjeDJ-5Y2_konJqt88N0htqAjK-hTnPV5u/s1600/SPFxTab-EditMode.png)

  

Please provide your comments , if you need any more feature or how you like the control.

  

Happy Coding

Sumit Kanchan

#SharePointWidgets #SharePointFramework