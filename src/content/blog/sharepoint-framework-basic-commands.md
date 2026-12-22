---
title: "Useful NPM commands wrt SharePoint Framework SPFx"
pubDate: "2017-08-10"
description: "Useful NPM commands wrt SharePoint Framework SPFx"
permalink: "/2017/08/sharepoint-framework-basic-commands.html"
categories: ["SPFx & Dev", "SharePoint Online", "Modern JS / TypeScript", "PowerShell & PnP"]
---
Hi, we are all now in the new world of SharePoint i.e.. SharePoint Framework, and Microsoft had changed a lot from its predecessor. In this blog I will tell you about the most basic commands that you might need in day to day operations.  
  

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgxp7YfP6F1rDsTElWvMiM9CfzIQDyGdOw-zpdPLQg6_H7veqPtBHo5Gn6ZuqDYAm_oBUON2nEAJTWeGxpEiNmNCOibRq-TbZtPt1mBmPEVKb4JAYdNw50tuaiRqauK_mW0rEWePT1swJ72/s320/spv5.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgxp7YfP6F1rDsTElWvMiM9CfzIQDyGdOw-zpdPLQg6_H7veqPtBHo5Gn6ZuqDYAm_oBUON2nEAJTWeGxpEiNmNCOibRq-TbZtPt1mBmPEVKb4JAYdNw50tuaiRqauK_mW0rEWePT1swJ72/s1600/spv5.png)

  
  
Below are some of the commands, that I found to be useful:  
  
  

*   **npm -v:** _This is to know the version of the npm and to check if the npm is installed on your machine_
*   **node -v:** _This command tells the version of the node.js and to check if the node is installed on your machine_
*   **npm outdated:** _Tells you which installed packages are outdated with respect to what is current in the npm registry but allowable by the version definition in your package.json_
*   **npm prune:** _Removes packages not depended on by your project according to your package.json_
*   **npm list:** _Lists all installed packages_
*   npm install <package>: _Installs the npm package_
    
*   **npm install:** _Installs all the dependencies mentioned in package.json_
    
*   npm uninstall <package>: _Uninstall the package_
    
*   npm update <package>: _Updates the package_
    
*   tsc --init: _To create ts.config file resides in  (node\_modules\\.bin\\tsc --init)_
    
*   tsc: _To compile typescript files (node\_modules\\.bin\\tsc)_
    
*   **gulp:** _To build the solution_
    
*   **gulp serve:** _To start the server and open the page in browser_
    
*   **gulp serve --nobrowser:** _To start the server but will not open the new browser_
    
*   **gulp test:** To run the test on your solution
    
*   **gulp bundle --ship:** _To build the solution in release mode_
    
*   **gulp package-solution --ship:** _To build .sppkg file_
    

Above are some of the basic commands that i feel to be useful. Feel free to know any other command you are in need of.

  

Happy Coding 👍