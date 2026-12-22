---
title: "How to resolve certificate issue in SharePoint Framework Solution"
pubDate: "2017-11-19"
description: "How to resolve certificate issue in SharePoint Framework Solution"
permalink: "/2017/11/how-to-resolve-certificate-issue-in.html"
categories: ["SPFx & Dev", "SharePoint Online", "Azure & Identity", "Modern JS / TypeScript"]
---
Hi Friends,

Today i will be discussing about the certificate issue when we run the gulp command and try to run the SharePoint Framework Solution in local workbench.

[![https://www.sharepointwidgets.com](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjnU3aOSBG_BFUvwiGvkJmZ1VkFrixnYfy0B2lcPjDakJw1KSXPRWcIiEXS1MVIzxzvc_z7jhyphenhyphend3OD2fFTgjG5KvOmTseZ6jrBxdcUcRCPsf2dCrwDUR1mKUbxOEeb_3si_vgf4-yGnLA4g/s1600/spv5.png "SharePoint Widgets")](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjnU3aOSBG_BFUvwiGvkJmZ1VkFrixnYfy0B2lcPjDakJw1KSXPRWcIiEXS1MVIzxzvc_z7jhyphenhyphend3OD2fFTgjG5KvOmTseZ6jrBxdcUcRCPsf2dCrwDUR1mKUbxOEeb_3si_vgf4-yGnLA4g/s1600/spv5.png)

# Issue:

Warning - \[spfx-serve\] When serving in HTTPS mode, a PFX cert path or a cert path and a key path must be provided, or a dev certificate must

be generated and trusted. If a SSL certificate isn't provided, a default, self-signed certificate will be used. Expect browser security warnings.

If you read the issue , the issue is that it does not find the certificate that shows trust in the URL you are accessing, because of which you see the following message on the screen.

[![http://www.sharepointwidgets.com/ - Certificate issue in SharePoint Framework Solution](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjKwgBhk6rLNsSVgIYzBVdqjK-D8rbAGkM8xYaDbPHK5m-sjJ_qARVPTRMmrSlnSxMkuz43RQH9fL9KMIWgKAueSFbd3Bgj2eePc5my45_Sv-ACIQoGtfpwjOZh_XGUkuLEpLOdoSpax7J2/s640/Certificate+Error+-+SharePoint+Framework+Solution.png "http://www.sharepointwidgets.com/ - Certificate issue in SharePoint Framework Solution")](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjKwgBhk6rLNsSVgIYzBVdqjK-D8rbAGkM8xYaDbPHK5m-sjJ_qARVPTRMmrSlnSxMkuz43RQH9fL9KMIWgKAueSFbd3Bgj2eePc5my45_Sv-ACIQoGtfpwjOZh_XGUkuLEpLOdoSpax7J2/s1600/Certificate+Error+-+SharePoint+Framework+Solution.png)

  

# Solution:

So here is the simple solution and you won’t experience this issue any more.

In your solution open the node command prompt.

If you are working in Visual code then open the solution and then press the ~ + Cntrl.

Now follow the 2 steps:

1.  Execute the command
    

gulp trust-dev-cert

2.  Click Yes button to install the certificate
    

[![http://www.sharepointwidgets.com/ - Certificate Issue in SharePoint Framework Solution](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiuFvV8nUZc4xqhox4uekgWTu7uJi1Zh36RjxBtwmBpZkhAzieolstIF5N30Ostc_6fpAca6QFpV9klzQGJIPEW-07VnoMXjpK9Y8htllkmx-95ka-TVCrbCBR07Q4-vaAMw7Omg0ZqWmvf/s400/Certificate+Install+Confirm+-+SharePoint+Framework+Solution.png "http://www.sharepointwidgets.com/ - Certificate Issue in SharePoint Framework Solution")](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiuFvV8nUZc4xqhox4uekgWTu7uJi1Zh36RjxBtwmBpZkhAzieolstIF5N30Ostc_6fpAca6QFpV9klzQGJIPEW-07VnoMXjpK9Y8htllkmx-95ka-TVCrbCBR07Q4-vaAMw7Omg0ZqWmvf/s1600/Certificate+Install+Confirm+-+SharePoint+Framework+Solution.png)

  

This command will install the required certificate and you won’t be having the issue again

Happy Coding

Sumit Kanchan