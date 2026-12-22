---
title: "SharePoint Framework Weather webpart"
pubDate: "2017-11-11"
description: "SharePoint Framework Weather webpart"
permalink: "/2017/11/sharepoint-framework-weather-webpart.html"
categories: ["SharePoint Online", "SPFx & Dev"]
---
Hi Friends,

  

I have come up with a weather webpart, to let you know about the weather outside event when you are working inside. Weather webpart is the most common webpart many of the user love to have them on their site.

  

  

[![https://www.sharepointwidgets.com](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjnU3aOSBG_BFUvwiGvkJmZ1VkFrixnYfy0B2lcPjDakJw1KSXPRWcIiEXS1MVIzxzvc_z7jhyphenhyphend3OD2fFTgjG5KvOmTseZ6jrBxdcUcRCPsf2dCrwDUR1mKUbxOEeb_3si_vgf4-yGnLA4g/s1600/spv5.png "SharePoint Widgets")](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjnU3aOSBG_BFUvwiGvkJmZ1VkFrixnYfy0B2lcPjDakJw1KSXPRWcIiEXS1MVIzxzvc_z7jhyphenhyphend3OD2fFTgjG5KvOmTseZ6jrBxdcUcRCPsf2dCrwDUR1mKUbxOEeb_3si_vgf4-yGnLA4g/s1600/spv5.png)

  

So, I have created a weather webpart which fetches its data from yahoo and displays in a very beautiful format.

  

[![SharePoint Framework Weather Webpart - SharePointWidgets.blogspot.com](https://raw.githubusercontent.com/SumitKanchan4/SPFxWeather/master/Images/WeatherMain.png "SharePoint Framework Weather Webpart - SharePointWidgets.blogspot.com")](https://raw.githubusercontent.com/SumitKanchan4/SPFxWeather/master/Images/WeatherMain.png)

  

  

## Webpart Features

  

Weather webpart displays the following information

*   High Temperature
    
*   Low Temperature
    
*   Wind speed
    
*   Humidity
    
*   Sunrise
    
*   Sunset
    
*   Condition Image
    
*   Forecast for upto 10 days
    
*   Day and date display for easy readability
    

  

## You can configure the webpart with just few clicks

*   Enter any City name and see the results right away
    
*   Option to select between the Celsius and Fahrenheit
    
*   Select how many days to be displayed in the forecast. Easy to use slider to select the days
    
*   Show the information when the information was last updated
    
*   Option to display only the header with the temperature information - compact and informative.
    

  

[![SharePoint Framework Weather Webpart - SharePointWidgets.blogspot.com](https://raw.githubusercontent.com/SumitKanchan4/SPFxWeather/master/Images/Webpart-settings.png "SharePoint Framework Weather Webpart - SharePointWidgets.blogspot.com")](https://raw.githubusercontent.com/SumitKanchan4/SPFxWeather/master/Images/Webpart-settings.png)

  

## Deployment

For deployment follow the below steps

*   Clone the repository
    
*   Open the code in Visual Code or in any other IDE
    
*   Change the 'cdnBasePath' url inside the Config/write-manifest.json
    
*   Create the package
    

*   Run the following commands
    
*   _gulp_
    
*   _gulp bundle--ship_
    
*   _gulp package-solution --ship_
    
*   Now upload the weather _.sppkg_ file from SharePoint/solution folder
    
*   Upload the files inside temp/deploy to the cdnBasePath url
    

*   Now add the webpart to the page
    

  

Since I am using the Yahoo API which has restricted to the number of hits per day, so by default new data will be processed after 30 minutes (does not auto refresh but, gets data if the last updated is more that 30 min and page is refreshed manually). If you are having more than that please get the yahoo key and need to make changes in the query.

  

Do comment on how you feel about the webpart and if there is anymore functionality that is missed and you would like to have.

  

Happy Coding

  

Sumit Kanchan