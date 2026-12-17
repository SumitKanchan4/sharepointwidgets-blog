---
title: "Power Automate Tip: Reduce loop to improve performace"
pubDate: "2022-08-02"
description: "Power Automate Tip: Reduce loop to improve performace"
permalink: "/2022/08/power-automate-tip-reduce-loop-to.html"
categories: ["Power Platform", "SharePoint Online"]
---
[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiJ9VhvHlGiFMMd3kEOV48jFQSP_JpIuCaRofExH3RXXEAokVcrbmnVpl5sThMBx_19EIk1Y45ridM9vTHiajFdIcuLya4rSm6xlfwlsGE5EM0xhuFvxLpVZxmfMTqhk0UbpvUpAVxlFBiYplka-YSwmeHgybvqeCwsC4CZ6l2m_jJNeSf22S8Ko9iC_g/w400-h230/Speedup-PowerAutomate.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiJ9VhvHlGiFMMd3kEOV48jFQSP_JpIuCaRofExH3RXXEAokVcrbmnVpl5sThMBx_19EIk1Y45ridM9vTHiajFdIcuLya4rSm6xlfwlsGE5EM0xhuFvxLpVZxmfMTqhk0UbpvUpAVxlFBiYplka-YSwmeHgybvqeCwsC4CZ6l2m_jJNeSf22S8Ko9iC_g/s2022/Speedup-PowerAutomate.png)

  

  

If you are creating very complex flows using Microsoft PowerAutomate which contains loops (_Apply To Each_ connector), you must have noticed that performance degrades sharply. 

  

I had a loop of 120 items with some complex business logic, which was taking around 40 mins to execute the complete flow. But after I have removed the loops and reduced the number of variables now flow gets completed in less than 8 mins. So you can imagine the performance if your flow is going to be executed on a very large dataset.

  

To improve the performance of the flow, it's necessary to reduce the loop count and to do that **I count on the 2 best functions from Power Automate.**

To explain the below functions, I will take a scenario where there are below fields 

*   Title
*   City
*   State

### #1: Select

You can make use of the _Select_ function to create a collection/array of single-valued or complex objects, even without looping each item.

  

**Case 1:** Suppose I want to collect all the cities from all the records, then I can simply make use of this function and can get an array of all the cities

  

 As you can see in the below image, on the LHS I have added only the City value in Map field, and I got array as an output 

  

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg4P5yQh6aJg-4q8UE3HafpxnrTL2ZMotRlFHMlND1xVgAwd4nHNu94V4GzeInNFGM4Bixt-KffmaDtcJ4qMGbBmQT6G9rq3xkyJS_P4Lk7mjsvbwApCBe8xG-jM9pgCscQpZhwwAoT7otlgdaPY81zWGse81e4JRM2xqRrVntAq0tiG48tvCZdtI9uoQ/w640-h296/Select-PowerAutomate.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg4P5yQh6aJg-4q8UE3HafpxnrTL2ZMotRlFHMlND1xVgAwd4nHNu94V4GzeInNFGM4Bixt-KffmaDtcJ4qMGbBmQT6G9rq3xkyJS_P4Lk7mjsvbwApCBe8xG-jM9pgCscQpZhwwAoT7otlgdaPY81zWGse81e4JRM2xqRrVntAq0tiG48tvCZdtI9uoQ/s3500/Select-PowerAutomate.png)

  

  

**Case 2:** Now, since my data in SharePoint does not have the country, I am aware that all data is going to be of India only, but still due for some reason I need the country also along with each row. So in this case I will make use of the map and will map all the properties I require in my array.

  

As you can see in the output below that I have a new property "Country" with a fixed value of India. Similarly, you can also manipulate the data and then create an array.

  

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiH20SQqGBu5e95zhYCQlzXePNN_e6G__SFu9hobprAfh2hsBnDEpi4vw_qqepHbxho7PUj68l0dpM0ZNUBhpWXaui1qSJ1DfhirLEBh-ReqzfAEqxYbcaQvLaOaxBWH1uXQk3h0a8Guku3ICHwTSkzpwxzjvbir7podTQvsg_UKifXUrn1p-TQhmED6g/w640-h605/Select-Case2-PowerAutomate.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiH20SQqGBu5e95zhYCQlzXePNN_e6G__SFu9hobprAfh2hsBnDEpi4vw_qqepHbxho7PUj68l0dpM0ZNUBhpWXaui1qSJ1DfhirLEBh-ReqzfAEqxYbcaQvLaOaxBWH1uXQk3h0a8Guku3ICHwTSkzpwxzjvbir7podTQvsg_UKifXUrn1p-TQhmED6g/s2474/Select-Case2-PowerAutomate.png)

  

### **#2: Filter**

Now if we want to have a filtered collection, then this is very helpful. Taking the above example if I need the records that are filtered based on City say "Agra".

  

You can see in the image below that it is very convenient to get all the filtered records in a collection, which will reduce the loop

  

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEip2lcNBep1x2ic6qHY5Z6ORcccrc3Jemy11aw6043GsgJLQDeim0uVYwVAgBPeT0piBWNO-3x5sy8m2hXOMDaUrUo9VZqvLDpH96ekLADFRPQ8IKglZV910ZBo2VTXaomSaxmbnFgDiFT7OTsWWUGf7nqUceCSEbtkscmgoI41Oeq0jUxb1E1eDuUd8A/w640-h574/Filter-PowerAutomate.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEip2lcNBep1x2ic6qHY5Z6ORcccrc3Jemy11aw6043GsgJLQDeim0uVYwVAgBPeT0piBWNO-3x5sy8m2hXOMDaUrUo9VZqvLDpH96ekLADFRPQ8IKglZV910ZBo2VTXaomSaxmbnFgDiFT7OTsWWUGf7nqUceCSEbtkscmgoI41Oeq0jUxb1E1eDuUd8A/s2458/Filter-PowerAutomate.png)

  

The only drawback here is that you cannot have multiple filter criteria.  

### #3. Parse JSON

This function does not help in reducing the loop or increasing the performance, but if you are not good at writing the expressions, then this can be of help as you can parse the outputs of "_Select_" and "_Filter_" and then you can easily use the properties in your related action connectors

  

  

  

I will be writing another article to explain how we can write the expressions so that it becomes easy when you are working on very large and complex workflows. Hoping this article will help you in improving the performance of the flow, do comment and let me know if you have any queries.

  

  

  

Happy Automating..!!

#PowerAutomate #SharePointWidgets #Microsoft