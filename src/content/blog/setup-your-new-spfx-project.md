---
title: "Setup your new SPFx Project"
pubDate: "2018-04-20"
description: "Setup your new SPFx Project"
permalink: "/2018/04/setup-your-new-spfx-project.html"
categories: ["SharePoint Online", "SPFx & Dev"]
---
Hi Friends,  
  
Today I'll be guiding you through a very small step but can be very useful for the beginners. So today i'll be guiding you how to create a new SPFx project so that you can start with the development quickly.  
  

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjnU3aOSBG_BFUvwiGvkJmZ1VkFrixnYfy0B2lcPjDakJw1KSXPRWcIiEXS1MVIzxzvc_z7jhyphenhyphend3OD2fFTgjG5KvOmTseZ6jrBxdcUcRCPsf2dCrwDUR1mKUbxOEeb_3si_vgf4-yGnLA4g/s1600/spv5.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjnU3aOSBG_BFUvwiGvkJmZ1VkFrixnYfy0B2lcPjDakJw1KSXPRWcIiEXS1MVIzxzvc_z7jhyphenhyphend3OD2fFTgjG5KvOmTseZ6jrBxdcUcRCPsf2dCrwDUR1mKUbxOEeb_3si_vgf4-yGnLA4g/s1600/spv5.png)

  
  
To setup the development environment read my post [**3 Steps to setup SharePoint Framework Development Environment**](http://www.sharepointwidgets.com/2018/01/3-steps-to-setup-sharepoint-framework.html)  
  
To setup the new project follow the below steps  

1.  Open the _visual code_
2.  Create a directory where you would like to create the project
3.  Now execute the following command in the terminal (to open press _Cntrl + Shift + ~_)

yo @microsoft/sharepoint

  
Then follow the queries and enter the information.  
  

[![www.SharePointWidgets.com - Setup a new SPFx Project](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjo42fFbGQl7XZbPTu9QL5L3_ejeuiUH2N_LB8gkcNKw8oGH-v-V1fPWJdxbWsncCLK2BghikgaSNQvbqVE3ZGtgPBJlJmF9EhO2TEUcNza6RK0kd-A4d5zyLWSdXN4VZ2SKeIxz-TQ5wk4/s1600/setupProject.PNG "www.SharePointWidgets.com - Setup a new SPFx Project")](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjo42fFbGQl7XZbPTu9QL5L3_ejeuiUH2N_LB8gkcNKw8oGH-v-V1fPWJdxbWsncCLK2BghikgaSNQvbqVE3ZGtgPBJlJmF9EhO2TEUcNza6RK0kd-A4d5zyLWSdXN4VZ2SKeIxz-TQ5wk4/s1600/setupProject.PNG)

Let's create a new SharePoint solution.  
? What is your solution name? nameOfYourProject  
? Which baseline packages do you want to target for your component(s)? SharePoint Online only (latest)  
? Where do you want to place the files? Use the current folder  
? Do you want to allow the tenant admin the choice of being able to deploy the solution to all sites immediately without running any feature deployment or adding apps in sites? No  
? Which type of client-side component to create? WebPart  
? What is your Web part name? nameOfWebPart  
? What is your Web part description? Description of your project  
? Which framework would you like to use? React

  
  

 I have selected the React as the framework on which I will be working (I prefer over other frameworks) , but you can select other options as well and the project will include the corresponding files by default.  
  
  
Hope this will ease you to start with the SPFx project.  
  
  
Happy Coding  
\-Sumit Kanchan