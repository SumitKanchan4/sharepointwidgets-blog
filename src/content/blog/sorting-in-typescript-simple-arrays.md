---
title: "Sorting in Typescript (Simple Arrays & Array of Objects)"
pubDate: "2020-06-29"
description: "Sorting in Typescript (Simple Arrays & Array of Objects)"
permalink: "/2020/06/sorting-in-typescript-simple-arrays.html"
categories: ["Modern JS / TypeScript", "SharePoint Online", "SPFx & Dev", "PowerShell & PnP"]
---
Hi Friends,

  

This post is not regarding the SharePoint but it is a very common functionality that we need in day to day coding. So I thought to write down here. This functionality is of sorting in Typescript.

  

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhcunOd1vY4rKmzQE37QQdgLR4q-2stHgygL1Z169fPS_hT9VDBphWXAAt0WELY6IHYQZ9Rnzs7zLud0sAlHKuqjipVEaTsRngLgBrDfGgznOD0KJelPBh3ddCi88PsfPDy3IvK82KOV-lk/s320/spv5.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhcunOd1vY4rKmzQE37QQdgLR4q-2stHgygL1Z169fPS_hT9VDBphWXAAt0WELY6IHYQZ9Rnzs7zLud0sAlHKuqjipVEaTsRngLgBrDfGgznOD0KJelPBh3ddCi88PsfPDy3IvK82KOV-lk/s810/spv5.png)

  

**Sorting simple Arrays**

**Sorting** is the very basic functionality that is required and when it comes to **typescript** we do get OOB method, but that is for the simple array.

  

let fruits:string\[\] \= \['Banana', 'Orange', 'Apple', 'Pineapple'\] ;

  console.log(fruits.sort());

  

  

**Output**:

Apple, Banana, Orange, Pineapple

  

  

**Sorting an Array of Objects**

When it comes to sorting the array of objects, we do not have any OOB method which can serve our purpose. for this, we have to write our small custom logic within the sort method

  

  

let fruits: any\[\] \= \[{ Name: 'Banana' }, { Name: 'Orange' }, 

{ Name: 'Apple' }, { Name: 'Pineapple' }\];

  

  console.log(fruits.sort((left, right): number \=> {

    if (left.Name < right.Name) return \-1;

    if (left.Name \> right.Name) return 1;

    return 0;

  }));

  

  

**Output:**

{Name: 'Apple'},{Name: 'Banana'}, {Name: 'Orange'}, {Name:'Pineapple'}

  

This logic will sort the array in ascending order if you want to get the values in descending just swap the return values in both the conditions (if statements)

  

**Known Issue:**

  

One of the issues I encountered is when there is space in the text, in the beginning, then it sorts considering the space and you'll not get the expected result, so do not forget to trim the values if there is even a slightest percent of possibility.

  

  

Happy Coding.!!

#Typescript #SharePointWidgets