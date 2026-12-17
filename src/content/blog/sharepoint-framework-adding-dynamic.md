---
title: "SharePoint Framework (SPFx) - Adding dynamic values in (SPFx) webpart properties"
pubDate: "2018-04-28"
description: "SharePoint Framework (SPFx) - Adding dynamic values in (SPFx) webpart properties"
permalink: "/2018/04/sharepoint-framework-adding-dynamic.html"
categories: ["SharePoint Online", "SPFx & Dev"]
---
Hi Friends,  
  
We usually have to add the dynamic values to the web part properties. In this blog I will be showcasing the how you can add the dynamic values to the web part properties.  
  

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjnU3aOSBG_BFUvwiGvkJmZ1VkFrixnYfy0B2lcPjDakJw1KSXPRWcIiEXS1MVIzxzvc_z7jhyphenhyphend3OD2fFTgjG5KvOmTseZ6jrBxdcUcRCPsf2dCrwDUR1mKUbxOEeb_3si_vgf4-yGnLA4g/s1600/spv5.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjnU3aOSBG_BFUvwiGvkJmZ1VkFrixnYfy0B2lcPjDakJw1KSXPRWcIiEXS1MVIzxzvc_z7jhyphenhyphend3OD2fFTgjG5KvOmTseZ6jrBxdcUcRCPsf2dCrwDUR1mKUbxOEeb_3si_vgf4-yGnLA4g/s1600/spv5.png)

  
  
In this blog I will showcasing how you can fill in the drop-down values with the Title of the lists. All the lists will be fetched and then will be added to one of the web part properties. On selection of the drop-down you can see the list selected.  
  

#### Step 1 **: Create an empty SharePoint project**. 

