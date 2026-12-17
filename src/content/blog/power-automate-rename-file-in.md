---
title: "Power Automate: Rename file in SharePoint Online"
pubDate: "2022-08-03"
description: "Power Automate: Rename file in SharePoint Online"
permalink: "/2022/08/power-automate-rename-file-in.html"
categories: ["Power Platform", "SharePoint Online"]
---
[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgrq7M_kSXBkx_mtZM42Qzbztrmni51sNRx7f-H4lHkAHB4yX-cMwfdp2gufEO57WaTi-yaMNgDEMykEq3sIysc-KdrtRsKOfKI_x3MRv4vnTU5xn7-CqZ5pj-Ee6Vw87l909lMKzjqHyLNa1wDq0HxCMJKPzBlRMgmqojmtVSOsI0sQHa6CnEXwP6ycw/w400-h176/PowerAutomate.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgrq7M_kSXBkx_mtZM42Qzbztrmni51sNRx7f-H4lHkAHB4yX-cMwfdp2gufEO57WaTi-yaMNgDEMykEq3sIysc-KdrtRsKOfKI_x3MRv4vnTU5xn7-CqZ5pj-Ee6Vw87l909lMKzjqHyLNa1wDq0HxCMJKPzBlRMgmqojmtVSOsI0sQHa6CnEXwP6ycw/s2834/PowerAutomate.png)

  

  

  

We often get to change the name of the file, so in this article, I will explain how to rename the file in SharePoint Online using Microsoft Power Automate.

  

Below is the file which I will be renaming.

  

  

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhyy9a1Nm3mQibbE2xChSZ1iOAEUlvPX4UQlNiQSJyZM3s5wD22o0C4unNjapbCT0a8CjBZ6xcPilPI_jcWnaUCC6i3wpC5rxmlTL1CBwXCHZrVa2GSIy3BNJ8MiLVqwk-mfgX44SZ2nMOj1J2mcaK4SEx-N2y-Jtq2IeZNM5hgDPg7ZEp0IFBfLF4N7g/w640-h146/RenameFile-SharePointList.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhyy9a1Nm3mQibbE2xChSZ1iOAEUlvPX4UQlNiQSJyZM3s5wD22o0C4unNjapbCT0a8CjBZ6xcPilPI_jcWnaUCC6i3wpC5rxmlTL1CBwXCHZrVa2GSIy3BNJ8MiLVqwk-mfgX44SZ2nMOj1J2mcaK4SEx-N2y-Jtq2IeZNM5hgDPg7ZEp0IFBfLF4N7g/s2792/RenameFile-SharePointList.png)

  

  

### **Step 1: Get the file properties**

We only need to have the SharePoint item id, for which we want to rename the file

### **Step 2: Update the File Name**

Add the "Send an HTTP request to SharePoint" connector, and update the following properties

*   **Method**: POST
*   **Uri**: \_api/web/lists/GetByTitle('**<LIBRARY TITLE>**')/items(**<ITEM ID>**)/ValidateUpdateListItem
*   Body:

{

    "formValues":\[

        {

            "FieldName": "FileLeafRef",

            "FieldValue": "<New File Name>"

        }

    \]

}

  

  

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgw9MrNSowV9eXgvxYr3xTEZYZRgcuPgIZJoIJDLstkypUl_qnMFo8SxmiO9DUh3Y422L3dLvRMcR3hXyuwZIlAjt_PdB03gmXk6cDsZI47yYwv-E4nvQ_p8VIY73WgudPOs6CuB_YL9kCuDP8yzhPit8mAfxQSv0Q950t9xazPSp89fbVw_iCw2FzFpw/w640-h468/RenameFile-Connector.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgw9MrNSowV9eXgvxYr3xTEZYZRgcuPgIZJoIJDLstkypUl_qnMFo8SxmiO9DUh3Y422L3dLvRMcR3hXyuwZIlAjt_PdB03gmXk6cDsZI47yYwv-E4nvQ_p8VIY73WgudPOs6CuB_YL9kCuDP8yzhPit8mAfxQSv0Q950t9xazPSp89fbVw_iCw2FzFpw/s2162/RenameFile-Connector.png)

  

Execute the flow, and the file will be renamed

  

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhEGTlSWr5uU_27Lxjp7fm7Rb77Bv1MJKqwqB-FS9CLxvUUc7W7QuB-2ibMX1RACFyNISkThV9Sc9He7c-yr2zGHb2CPfgWxWZF7yilWZrCz3LUrihu15GsueBH71sKrNFHjzJ9YjAvUWZbnoZtaVm2TxNwzF_ecg89gfAejRGv1677KMHjXDHSVPN8bA/w640-h120/RenameFile-SharePointListCompleted.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhEGTlSWr5uU_27Lxjp7fm7Rb77Bv1MJKqwqB-FS9CLxvUUc7W7QuB-2ibMX1RACFyNISkThV9Sc9He7c-yr2zGHb2CPfgWxWZF7yilWZrCz3LUrihu15GsueBH71sKrNFHjzJ9YjAvUWZbnoZtaVm2TxNwzF_ecg89gfAejRGv1677KMHjXDHSVPN8bA/s2696/RenameFile-SharePointListCompleted.png)

  

  

  

  

Happy Automating..!!

#PowerAutomate #SharePointWidgets #Microsoft