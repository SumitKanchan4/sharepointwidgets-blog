---
title: "Adding WebPart Icon - SharePoint Client Webpart"
pubDate: "2017-08-23"
description: "Adding WebPart Icon - SharePoint Client Webpart"
permalink: "/2017/08/adding-webpart-icon-sharepoint-clinet.html"
categories: ["SPFx & Dev", "SharePoint Online"]
---
Hi Friends, When we are developing any webpart we get the webpart icon as a page icon by default.  
  

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhvL8fGNyI6cJMOIGvGh8-S2ZZSySjnmhFHJ9pbLJkAOPU9wulV1i5W8HdQzt8D15DcnVmzapKNCskl5C-6AxJkbVT-rNz9cSywQpJPWgfeWd8AU0lcfXO63uEtME9-pPpx2iEaP7SePBML/s400/SharePoint+Widgets.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhvL8fGNyI6cJMOIGvGh8-S2ZZSySjnmhFHJ9pbLJkAOPU9wulV1i5W8HdQzt8D15DcnVmzapKNCskl5C-6AxJkbVT-rNz9cSywQpJPWgfeWd8AU0lcfXO63uEtME9-pPpx2iEaP7SePBML/s1600/SharePoint+Widgets.png)

  
  
So, here is the way how we can change this icon that suits the ultimate purpose of the webpart.  
To change open the manifest.json found inside the your webpart folder  
  

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhk2MzRB544NPhqqa63HI5QCxwLSP0qyUYH0qfGFftG70nuPgRHaQk3jYr5dvY6K3WoVCaeP99puv1Cq4zVZyBPtGmacU5USXKbmfmS2kw13CXlIQO5lv9ifFEzQbyLT67pNzJieppSusJt/s400/sharepoint+client+webpart.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhk2MzRB544NPhqqa63HI5QCxwLSP0qyUYH0qfGFftG70nuPgRHaQk3jYr5dvY6K3WoVCaeP99puv1Cq4zVZyBPtGmacU5USXKbmfmS2kw13CXlIQO5lv9ifFEzQbyLT67pNzJieppSusJt/s1600/sharepoint+client+webpart.png)

  
Edit the file and under the "_**OfficeFabricIconFontName**_" you can enter the icon name you want to display.  
You can find the icon names from the below URL: [https://dev.office.com/fabric#/styles/icons](https://dev.office.com/fabric#/styles/icons)  
OR  
Below is the list you can choose from  

*   Add
*   AddGroup
*   AlignCenter
*   AlignLeft
*   AlignRight
*   Attach
*   Back
*   BackToWindow
*   BlowingSnow
*   Bold
*   BulletedList
*   Calendar
*   Camera
*   Cancel
*   Chart
*   CheckMark
*   ChevronLeft
*   ChevronRight
*   CirclePlus
*   Clear
*   ClearFormatting
*   ClearNight
*   CloudWeather
*   Cloudy
*   Completed
*   CompletedSolid
*   Delete
*   DocLibrary
*   Duststorm
*   Edit
*   EditMirrored
*   Embed
*   Emoji2
*   ExcelLogo
*   FacebookLogo
*   FavoriteStar
*   FavoriteStarFill
*   Filter
*   Financial
*   Fog
*   Folder
*   FolderOpen
*   Font
*   FontStyleSerif
*   Forward
*   Freezing
*   Frigid
*   FullScreen
*   Globe
*   Group
*   HailDay
*   HailNight
*   Header
*   Italic
*   Link
*   Message
*   MobileSelected
*   More
*   MultiSelect
*   Nav2DMapView
*   News
*   NumberedList
*   OfficeVideoLogo
*   OneNoteLogo
*   OpenFile
*   OpenWith
*   Org
*   Page
*   PageAdd
*   PartlyCloudyDay
*   PartlyCloudyNight
*   Photo2
*   Photo2Add
*   Photo2Remove
*   PhotoCollection
*   Picture
*   Play
*   PowerApps
*   PowerBILogo
*   PowerPointLogo
*   Precipitation
*   Preview
*   Rain
*   RainShowersDay
*   RainShowersNight
*   RainSnow
*   Recent
*   Refresh
*   Remove
*   RemoveLink
*   Reshare
*   Ribbon
*   RightDoubleQuote
*   Save
*   Search
*   Settings
*   Share
*   SharepointLogo
*   SIPMove
*   Snow
*   SnowShowerDay
*   SnowShowerNight
*   Squalls
*   StackIndicator
*   Sunny
*   SwayLogo
*   Sync
*   System
*   Tablet
*   TabletSelected
*   Teamwork
*   Thunderstorms
*   Tiles
*   TVMonitorSelected
*   TwitterLogo
*   Underline
*   Unfavorite
*   Video
*   View
*   VisioLogo
*   Webcam
*   WordLogo
*   WorldClock
*   YammerLogo
*   Zoom
*   ZoomIn
*   ZoomOut

  
You can even add your custom image by replacing the "_**OfficeFabricIconFontName**_" with "_**IconImageUrl**_" and enter the URL from where the image needs to be loaded. Since it is the container the image will be resized by itself.  
  
If both are specified than "**OfficeFabricIconFontName"** will be given priority.  
  
Now you can make your webpart look and express right from the first look.  
  
Happy Coding 👍  
For more code samples visit : [https://github.com/sumitkanchan4](https://github.com/sumitkanchan4)