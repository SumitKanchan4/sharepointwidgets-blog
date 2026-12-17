---
title: "Speed up your development by speeding gulp serve"
pubDate: "2020-08-20"
description: "Speed up your development by speeding gulp serve"
permalink: "/2020/08/how-to-speed-up-your-development-by.html"
categories: ["SPFx & Dev", "SharePoint Online"]
---
 Hi friends,

I have been not a very big fond of PnP solutions, but sometimes they do really great. Today they have come up with a real booster to the SPFx development. Most of us when working on a big SPFx solution with 5 or more webparts in a solution then we must have felt that the gulp serve process is too slow to build the solution and keeps on decreasing as the solution size increases.

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjzfsm1rb6h_SYZ60VF14MnAun7MlaoZXtixPEMiQZHUl9Tvqg42pFKWK1KupkEGPpdR7Z7u7FbxeKtwA_Waau-d7QhQbDQCGwhw9C4Zy7TT-5F2Y09vrSI_p3RjsRMdfkogePFPnd7bMkG/s640/Picture1.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjzfsm1rb6h_SYZ60VF14MnAun7MlaoZXtixPEMiQZHUl9Tvqg42pFKWK1KupkEGPpdR7Z7u7FbxeKtwA_Waau-d7QhQbDQCGwhw9C4Zy7TT-5F2Y09vrSI_p3RjsRMdfkogePFPnd7bMkG/s1013/Picture1.png)

  

Now there is a solution to the problem.

## Steps...

*   Install the npm package globally

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiFcBCkoYSC3ZAytNfZ_HsYlULbP68uVx9ESmYkWuVLykuOwcPnovVmIvTj1Z1J9kie-jLy-MR2Or4oYsRIyByZiUWjCzbv6ASMGc8_6knHPjBsD8KnAR1OPs3KPtL6XsjNznlPmjzqaSBZ/s0/carbon+%25281%2529.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiFcBCkoYSC3ZAytNfZ_HsYlULbP68uVx9ESmYkWuVLykuOwcPnovVmIvTj1Z1J9kie-jLy-MR2Or4oYsRIyByZiUWjCzbv6ASMGc8_6knHPjBsD8KnAR1OPs3KPtL6XsjNznlPmjzqaSBZ/s320/carbon+%25281%2529.png)

  

*   run the command

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhI2jovsFpKSCGSx-0JbdJEjbIJjbOKQUy27In_-aC8wReRynWWD_Nd3SjLukgf8OKESkbc7Kdm20hXcRB1M2j8VfXgD49B5tBVLocrLx72L4C0oPdULP93wa1OQRVBv4XtqOpGrdSllBuX/s0/carbon+%25282%2529.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhI2jovsFpKSCGSx-0JbdJEjbIJjbOKQUy27In_-aC8wReRynWWD_Nd3SjLukgf8OKESkbc7Kdm20hXcRB1M2j8VfXgD49B5tBVLocrLx72L4C0oPdULP93wa1OQRVBv4XtqOpGrdSllBuX/s320/carbon+%25282%2529.png)

  

*   install the package

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiwpDDJ81e0Cq4n4fesvOVMHrOuhlqnFV9INFbTQMSde7O372K6YRrj0BedznmY8rU4DTmXL_qt6e8okkF6wWMzh3CybYFhtPKsgSJkXKisFtXkAkkNU3qEzULXGsfojyr8xfi4HAe8J_ZR/s0/carbon+%25283%2529.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiwpDDJ81e0Cq4n4fesvOVMHrOuhlqnFV9INFbTQMSde7O372K6YRrj0BedznmY8rU4DTmXL_qt6e8okkF6wWMzh3CybYFhtPKsgSJkXKisFtXkAkkNU3qEzULXGsfojyr8xfi4HAe8J_ZR/s320/carbon+%25283%2529.png)

  

*   execute the command

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh34eKdTyhmqeEKyCb0JnyuR5cl-Wk6kXaq_7Hlpv24M5oy4idaecmHBusc4lkV7IiDZJkSlQs-em0SMLR_CXo8hYq5cK8kH2YfhlfxS4xvWDGNhMr-7VCKO9mGFV55OfV2mTLyycIWDm-c/s0/carbon+%25284%2529.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh34eKdTyhmqeEKyCb0JnyuR5cl-Wk6kXaq_7Hlpv24M5oy4idaecmHBusc4lkV7IiDZJkSlQs-em0SMLR_CXo8hYq5cK8kH2YfhlfxS4xvWDGNhMr-7VCKO9mGFV55OfV2mTLyycIWDm-c/s320/carbon+%25284%2529.png)

  

And that's it.

  

  

Once the _npm run serve_ is executed, it will call the gulp serve and then see the magic, by changing any of the file and save the file,

  

With my personal experience, it was taking more than 2 mins now it's just the matter of milliseconds

### Support:

It supports the SharePoint Framework 1.4.1 and above (not SP2016), so no worries and build fast.

  

For more documentation on how it does the magic, [click here](https://www.npmjs.com/package/spfx-fast-serve)

  

Here is the youtube video which explains the process and steps

  

  

  

Happy Coding..!!

#Microsoft #SharePointWidgets #fastserve