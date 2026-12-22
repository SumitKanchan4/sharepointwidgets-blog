---
title: "Debug SharePoint Framework Solution in Visual Code"
pubDate: "2017-11-06"
description: "Debug SharePoint Framework Solution in Visual Code"
permalink: "/2017/11/debug-sharepoint-framework-solution-in.html"
categories: ["SharePoint Online", "Troubleshooting", "SPFx & Dev"]
---
Hi Friends, the very common thing that we miss while coding SharePoint Framework solution is the debugging functionality like we use to did in the C# coding using Visual Studio. But now you can debug you code in the same way you use to do earlier using visual studio code.  
  
  

[![https://www.sharepointwidgets.com](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjnU3aOSBG_BFUvwiGvkJmZ1VkFrixnYfy0B2lcPjDakJw1KSXPRWcIiEXS1MVIzxzvc_z7jhyphenhyphend3OD2fFTgjG5KvOmTseZ6jrBxdcUcRCPsf2dCrwDUR1mKUbxOEeb_3si_vgf4-yGnLA4g/s1600/spv5.png "SharePoint Widgets")](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjnU3aOSBG_BFUvwiGvkJmZ1VkFrixnYfy0B2lcPjDakJw1KSXPRWcIiEXS1MVIzxzvc_z7jhyphenhyphend3OD2fFTgjG5KvOmTseZ6jrBxdcUcRCPsf2dCrwDUR1mKUbxOEeb_3si_vgf4-yGnLA4g/s1600/spv5.png)

  

  

Yes, and it is pretty easy and you can have all the functionalities that you use to have.To debug you code just follow the below steps.

  

### Adding Extension for debugging.

The first thing you need to do if the Add the extension in your visual code “Debugger for Chrome”. Using this extension then you can debug your code using the Chrome browser. For now we have only the chrome extension available but we may see more browsers coming up with the options.

  

[![SharePointWidgets.blogspot.com](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgCPLYNmHGjK_5QPmlELZYexow8Gq87SnJYcVvWYyj6HI3wFcMGbksQ9WpSYQrk29HZi8K1zzb8XIISJQX4BZDnTA2HzGHojST3saMTHXfQBbmeSrYaYcCtdO1vPyYHwPgCQOdDYCsd-Dyy/s320/Chrome+Extension+-+SharePointWidgets.blogspot.com.png "SharePointWidgets.blogspot.com")](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgCPLYNmHGjK_5QPmlELZYexow8Gq87SnJYcVvWYyj6HI3wFcMGbksQ9WpSYQrk29HZi8K1zzb8XIISJQX4BZDnTA2HzGHojST3saMTHXfQBbmeSrYaYcCtdO1vPyYHwPgCQOdDYCsd-Dyy/s1600/Chrome+Extension+-+SharePointWidgets.blogspot.com.png)

  

  

To add the extension click on the Extensions in the menu pane on the left or press Ctrl + Shift + X. Then search for the extension with the name “Debugger for Chrome” and then install it. After the extension is installed there are some configuration that needs to be made.

  

### Configuration for debugging

Since we had two types of workbench i.e.. You can either execute your webpart in the local workbench or you can execute your webpart in the hosted workbench. So we have different configuration for both. But don’t worry this will be one time process only then you’ll be able to do any debugging.  
  
  

[![SharePointWidgets.blogspot.com](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi33-k7Trnp4QHLHTDfiKbhcEzkHJZt42qokQqyRIWDaaq3wo8W0rZl3FF0UutoaNVo7K-teb_UHkIDx0MJgVVM82kkAIsiTeFiueWUEKHcD7go6C5S8upaZCIyRJwJYZ0ZNiq7nUOLZngo/s320/Debugger+-+SharePointWidgets.Blogspot.com.png "SharePointWidgets.blogspot.com")](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi33-k7Trnp4QHLHTDfiKbhcEzkHJZt42qokQqyRIWDaaq3wo8W0rZl3FF0UutoaNVo7K-teb_UHkIDx0MJgVVM82kkAIsiTeFiueWUEKHcD7go6C5S8upaZCIyRJwJYZ0ZNiq7nUOLZngo/s1600/Debugger+-+SharePointWidgets.Blogspot.com.png)

  

  

For configuration click on the Debug in the menu pane on the left or press Ctrl + Shift + D.Now notice in the top you’ll find that there is no configuration present. So just select the ‘Add Configuration’ Option and this will generate the configuration for you. Now delete the configuration that was generated in the launch.json file and replace it with the below configuration.

  

{

  "version": "0.2.0",

  "configurations": \[

      {

          "name": "Local workbench",

          "type": "chrome",

          "request": "launch",

          "url": "https://localhost:4321/temp/workbench.html",

          "webRoot": "${workspaceRoot}",

          "sourceMaps": true,

          "sourceMapPathOverrides": {

              "webpack:///../../../src/\*": "${webRoot}/src/\*",

              "webpack:///../../../../src/\*": "${webRoot}/src/\*",

              "webpack:///../../../../../src/\*": "${webRoot}/src/\*"

          },

          "runtimeArgs": \[

              "--remote-debugging-port=9222"

          \]

      },

      {

          "name": "Hosted workbench",

          "type": "chrome",

          "request": "launch",

          "url": "https://contoso.sharepoint.com/\_layouts/workbench.aspx",

          "webRoot": "${workspaceRoot}",

          "sourceMaps": true,

          "sourceMapPathOverrides": {

              "webpack:///../../../src/\*": "${webRoot}/src/\*",

              "webpack:///../../../../src/\*": "${webRoot}/src/\*",

              "webpack:///../../../../../src/\*": "${webRoot}/src/\*"

          },

          "runtimeArgs": \[

              "--remote-debugging-port=9222"

          \]

      }

  \]

}

  

Now save the file and you will notice that now you can see two options in the same dropdown. One is local workbench and another is Hosted workbench.

  

### Debugging SharePoint Framework using Local Workbench

If you want to debug using the local workbench then follow the below steps

1.  Add the breakpoint where you want to debug the code (either in the .ts file or in the .tsx file)
    
2.  Execute the command gulp serve --nobrowser. This command will compile the code and start the server for the code to run, but will not open browser as we don’t require here.
    
3.  Press Ctrl + Shift + D and select the Local workbench option in the dropdown
    

[![SharePointWidgets.blogspot.com](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEieQzTP09sWJlq-wiBXaVFb5RsvOptXtkoPajG3Vx42kZpZw9VZaOip_OPvwUpze20lSEN2PMt7wDesdr-Vug058sGhm-YWI75jVQU2_STYhzpkRovDyv_8Yu9OGHzBAgJxctCDE0otkTli/s400/Options+-+SharePointWidgets.blogspot.com.png "SharePointWidgets.blogspot.com")](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEieQzTP09sWJlq-wiBXaVFb5RsvOptXtkoPajG3Vx42kZpZw9VZaOip_OPvwUpze20lSEN2PMt7wDesdr-Vug058sGhm-YWI75jVQU2_STYhzpkRovDyv_8Yu9OGHzBAgJxctCDE0otkTli/s1600/Options+-+SharePointWidgets.blogspot.com.png)

  

4.  Now hit F5, a new browser window will get open and now you can add the webpart. Just wedit the webpart and you will notice your debugger breakpoint is of red color indicating the breakpoint is now active.
    
5.  Debug your code and enjoy :)
    

  

### Debugging SharePoint Framework using Hosted Workbench

If you need to debug the hosted workbench then follow the below steps:

1.  Open the launch.json file and update your sharepoint tenant url  
    
    [![SharePointWidgets.blogspot.com](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEirqtKTy0jXO4dy0lj5mgVjhVvzbrsLIpOF8zSdce799CkJcf4SlXzCaK6s8WqI9CdcGYYjqo8OJ0h9pl50QrY6ze1fOqHd45LQ34trrA5h1U5y71IYOI6Z7WpmC1JS6WgbIzSGx7uLrahH/s400/Tenant-+SharePointWidgets.blogspot.com.png "SharePointWidgets.blogspot.com")](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEirqtKTy0jXO4dy0lj5mgVjhVvzbrsLIpOF8zSdce799CkJcf4SlXzCaK6s8WqI9CdcGYYjqo8OJ0h9pl50QrY6ze1fOqHd45LQ34trrA5h1U5y71IYOI6Z7WpmC1JS6WgbIzSGx7uLrahH/s1600/Tenant-+SharePointWidgets.blogspot.com.png)
    
2.  Execute the command gulp serve --nobrowser. This command will compile the code and start the server for the code to run, but will not open browser as we don’t require here.
    
3.  Press Ctrl + Shift + D and select the Hosted workbench option in the dropdown
    

[![SharePointWidgets.blogspot.com](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgJ3tQmcRl-pam6-trgLVSQmftkIs-CEtjElXUSyI6b2ybGvQlLz1zm45RNminT6zqOn1I96MSxVOqtmRN9jtZnrEPP9FNVN78uC9kczpTbGGEh4dVGcvZ5IFKEQHv_J8IKvaSOwTFBnw36/s400/Options+-+SharePointWidgets.blogspot.com.png "SharePointWidgets.blogspot.com")](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgJ3tQmcRl-pam6-trgLVSQmftkIs-CEtjElXUSyI6b2ybGvQlLz1zm45RNminT6zqOn1I96MSxVOqtmRN9jtZnrEPP9FNVN78uC9kczpTbGGEh4dVGcvZ5IFKEQHv_J8IKvaSOwTFBnw36/s1600/Options+-+SharePointWidgets.blogspot.com.png)

  

4.  Now hit F5, a new browser window will get open and now you can add the webpart. Just edit the webpart and you will notice your debugger breakpoint is of red color indicating the breakpoint is now active.
    
5.  Debug your code and enjoy :)
    

  

Hope this will help in debugging your issues in the code in a much easier and faster way.

Happy Coding.

  

\-Sumit Kanchan