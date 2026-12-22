---
title: "Custom Gulp tasks in SharePoint Framework (SPFx) Solution"
pubDate: "2017-10-13"
description: "Custom Gulp tasks in SharePoint Framework (SPFx) Solution"
permalink: "/2017/10/writing-custom-gulp-task-in-sharepoint.html"
categories: ["SPFx & Dev", "SharePoint Online"]
---
Hi Friends,  
  
There are many scenarios where we need some custom task to be performed and would prefer to perform that task as automation process. A very good example that i remember right now is the updating the version in the config.json before creating the package. It is very common to forget to update the package and then we need to build the solution again as the changes will not reflect if the version is not increased..  
  

[![https://www.sharepointwidgets.com](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjnU3aOSBG_BFUvwiGvkJmZ1VkFrixnYfy0B2lcPjDakJw1KSXPRWcIiEXS1MVIzxzvc_z7jhyphenhyphend3OD2fFTgjG5KvOmTseZ6jrBxdcUcRCPsf2dCrwDUR1mKUbxOEeb_3si_vgf4-yGnLA4g/s1600/spv5.png "SharePoint Widgets")](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjnU3aOSBG_BFUvwiGvkJmZ1VkFrixnYfy0B2lcPjDakJw1KSXPRWcIiEXS1MVIzxzvc_z7jhyphenhyphend3OD2fFTgjG5KvOmTseZ6jrBxdcUcRCPsf2dCrwDUR1mKUbxOEeb_3si_vgf4-yGnLA4g/s1600/spv5.png)

So here I'll guide how you can create our own gulp task and make most of the work automated by writing simple commands.  
  
I this example i will be updating the minor version if the mode is debug else major version will be updated. Secondly, if the build is SHIP then it will compile and also build the packages. So in short you only need to execute a single command to perform all the actions at once.  
  
The below code creates a task by the name '_**createPackage**_' and describes the execute command  
  
  

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg4vnW73Wyq7BqfCO13lQXQLmmLMylxQubCKAjUFn04wEyZpklV5ZsN4moC2_NcPs2jNqJ9pdf2x8SguFxVQKtvLZN1G4_-y9KEqiJnlxFuF5TDQCZpfBHT_JtHXxgIKH1AUmwtAmBAoqV2/s640/code-+SharePoint.blogspot.com.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg4vnW73Wyq7BqfCO13lQXQLmmLMylxQubCKAjUFn04wEyZpklV5ZsN4moC2_NcPs2jNqJ9pdf2x8SguFxVQKtvLZN1G4_-y9KEqiJnlxFuF5TDQCZpfBHT_JtHXxgIKH1AUmwtAmBAoqV2/s1600/code-+SharePoint.blogspot.com.png)

  

  
  

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi-cCiQv_-1gcJRMv2kfhB-SS6O6PA6NsmHNiYFCXJHmeZ-RFLU5YRrpuL3cgyRNNUNvVKKpvER9Q73bVyg0PUlDBV5ePBtrJ1wLbQsq_4GmGNxNKJXU2z3mIrDq2UoTLQR9sEGqBMjrfvi/s640/DEBUG+-+SharePointWidgets.blogspot.com.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi-cCiQv_-1gcJRMv2kfhB-SS6O6PA6NsmHNiYFCXJHmeZ-RFLU5YRrpuL3cgyRNNUNvVKKpvER9Q73bVyg0PUlDBV5ePBtrJ1wLbQsq_4GmGNxNKJXU2z3mIrDq2UoTLQR9sEGqBMjrfvi/s1600/DEBUG+-+SharePointWidgets.blogspot.com.png)

  

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgmDgpY4ZlOq5AKdcH_RbDo3CGODjUIiNE_NBW9r8joekaSzQzhskutOox3gyiOc78IKS-uA3NELeXkVTjPPh0ea-oScaadb-S4wOmXHIi_hsTWY6KGpAYHkvbRDx-Xuuq329wMV57D6J55/s640/SHIP+Command+-+SharePointWidgets.blogspot.com.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgmDgpY4ZlOq5AKdcH_RbDo3CGODjUIiNE_NBW9r8joekaSzQzhskutOox3gyiOc78IKS-uA3NELeXkVTjPPh0ea-oScaadb-S4wOmXHIi_hsTWY6KGpAYHkvbRDx-Xuuq329wMV57D6J55/s1600/SHIP+Command+-+SharePointWidgets.blogspot.com.png)

  
  
  
Happy Coding 🎺  
Sumit Kanchan