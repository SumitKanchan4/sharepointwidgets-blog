---
title: "Power Automate Tip:  How to define constants without having too many variabled declared"
pubDate: "2022-06-16"
description: "Power Automate Tip:  How to define constants without having too many variabled declared"
permalink: "/2022/06/power-automate-tip-how-to-define.html"
categories: ["Power Platform"]
---
[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhSvMPGzi8rtR3wVm56mjpv9UV8FSukFQJz9w4LpBemiQTlvDSSdktTayaG0GBbOArQ56KSdt_Tq1LgawcdHVPYdPfj0e4EMAQr2LojsUo29hgjd9fH_cM8nZCrDaNlwwJ9Jayou6h5Me-80Q20Xwf7A250mORGhmYkqfALZOlaDE4BrUYGT1JFRuZKZg/w400-h381/Idea.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhSvMPGzi8rtR3wVm56mjpv9UV8FSukFQJz9w4LpBemiQTlvDSSdktTayaG0GBbOArQ56KSdt_Tq1LgawcdHVPYdPfj0e4EMAQr2LojsUo29hgjd9fH_cM8nZCrDaNlwwJ9Jayou6h5Me-80Q20Xwf7A250mORGhmYkqfALZOlaDE4BrUYGT1JFRuZKZg/s1668/Idea.png)

  

  

I have been architecting things and came to my observation that developers are using too many of the variables in the flow which they want to keep the hard-coded values or technically say constants. Declaring/initializing too many variables makes the flow very big and becomes hard to understand. Moreover, it takes a lot of time and effort to add the number of variable components and to name and add comments. This tip will save you from all of these.

  

So for a quick tip on how we can declare the constants more effectively so that we are not filling the whole screen with the variable declaration

So to do it we can make use of 2 connectors

1.  Compose
2.  Parse JSON

  

For example, if you want to hardcode the Site URL and some of the list Names we can do something like this...

  

#### **Step 1: Compose**

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhIS47Qj369zHcCn1We3WWIh92NGhh3pchSLSwRuobpWyGbM2e1BZbvgxyttojR-qosoAdSgIIeJ7PC_SxQEF85vm1awL2xaHM00yz_go84gziC4uaK2V3KmcipM5HXjlJLkTpLuiq1DdyMlgvravRC-jhLZwcIdcLEu3b0F0hoppxYjHviTq-BUprQ4A/w640-h206/Constants%20in%20Power%20Automate%20-%20Compose.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhIS47Qj369zHcCn1We3WWIh92NGhh3pchSLSwRuobpWyGbM2e1BZbvgxyttojR-qosoAdSgIIeJ7PC_SxQEF85vm1awL2xaHM00yz_go84gziC4uaK2V3KmcipM5HXjlJLkTpLuiq1DdyMlgvravRC-jhLZwcIdcLEu3b0F0hoppxYjHviTq-BUprQ4A/s2070/Constants%20in%20Power%20Automate%20-%20Compose.png)

  

**Step 2: Parse JSON**

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjmj59V2buQ6lmXcjNI0e0MgBd3BnT5sajWAvfWy2fQMFXzALtJYzOgSbmqrrF2IOWOGXMcXtkQ0IavQ-73gr7DPjA367d_h9nEmte14MJuJXrYDzP3H083Y3zRhJ7SfSVY6lSX4M2OFk9uorL8FY5Bke715W14AXa8WziX1I-DvCRF2VIyYd4sG-dXbA/w640-h360/Constants%20in%20Power%20Automate%20-%20Parse%20JSON.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjmj59V2buQ6lmXcjNI0e0MgBd3BnT5sajWAvfWy2fQMFXzALtJYzOgSbmqrrF2IOWOGXMcXtkQ0IavQ-73gr7DPjA367d_h9nEmte14MJuJXrYDzP3H083Y3zRhJ7SfSVY6lSX4M2OFk9uorL8FY5Bke715W14AXa8WziX1I-DvCRF2VIyYd4sG-dXbA/s2076/Constants%20in%20Power%20Automate%20-%20Parse%20JSON.png)

  

**Step 3: Usage**

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi6ynGx8vjnLBs5y2rp_yuZAHHqd5R8H4JnVV-M2iZ5AJvgBtwWRnHJ40oBzWEYg5FjYCD5-DktKNemVgHR8Qquw4ZzFpp9ISPueDOWarsCaEixJyc1B1xWxDo-UOW6dMYOnZjFw1yG5PYmseLvCDYEGdeI2jFuqD1Q5SoYBauZCcrgOpi33kbwcbpePw/w640-h248/Constants%20in%20Power%20Automate%20-%20Usage.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi6ynGx8vjnLBs5y2rp_yuZAHHqd5R8H4JnVV-M2iZ5AJvgBtwWRnHJ40oBzWEYg5FjYCD5-DktKNemVgHR8Qquw4ZzFpp9ISPueDOWarsCaEixJyc1B1xWxDo-UOW6dMYOnZjFw1yG5PYmseLvCDYEGdeI2jFuqD1Q5SoYBauZCcrgOpi33kbwcbpePw/s3520/Constants%20in%20Power%20Automate%20-%20Usage.png)

  

  

### Conclusion

  

So these 2 steps will save a lot of your time and effort which you spent in adding the variable connector and defining them. If you want to update any property at any point in time you can also do that using the expression.

  

  

Happy Coding..!!

Sumit Kanchan