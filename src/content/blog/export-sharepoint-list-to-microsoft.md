---
title: "Export SharePoint List to Microsoft Word  using SharePoint Framework Extension (List view command set)"
pubDate: "2020-08-18"
description: "Export SharePoint List to Microsoft Word  using SharePoint Framework Extension (List view command set)"
permalink: "/2020/08/export-sharepoint-list-to-microsoft.html"
categories: ["SharePoint Online", "SPFx & Dev"]
---
 Hi Friends,

With the introduction of SharePoint list view formatting, I have realized that the scope of playing with the lists has also increased. I was working on one of the list view formatting and thought how if someone wants to export the list items to a Microsoft word?

  

[![Export SharePoint List to Microsoft Word  using SharePoint Framework Extension (List view command set)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiIFXWaCCiQUGxo1-6qWrlH604JHEHK3yM-haMjVTAY9GtKo6RVWwhY4k7eHd2rkxHOalOnVZ6dy6s6y7PnVi_aOVUbTOvGOz9-YXDrsr-7pfSR0mfjcDt4reaPMJM8XPKzlkIPWkdND2Ca/w513-h335/ExportToWord.png "Export SharePoint List to Microsoft Word  using SharePoint Framework Extension (List view command set)")](https://github.com/SumitKanchan4/SPFx-Export-SPList-To-Word)

  

For example, if one creates the FAQ in a SharePoint list, it can be made visibly beautiful using the list view formatted, but if they need to export the same in a word document then?

  

So I came up with the idea of exporting the SharePoint List items in the Microsoft Word format and created an extension which with one click exports the list items in the Microsoft Word.

  

[for source code click here.](https://github.com/SumitKanchan4/SPFx-Export-SPList-To-Word)

  

### Features..!!

*   Exports all the list items from the SharePoint list to the Microsoft Word with beautiful formatting.
*   Want to export only a few items? Just select the items and click on the export and it will export only the ones you want.
*   Export the items with fields based on the current view fields
*   If the view contains exactly 2 columns   Title   &  Answer then it will export in the Question & Answer format. (best suitable for the FAQ's)
*   No configuration needed

  

### Demo... How it works?

[![Export SharePoint List to Microsoft Word  using SharePoint Framework Extension (List view command set)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiJFvz2TX2zelVge9ni9ZBBzLM-G7iX09rDvmGAutrk7dEyNxB0IUVOOHkrM6eUkdqW7ntw2UQcs0Nwht2gA0C7nFlbeVBIGUIwAPySLrTg09Ub2hOeBowxJuS6tcVJ1zs3Nxv6H-YPQaTI/w640-h310/ExportToWord+%25281%2529.gif "Export SharePoint List to Microsoft Word  using SharePoint Framework Extension (List view command set)")](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiJFvz2TX2zelVge9ni9ZBBzLM-G7iX09rDvmGAutrk7dEyNxB0IUVOOHkrM6eUkdqW7ntw2UQcs0Nwht2gA0C7nFlbeVBIGUIwAPySLrTg09Ub2hOeBowxJuS6tcVJ1zs3Nxv6H-YPQaTI/s640/ExportToWord+%25281%2529.gif)

  

### Exported word file sample

[![Export SharePoint List to Microsoft Word  using SharePoint Framework Extension (List view command set)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh9vj2NpXvKz1iifUJ0lsD9SdENq-bwQLbluU6Rbe66af_-a0EtQUCSD93u4pM4mZeLIv5-7rAvBvPqNrhB0aas28E0y2iBD5WZfjujXe9GTt2mF3mIKCA-RKUGi24Ww8wVtO96AaGrzrYb/w512-h454/ExportSample.png "Export SharePoint List to Microsoft Word  using SharePoint Framework Extension (List view command set)")](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh9vj2NpXvKz1iifUJ0lsD9SdENq-bwQLbluU6Rbe66af_-a0EtQUCSD93u4pM4mZeLIv5-7rAvBvPqNrhB0aas28E0y2iBD5WZfjujXe9GTt2mF3mIKCA-RKUGi24Ww8wVtO96AaGrzrYb/s1274/ExportSample.png)

  

  

[**source code**](https://github.com/SumitKanchan4/SPFx-Export-SPList-To-Word)

Hope this extension will help and solve your problem You can also find compiled code with .sppkg file generated in the package [here](https://github.com/SumitKanchan4/SPFx-Export-SPList-To-Word/releases).

  

Happy Coding..!!

#Microsoft #SharePointWidgets #SPFx-Extension