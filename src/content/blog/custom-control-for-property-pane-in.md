---
title: "Custom Control for Property Pane in SharePoint Framework (SPFx) Solution"
pubDate: "2019-08-01"
description: "Custom Control for Property Pane in SharePoint Framework (SPFx) Solution"
permalink: "/2019/08/custom-control-for-property-pane-in.html"
categories: ["SharePoint Online", "SPFx & Dev"]
---
Hi Friends,  
  
In today's blog I will be explaining how to create a custom control for Property pane in SharePoint Framework,  
  

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgxp7YfP6F1rDsTElWvMiM9CfzIQDyGdOw-zpdPLQg6_H7veqPtBHo5Gn6ZuqDYAm_oBUON2nEAJTWeGxpEiNmNCOibRq-TbZtPt1mBmPEVKb4JAYdNw50tuaiRqauK_mW0rEWePT1swJ72/s320/spv5.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgxp7YfP6F1rDsTElWvMiM9CfzIQDyGdOw-zpdPLQg6_H7veqPtBHo5Gn6ZuqDYAm_oBUON2nEAJTWeGxpEiNmNCOibRq-TbZtPt1mBmPEVKb4JAYdNw50tuaiRqauK_mW0rEWePT1swJ72/s1600/spv5.png)

  
  
Many times we need a functionality which we cannot be fulfilled using the OOB (out-of-box) controls. For which we have to go with the customized solution. A very basic need that I encountered and will showcase in this blog is the display of colored text with some sort of icon in the Property Pane.  
  
For this we can use label but you cannot change the color of the text and there is no property to handle the icon class as well or you cannot add custom css based on the logic. So to demonstrate and understand how the custom control can be created and functions in Property pane of a SharePoint Framework solution.  
  
To implement this functionality I will be extending the properties of a **Label** and adding some more properties to achieve the functionality.  
  
Let's start with the structure and it's explanation then we'll move through the code inside it.  
  

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEht5Mp15o7s9mHcVrj1JzzSJaWrqVZjJq6LlKkwL4tYCDPWOQ3pUh8H9KW6UnUU57sJVr2kLybIk9CqukmsZFYVg2QjtPDeBOGIfUzNEGK35xiAdJERcYJt4XPiKwWe3xO6r98Jn7xGcO0b/s1600/CustomControlPropertyPane.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEht5Mp15o7s9mHcVrj1JzzSJaWrqVZjJq6LlKkwL4tYCDPWOQ3pUh8H9KW6UnUU57sJVr2kLybIk9CqukmsZFYVg2QjtPDeBOGIfUzNEGK35xiAdJERcYJt4XPiKwWe3xO6r98Jn7xGcO0b/s1600/CustomControlPropertyPane.png)

  
So as per the structure (and should be) I have created the custom control inside the **/src/controls/PropertyPaneLabelCustom.** So all the controls should be placed under the **/src/controls/** folder.  
  

### /controls/

  

*   **/components**(folder): This contains the main component files which includes the control and related property files

*   **/ILabelCustomProps.ts**: This file declares the interface of the property required by the custom control
*   **/LabelCustom.tsx**: This file contains the react component which will be our custom control in the property pane

*   **/IPropertyPaneLabelCustomInternalProps.ts**: This class is extended by the _IPropertyPaneCustomFieldProps_ and the control Property class, in my case _ILabelCustomProps,_ so that all the necessary properties are implemented which is required by both the classes
*   **/IPropertyPaneLabelCustomProps.ts**: This class contains the same properties as in the Controls props i.e.. _ILabelCustomProps.ts_
*   **/PropertyPaneLabelCustom.ts**: This class passes on the information/values to the actual control.

### Let's dive into the code files.

  

  

### Usage

#### 

*   Import the control using 

import { PropertyPaneLabelCustom } from './../../controls/PropertyPaneLabelCustom/PropertyPaneLabelCustom';

*   Use the control in the method: getPropertyPaneConfiguration()

  

protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: \[
        {
          header: {
            description: strings.PropertyPaneDescription
          },
          groups: \[
            {
              groupName: strings.BasicGroupName,
              groupFields: \[
                new PropertyPaneLabelCustom('label', {
                  className: \`${ColorClassNames.green}\`,
                  iconClass: ColorClassNames.green,
                  iconName: "CompletedSolid",
                  text: \`Message from Custom Control in green color\`
                })
              \]
            }
          \]
        }
      \]
    };
  }

  

So as configured in above configuration I have provided a green color text with icon (as shown in pic below)  
  

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh76xjkqfHFi9ShR5KQW5kzKU2LIBbzLbccNe7JrP7gQCpuiUJXSuwgNTPyaxRPcT53gF7t6_upr9HRUQkF_5qlPk4-MSiZtTOSq3jRx5e6ITUfYOVWI3QeZpWmtcDsrKjcc0SXdUCaQCAQ/s320/propertyPane.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh76xjkqfHFi9ShR5KQW5kzKU2LIBbzLbccNe7JrP7gQCpuiUJXSuwgNTPyaxRPcT53gF7t6_upr9HRUQkF_5qlPk4-MSiZtTOSq3jRx5e6ITUfYOVWI3QeZpWmtcDsrKjcc0SXdUCaQCAQ/s1600/propertyPane.png)

  
  

Happy Coding

Sumit Kanchan

#SharePointFramework #SharePointWidgets