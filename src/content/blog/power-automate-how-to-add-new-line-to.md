---
title: "Power Automate: How to Add \"New Line\" to the text in SharePoint multiline text field"
pubDate: "2022-08-01"
description: "Power Automate: How to Add \"New Line\" to the text in SharePoint multiline text field"
permalink: "/2022/08/power-automate-how-to-add-new-line-to.html"
categories: ["Power Platform", "SharePoint Online"]
---
[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjVuz3qjHdWB1R5u47nwPut5XAEx0P7mQa9LWE_3iRkFpSn8y-GDuaorL5c-_Aw8WbOoewiTtFlwlqSxJZSzbxNKF_plJ9aFGl9dNmARWA_VJpFPD6HfpfD2qdHRnrBVUaFKA4TgZ46YtRpYdB3yfHQt54gD7aRG3wUq0zXxYMY_04EMqYDTETxz84iPQ/w400-h243/Question.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjVuz3qjHdWB1R5u47nwPut5XAEx0P7mQa9LWE_3iRkFpSn8y-GDuaorL5c-_Aw8WbOoewiTtFlwlqSxJZSzbxNKF_plJ9aFGl9dNmARWA_VJpFPD6HfpfD2qdHRnrBVUaFKA4TgZ46YtRpYdB3yfHQt54gD7aRG3wUq0zXxYMY_04EMqYDTETxz84iPQ/s787/Question.png)

  

## Q. How to add "New Line", while adding the text to the SharePoint multiline text field? 

**A**. In order to add the new line while adding a text to the multiline SharePoint field, I will demonstrate the simplest approach. Although you can find multiple approaches, but this one seems to be very easy and quick.

  

You need to append the below expression to the text to make it to the new line:

*   decodeUriComponent('%0A')

If you are adding any array, then join the array using this expression or if you are building this string, then append this expression to the string.

  

### Step 1:  Add a variable and add the below expression (Write the code under the Expression tab)

###   

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj-_vHz17bxjD8MafD1wCvF_rZ0-fH_V8Wgj_gcMWylbgnVe0VtmgwgsU-N0Kr6s4avUSvYny2kBTPZ90sHMbEVgx1SOBIU7q3zjvWCkze1YuC-jg2WUXvZVVj4Ezj4ewv5hoRiBqKgrUk2_sicKuP-wc7rXuxMg6pdgHwSPacLe1xcx4S2K99ZjUoLXQ/w400-h223/NewLin%20in%20Multiline%20field.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj-_vHz17bxjD8MafD1wCvF_rZ0-fH_V8Wgj_gcMWylbgnVe0VtmgwgsU-N0Kr6s4avUSvYny2kBTPZ90sHMbEVgx1SOBIU7q3zjvWCkze1YuC-jg2WUXvZVVj4Ezj4ewv5hoRiBqKgrUk2_sicKuP-wc7rXuxMg6pdgHwSPacLe1xcx4S2K99ZjUoLXQ/s1444/NewLin%20in%20Multiline%20field.png)

  

### STEP 2: This is how your variable will look like

      

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg1hEw7uwlMQYOhPxOstGJAXJN-aAf4yPxu5zQ_CyraMeo2Du5TwUmqSGbtJVtzT_OA0PQDpk80E_QFs7dz5mTpwrsKxQCSZrG6Q3n08ZSvhEFToWT05_PF8mx0iE21l0ucQVpLJvTxIzPDOmeu6ZrJjjng_aPTFljpq013N3FhJW-NLXc9RN-nwswMjg/w400-h379/NewLine-PowerAutomate.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg1hEw7uwlMQYOhPxOstGJAXJN-aAf4yPxu5zQ_CyraMeo2Du5TwUmqSGbtJVtzT_OA0PQDpk80E_QFs7dz5mTpwrsKxQCSZrG6Q3n08ZSvhEFToWT05_PF8mx0iE21l0ucQVpLJvTxIzPDOmeu6ZrJjjng_aPTFljpq013N3FhJW-NLXc9RN-nwswMjg/s1482/NewLine-PowerAutomate.png)

  

### STEP 3: Output of the Address columns which is of Type Multiline text field

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjRIGXzbA-2xZoUczZIsgo8F51vyUulDRvNy8gEnwppXuQCx5M66l1nHjph-T0yMOtAlD67wcmLgjigkYESnx6aOCEpIEVIljlw6PurjcIFQE2O-F8m3xKqfIE384LsISxHY2Pz6RdzE9c2wyuERxGEnTR8iG5Qfi1bIWPGrlpukCl_r5b0cJ_IgKKkYQ/w400-h335/NewLine-Output.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjRIGXzbA-2xZoUczZIsgo8F51vyUulDRvNy8gEnwppXuQCx5M66l1nHjph-T0yMOtAlD67wcmLgjigkYESnx6aOCEpIEVIljlw6PurjcIFQE2O-F8m3xKqfIE384LsISxHY2Pz6RdzE9c2wyuERxGEnTR8iG5Qfi1bIWPGrlpukCl_r5b0cJ_IgKKkYQ/s1272/NewLine-Output.png)

  

  

  

Happy Coding..!!

#Microsft #SharePointWidgets #PowerAutomate