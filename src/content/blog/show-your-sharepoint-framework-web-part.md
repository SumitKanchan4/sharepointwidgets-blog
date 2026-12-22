---
title: "Show your SharePoint Framework web part in full Width layout"
pubDate: "2018-05-02"
description: "Show your SharePoint Framework web part in full Width layout"
permalink: "/2018/05/show-your-sharepoint-framework-web-part.html"
categories: ["SharePoint Online", "SPFx & Dev"]
---
Hi friends,  
  

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhxHH6Y8OjqKzQk4jXmvfqQH9TFFnEN659hHy6yDwmGI_0mvmXFqzVxVAOxa4TPG2gYkawtQ3HLvkEcx2C-G7A5yWiy1gEyfuznTOJOurmjtWwlsp6wCo-VoOYStXZlkLUDjiAZk4nZRUUI/s1600/spv5.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhxHH6Y8OjqKzQk4jXmvfqQH9TFFnEN659hHy6yDwmGI_0mvmXFqzVxVAOxa4TPG2gYkawtQ3HLvkEcx2C-G7A5yWiy1gEyfuznTOJOurmjtWwlsp6wCo-VoOYStXZlkLUDjiAZk4nZRUUI/s1600/spv5.png)

  
  
By default when you create a full width layout we can have only 2 web part by default  
  

1.  Image WebPart
2.  Hero WebPart

  

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgCl19mrn99w1tORy8lUi0KIQ0wdaP5Mfi7l5k7cU4rMP05S5msyz8LML8ERgujbA_QjcGOBGY9YypcAz9zIooUH41i3QWtjvSQ5AE0xWyfzHHNuKqKJHquo4N6vDZwO2dXwwLsL-tftP6x/s640/FullWidth.PNG)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgCl19mrn99w1tORy8lUi0KIQ0wdaP5Mfi7l5k7cU4rMP05S5msyz8LML8ERgujbA_QjcGOBGY9YypcAz9zIooUH41i3QWtjvSQ5AE0xWyfzHHNuKqKJHquo4N6vDZwO2dXwwLsL-tftP6x/s1600/FullWidth.PNG)

  

  

So it becomes very difficult if you are creating some webpart which needs to be shown as a full width webpart.. 

  

Now the good news is that , it is now possible to show your custom control creating in SharePoint Framework to be shown on the full width. With just minor changes you can achieve this.

  

Open your webpart's manifest file and add the property "**_supportsFullBleed: true_**". This property will allow the webpart to be shown as an option in the full width.  
  
Below is the config file where change needs to be made  
  
As shown in the image below the webpart is shown as an option.  
  
  

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhaKfRdWuYMlAyZ-AHRHnOkwhvgokoGkgeaQcYC0ati4Xv69ihPtv6wSkIVVMgCVHaDskga8Eqwg_IyL4K8wxMy1AhHbHsMVJBKnwmfzax6lBwnzQPGljv0dhQKXXLx_IrVx3LC_fzi3bZj/s640/fullwidthsolution.PNG)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhaKfRdWuYMlAyZ-AHRHnOkwhvgokoGkgeaQcYC0ati4Xv69ihPtv6wSkIVVMgCVHaDskga8Eqwg_IyL4K8wxMy1AhHbHsMVJBKnwmfzax6lBwnzQPGljv0dhQKXXLx_IrVx3LC_fzi3bZj/s1600/fullwidthsolution.PNG)  
  
  
Happy Coding  
\- Sumit Kanchan