To learn how to create SharePoint Framework Project you can refer to my previous post [Setup your new SPFx Project](http://www.sharepointwidgets.com/2018/04/setup-your-new-spfx-project.html). If you have not setup your environment you can refer my blog  [3 Steps to Setup your SharePoint Framework Environment](http://www.sharepointwidgets.com/2018/01/3-steps-to-setup-sharepoint-framework.html).  
In my case I have crated  
  

*   Project with the name " _spfx-dynamic-values-in-web-part-properties_"
*   WebPart with the name " _demoDynamicValuesInWebPartProperties_"

  

#### Step 2: Install supported packages

For the ease of development I will be deploying some supportive package to my solution. Execute the below command to install SPFxHelper package. To know more about this package read  [SharePoint Framework Helper](http://www.sharepointwidgets.com/2017/10/sharepoint-framework-helper.html).

  

npm install spfxhelper

  

#### Step 3: Start Coding

*   Open he typescript file of your web part in my case it is with the name " _DemoDynamicValuesInWebPartPropertiesWebPart.ts_"

*   Now import the SPFxHelper package within your solution and add SPCommonOperations class. We will be using this class to fetch the records from SharePoint.

  

import  { SPCommonOperations } from   'spfxhelper' ;

*   Add the following classes in your already added package to add the drop-down

  

import  {

 BaseClientSideWebPart,

 IPropertyPaneConfiguration,

 PropertyPaneTextField,

 IPropertyPaneDropdownOption,

 PropertyPaneDropdown

} from   '@microsoft/sp-webpart-base' ;

*   Add the " _selectedList_" in your webpartProps interface and remove the default prop.

  

export   interface   IDemoDynamicValuesInWebPartPropertiesWebPartProps  {

 selectedList : string ;

}

*   Declare an array of type " _IPropertyPaneDropDownOption_" so that we can have all the values in this array.

  

private  ddlListOptions :   IPropertyPaneDropdownOption \[\] \=  \[\];

*   Also declare an boolean variable, so we will be able to know if the values are fetched then do not re-fetch them.

  

private  receivedLists :   boolean   \=   false ;

*   Update the render method to show the selected option.

  

  public   render () :   void  {

    const  element :   React . ReactElement < IDemoDynamicValuesInWebPartPropertiesProps  > \=  React. createElement (

     DemoDynamicValuesInWebPartProperties,

     {

       description: this .properties.selectedList

     }

   );

   ReactDom. render (element, this .domElement);

 }

*   I am a lazy guy so I always create properties if i have to use the same in more than 1 place and luckily it is also a recommended way of doing
*   So I have create 2 properties to get the _webUrl_ and the object of _SPCommonOperations_ class

  

  /\*\* Property to get the current web URL \*\*/

  private   get   webUrl () :   string  {

    return   this .context.pageContext.web.absoluteUrl;

 }

  /\*\* Property to get the SPCommonOperations object, which will help in fetching values \*\*/

  private   get   oSPCommonOps () :   SPCommonOperations  {

    return  SPCommonOperations. getInstance ( this .context.spHttpClient as   any , this .webUrl);

 }

*   Create a new method to fetch all the lists from the SharePoint site

  

  /\*\* Method to get all the lists from SharePoint \*/

  private   get   getAllLists () :   Promise < IPropertyPaneDropdownOption \[\]> {

    // Initialize the variable to geather all values

    let  options :   IPropertyPaneDropdownOption \[\] \=  \[\];

    // Call the method to fetch record from SharePoint based on query

    return   this .oSPCommonOps. queryGETResquest ( \` ${ this .webUrl } /\_api/web/lists\` ). then ( response   \=>  {

      // Check if the response is success ?

      if  (response.ok) {

        // Iterate over each response and get the title to fill in as ddl options

       response.result.value. forEach ( item   \=>  {

         options. push ({ key: item.Title, text: item.Title });

       });

        // return the fetched records

        return   Promise . resolve (options);

     }

   });

 }

*   Update the getPropertyPaneConfiguration method to get the values of the lists.

  

// Check if the values are recieved

  if  ( ! this .receivedLists) {

    // Call the method to get all the lists Titles

    this .getAllLists. then ( resp \=> {

      // Fill the values in the variable assigned

      this .ddlListOptions \=  resp;

      // update the flag so it is not called again

      this .receivedLists \= true ;

      // Refresh the property pane, to reflect the changes

      this .context.propertyPane. refresh ();

   });

 }

*   Add the PropertyPaneDropDown control to the webpart properties

  

  PropertyPaneDropdown ( 'selectedList' ,{

   label: \`select list\` ,

   options: this .ddlListOptions

 })

*   Compile and execute the code, you'll be able to get all the lists in the drop-down in webpart properties.

[![SharePointWidgets.com - Populating dynamic values in webpart properties](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiMXpcDID08uYr9SLRRXyETMrc-08xngaK0cgri-Hkc2CFGsgAgIovscUm0wn_AWezJTdN1gbyaP0hNtGuLvy95mKT6EaMHEzs-xsr5_2-W0NqLLy1peaS9tkHMs-wP-TTTBfFlD7C4tvJz/s1600/dynamicProperties.PNG "SPFx - Populating dynamic values in webpart properties")](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiMXpcDID08uYr9SLRRXyETMrc-08xngaK0cgri-Hkc2CFGsgAgIovscUm0wn_AWezJTdN1gbyaP0hNtGuLvy95mKT6EaMHEzs-xsr5_2-W0NqLLy1peaS9tkHMs-wP-TTTBfFlD7C4tvJz/s1600/dynamicProperties.PNG)

  

#### Full code file (find sample code [here](https://github.com/SumitKanchan4/SPFx---Dynamic-Values-in-Web-Part-Properties))

  

ol { margin: 0; padding: 0 } table td, table th { padding: 0 } .c14 { padding-top: 0pt; padding-bottom: 0pt; line-height: 1.15; orphans: 2; widows: 2; text-align: left } .c2 { padding-top: 0pt; padding-bottom: 0pt; line-height: 1.3571428571428572; orphans: 2; widows: 2; text-align: left } .c6 { font-size: 10.5pt; font-family: "Courier New"; font-style: italic; color: #66d9ef; font-weight: 400 } .c4 { font-size: 10.5pt; font-family: "Courier New"; color: #a6e22e; font-weight: 400 } .c5 { font-size: 10.5pt; font-family: "Courier New"; color: #f92672; font-weight: 400 } .c1 { font-size: 10.5pt; font-family: "Courier New"; color: #f8f8f2; font-weight: 400 } .c12 { font-size: 10.5pt; font-family: "Courier New"; color: #ae81ff; font-weight: 400 } .c11 { font-size: 10.5pt; font-family: "Courier New"; color: #66d9ef; font-weight: 400 } .c9 { color: #75715e; font-weight: 400; font-size: 10.5pt; font-family: "Courier New" } .c15 { color: #0000ff; font-weight: 400; font-size: 10.5pt; font-family: "Courier New" } .c0 { font-size: 10.5pt; font-family: "Courier New"; color: #e6db74; font-weight: 400 } .c8 { font-size: 10.5pt; font-family: "Courier New"; color: #fd971f; font-weight: 400 } .c3 { text-decoration: none; vertical-align: baseline; font-style: normal } .c13 { background-color: #ffffff; max-width: 468pt; padding: 72pt 72pt 72pt 72pt } .c10 { font-style: italic } .c7 { height: 11pt } .title { padding-top: 0pt; color: #000000; font-size: 26pt; padding-bottom: 3pt; font-family: "Arial"; line-height: 1.15; page-break-after: avoid; orphans: 2; widows: 2; text-align: left } .subtitle { padding-top: 0pt; color: #666666; font-size: 15pt; padding-bottom: 16pt; font-family: "Arial"; line-height: 1.15; page-break-after: avoid; orphans: 2; widows: 2; text-align: left } li { color: #000000; font-size: 11pt; font-family: "Arial" } p { margin: 0; color: #000000; font-size: 11pt; font-family: "Arial" } h1 { padding-top: 20pt; color: #000000; font-size: 20pt; padding-bottom: 6pt; font-family: "Arial"; line-height: 1.15; page-break-after: avoid; orphans: 2; widows: 2; text-align: left } h2 { padding-top: 18pt; color: #000000; font-size: 16pt; padding-bottom: 6pt; font-family: "Arial"; line-height: 1.15; page-break-after: avoid; orphans: 2; widows: 2; text-align: left } h3 { padding-top: 16pt; color: #434343; font-size: 14pt; padding-bottom: 4pt; font-family: "Arial"; line-height: 1.15; page-break-after: avoid; orphans: 2; widows: 2; text-align: left } h4 { padding-top: 14pt; color: #666666; font-size: 12pt; padding-bottom: 4pt; font-family: "Arial"; line-height: 1.15; page-break-after: avoid; orphans: 2; widows: 2; text-align: left } h5 { padding-top: 12pt; color: #666666; font-size: 11pt; padding-bottom: 4pt; font-family: "Arial"; line-height: 1.15; page-break-after: avoid; orphans: 2; widows: 2; text-align: left } h6 { padding-top: 12pt; color: #666666; font-size: 11pt; padding-bottom: 4pt; font-family: "Arial"; line-height: 1.15; page-break-after: avoid; font-style: italic; orphans: 2; widows: 2; text-align: left }

import   \*   as  React from   'react' ;

import   \*   as  ReactDom from   'react-dom' ;

import  { Version } from   '@microsoft/sp-core-library' ;

import  {

 BaseClientSideWebPart,

 IPropertyPaneConfiguration,

 PropertyPaneTextField,

 IPropertyPaneDropdownOption,

 PropertyPaneDropdown

} from   '@microsoft/sp-webpart-base' ;

import  { SPCommonOperations } from   'spfxhelper' ;

import   \*   as  strings from   'DemoDynamicValuesInWebPartPropertiesWebPartStrings' ;

import  DemoDynamicValuesInWebPartProperties from   './components/DemoDynamicValuesInWebPartProperties' ;

import  { IDemoDynamicValuesInWebPartPropertiesProps } from   './components/IDemoDynamicValuesInWebPartPropertiesProps' ;

export   interface   IDemoDynamicValuesInWebPartPropertiesWebPartProps  {

 selectedList : string ;

}

export   default   class   DemoDynamicValuesInWebPartPropertiesWebPart   extends   BaseClientSideWebPart < IDemoDynamicValuesInWebPartPropertiesWebPartProps \> {

  // Property that will hold all the options value

  private  ddlListOptions :   IPropertyPaneDropdownOption \[\] \=  \[\];

  // Property that will be used flag if all the values are filled

  private  receivedLists :   boolean   \=   false ;

  public   render () :   void  {

    const  element :   React . ReactElement < IDemoDynamicValuesInWebPartPropertiesProps  > \=  React. createElement (

     DemoDynamicValuesInWebPartProperties,

     {

       description: this .properties.selectedList

     }

   );

   ReactDom. render (element, this .domElement);

 }

  /\*\* Property to get the current web URL \*\*/

  private   get   webUrl () :   string  {

    return   this .context.pageContext.web.absoluteUrl;

 }

  /\*\* Property to get the SPCommonOperations object, which will help in fetching values \*\*/

  private   get   oSPCommonOps () :   SPCommonOperations  {

    return  SPCommonOperations. getInstance ( this .context.spHttpClient as   any , this .webUrl);

 }

  protected   get   dataVersion () :   Version  {

    return  Version. parse ( '1.0' );

 }

  /\*\* Method to get all the lists from SharePoint \*/

  private   get   getAllLists () :   Promise < IPropertyPaneDropdownOption \[\]> {

    // Initialize the variable to geather all values

    let  options :   IPropertyPaneDropdownOption \[\] \=  \[\];

    // Call the method to fetch record from SharePoint based on query

    return   this .oSPCommonOps. queryGETResquest ( \` ${ this .webUrl } /\_api/web/lists\` ). then ( response   \=>  {

      // Check if the response is success ?

      if  (response.ok) {

        // Iterate over each response and get the title to fill in as ddl options

       response.result.value. forEach ( item   \=>  {

         options. push ({ key: item.Title, text: item.Title });

       });

        // return the fetched records

        return   Promise . resolve (options);

     }

   });

 }

  protected   getPropertyPaneConfiguration () :   IPropertyPaneConfiguration  {

    // Check if the values are recieved

    if  ( ! this .receivedLists) {

      // Call the method to get all the lists Titles

      this .getAllLists. then ( resp \=> {

        // Fill the values in the variable assigned

        this .ddlListOptions \=  resp;

        // update the flag so it is not called again

        this .receivedLists \= true ;

        // Refresh the property pane, to reflect the changes

        this .context.propertyPane. refresh ();

     });

   }

    return  {

     pages: \[

       {

         header: {

           description: \`Demo By Sumit Kanchan\`

         },

         groups: \[

           {

             groupName: 'Demo for Dynamic values in Web Part Properties' ,

             groupFields: \[

                PropertyPaneDropdown ( 'selectedList' ,{

                 label: \`select list\` ,

                 options: this .ddlListOptions

               })

             \]

           }

         \]

       }

     \]

   };

 }

}

  

Happy Coding

\-Sumit Kanchan