---
title: "SharePoint Framework (SPFx) : Cascade dropdown in webpart properties"
pubDate: "2018-05-20"
description: "SharePoint Framework (SPFx) : Cascade dropdown in webpart properties"
permalink: "/2018/05/sharepoint-framework-spfx-cascade.html"
categories: ["SharePoint Online", "SPFx & Dev"]
---
ol { margin: 0; padding: 0 } .post-body img { width: 100%; height: auto } table td, table th { padding: 0 } .c17 { padding-top: 0pt; padding-bottom: 0pt; line-height: 1.15; orphans: 2; widows: 2; text-align: left } .c5 { padding-top: 0pt; padding-bottom: 0pt; line-height: 1.3571428571428572; orphans: 2; widows: 2; text-align: left } .c4 { font-size: 10.5pt; font-family: "Courier New"; font-style: italic; color: #66d9ef; font-weight: 400 } .c6 { font-size: 10.5pt; font-family: "Courier New"; color: #66d9ef; font-weight: 400 } .c0 { font-size: 10.5pt; font-family: "Courier New"; color: #f8f8f2; font-weight: 400 } .c11 { color: #000000; font-weight: 400; font-size: 10.5pt; font-family: "Courier New" } .c9 { font-size: 10.5pt; font-family: "Courier New"; color: #e6db74; font-weight: 400 } .c2 { font-size: 10.5pt; font-family: "Courier New"; color: #fd971f; font-weight: 400 } .c3 { font-size: 10.5pt; font-family: "Courier New"; color: #f92672; font-weight: 400 } .c12 { color: #ae81ff; font-weight: 400; font-size: 10.5pt; font-family: "Courier New" } .c8 { font-size: 10.5pt; font-family: "Courier New"; color: #a6e22e; font-weight: 400 } .c15 { color: #000000; font-weight: 400; font-size: 11pt; font-family: "Arial" } .c13 { font-size: 10.5pt; font-family: "Courier New"; font-weight: 400 } .c16 { background-color: #ffffff; max-width: 468pt; padding: 72pt 72pt 72pt 72pt } .c1 { text-decoration: none; vertical-align: baseline; font-style: normal } .c14 { color: #75715e } .c7 { height: 11pt } .c10 { font-style: italic } .title { padding-top: 0pt; color: #000000; font-size: 26pt; padding-bottom: 3pt; font-family: "Arial"; line-height: 1.15; page-break-after: avoid; orphans: 2; widows: 2; text-align: left } .subtitle { padding-top: 0pt; color: #666666; font-size: 15pt; padding-bottom: 16pt; font-family: "Arial"; line-height: 1.15; page-break-after: avoid; orphans: 2; widows: 2; text-align: left } li { color: #000000; font-size: 11pt; font-family: "Arial" } p { margin: 0; color: #000000; font-size: 11pt; font-family: "Arial" } h1 { padding-top: 20pt; color: #000000; font-size: 20pt; padding-bottom: 6pt; font-family: "Arial"; line-height: 1.15; page-break-after: avoid; orphans: 2; widows: 2; text-align: left } h2 { padding-top: 18pt; color: #000000; font-size: 16pt; padding-bottom: 6pt; font-family: "Arial"; line-height: 1.15; page-break-after: avoid; orphans: 2; widows: 2; text-align: left } h3 { padding-top: 16pt; color: #434343; font-size: 14pt; padding-bottom: 4pt; font-family: "Arial"; line-height: 1.15; page-break-after: avoid; orphans: 2; widows: 2; text-align: left } h4 { padding-top: 14pt; color: #666666; font-size: 12pt; padding-bottom: 4pt; font-family: "Arial"; line-height: 1.15; page-break-after: avoid; orphans: 2; widows: 2; text-align: left } h5 { padding-top: 12pt; color: #666666; font-size: 11pt; padding-bottom: 4pt; font-family: "Arial"; line-height: 1.15; page-break-after: avoid; orphans: 2; widows: 2; text-align: left } h6 { padding-top: 12pt; color: #666666; font-size: 11pt; padding-bottom: 4pt; font-family: "Arial"; line-height: 1.15; page-break-after: avoid; font-style: italic; orphans: 2; widows: 2; text-align: left } .codeBgColor{ background-color: black; }  

Hi Friends,  
  
In this blog I will be creating a cascade drop down in the webpart properties of a SharePoint Framework - SPFx webpart.  
  

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgHUzdGf2esFGhUoRuzBdBjK3qGDLpiCOP8XI7nkCJSRCcfxWWcc4feZGk-0Rp-gjvpkAif3gdXm_cmkGPVqN-1bj_MmcIaIEqoCzH-2C0zFTDtMvD9HhJdMh6__mpBGlwO1qCxizDZPzDj/s1600/spv5.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgHUzdGf2esFGhUoRuzBdBjK3qGDLpiCOP8XI7nkCJSRCcfxWWcc4feZGk-0Rp-gjvpkAif3gdXm_cmkGPVqN-1bj_MmcIaIEqoCzH-2C0zFTDtMvD9HhJdMh6__mpBGlwO1qCxizDZPzDj/s1600/spv5.png)

  
  
In my previous post I have shown how to create a [dynamically populated dropdown in the SharePoint Framework SPFx webpart](https://www.sharepointwidgets.com/2018/04/sharepoint-framework-adding-dynamic.html). This blog will be in continuation to that, where I will be extending the previous example to populating the list in the dropdown.  
  
In this example I will be showing all the "Views" for the selected list. As we usually comes with the scenario where we need the cascade dropdown.  
  
For full code files you can refer here on github.  
  

### Step 1: Setting up your SharePoint environment

If you have not yet setup your SharePoint environment , then refer to my previous blog on [Setting up your SharePoint environment](https://www.sharepointwidgets.com/2018/01/3-steps-to-setup-sharepoint-framework.html).

  

### Step 2: Creating a empty SharePoint Framework Project

Create a empty SharePoint Framework project. If you are new than refer to my previous article on [Set up your new SPFx project](https://www.sharepointwidgets.com/2018/04/setup-your-new-spfx-project.html). 

  

### Step 3: Install supported NPM packages

I very much use the SharePoint Framework helper library, details of which can be found in one of my posts [SharePoint Framework (SPFx) Helper](https://www.sharepointwidgets.com/2017/10/sharepoint-framework-helper.html). I love this because it has all the methods that I use in most of my coding and it's easy. If you don't want to use it , then you need to write your own code from the scratch.

  

In order to install the npm package, execute the bellow command

  

npm install spfxhelper

  

### Step 4: Let's start coding !!

*   Firstly include the _spfxhelper_ class in the solution so that we can get all the available methods from that. I will be using the _SPCommonOperations_ class in this example, as can create custom query using this class.

import  { SPCommonOperations } from   'spfxhelper'

*   Declare the variables to hold the values of the lists and the corresponding views.

private  ddlListOptions :   IPropertyPaneDropdownOption \[\] \=  \[\];

  private  ddlViewsOptions :   IPropertyPaneDropdownOption \[\] \=  \[\];

  private  listsLoaded :   boolean   \=   false ;

  private   get   oSPComOps () :   SPCommonOperations  {

    return  SPCommonOperations. getInstance ( this .context.spHttpClient as   any , this .context.pageContext.web.absoluteUrl);

 }

  private   get   webUrl () : string {

    return   this .context.pageContext.web.absoluteUrl;

 }

  

*   Create a method to get all the view for the List

protected   getAllViews ( selectedList :   string ) :   Promise < IPropertyPaneDropdownOption \[\]> {

    let  ddlViewOptions :   IPropertyPaneDropdownOption \[\] \=  \[\];

    return   this .oSPComOps. queryGETResquest ( \` ${ this .webUrl } /\_api/web/lists/getByTitle(' ${ selectedList } ')/Views\` ). then ( respViews   \=>  {

      if  (respViews.ok) {

       respViews.result.value. forEach ( views   \=>  {

         ddlViewOptions. push ({

           key: views.Title,

           text: views.Title

         });

       });

     }

      return   Promise . resolve (ddlViewOptions);

   });

   )

  

*   Overwrite the method "getPropertyPaneConfiguration" so that we can track the changes made in the "lists" drop-down.

protected   onPropertyPaneFieldChanged ( propertyPath :   string , oldValue :   any , newValue :   any ) :   void  {

    if  (propertyPath \==   \`selectedList\` ) {

      this . getAllViews (newValue). then ( resView   \=>  {

        this .ddlViewsOptions \=  resView;

        this .context.propertyPane. refresh ();

     });

   }

 }

  

*   Initialize the drop-down control in the property pane

PropertyPaneDropdown ( \`selectedView\` ,{

                 label: \`select view\` ,

                 options: this .ddlViewsOptions,

                 disabled: this .ddlListOptions.length \==   0

               })

  

  

For full sample code, get it from git  
  
Code Sample ol { margin: 0; padding: 0 } table td, table th { padding: 0 } .c17 { padding-top: 0pt; padding-bottom: 0pt; line-height: 1.15; orphans: 2; widows: 2; text-align: left; background-color: black !important; } .c5 { padding-top: 0pt; padding-bottom: 0pt; line-height: 1.3571428571428572; orphans: 2; widows: 2; text-align: left; background-color: black !important; } .c4 { font-size: 10.5pt; font-family: "Courier New"; font-style: italic; color: #66d9ef; font-weight: 400; background-color: black !important; } .c6 { font-size: 10.5pt; font-family: "Courier New"; color: #66d9ef; font-weight: 400; background-color: black !important; } .c0 { font-size: 10.5pt; font-family: "Courier New"; color: #f8f8f2; font-weight: 400; background-color: black !important; } .c11 { color: #000000; font-weight: 400; font-size: 10.5pt; font-family: "Courier New"; background-color: black !important; } .c9 { font-size: 10.5pt; font-family: "Courier New"; color: #e6db74; font-weight: 400; background-color: black !important; } .c2 { font-size: 10.5pt; font-family: "Courier New"; color: #fd971f; font-weight: 400; background-color: black !important; } .c3 { font-size: 10.5pt; font-family: "Courier New"; color: #f92672; font-weight: 400; background-color: black !important; } .c12 { color: #ae81ff; font-weight: 400; font-size: 10.5pt; font-family: "Courier New"; background-color: black !important; } .c8 { font-size: 10.5pt; font-family: "Courier New"; color: #a6e22e; font-weight: 400; background-color: black !important; } .c15 { color: #000000; font-weight: 400; font-size: 11pt; font-family: "Arial"; background-color: black !important; } .c13 { font-size: 10.5pt; font-family: "Courier New"; font-weight: 400; background-color: black !important; } .c16 { background-color: #ffffff; max-width: 468pt; padding: 72pt 72pt 72pt 72pt; background-color: black !important; } .c1 { text-decoration: none; vertical-align: baseline; font-style: normal; background-color: black !important; } .c14 { color: #75715e; background-color: black !important; } .c7 { height: 11pt; background-color: black !important; } .c10 { font-style: italic; background-color: black !important; } .title { padding-top: 0pt; color: #000000; font-size: 26pt; padding-bottom: 3pt; font-family: "Arial"; line-height: 1.15; page-break-after: avoid; orphans: 2; widows: 2; text-align: left } .subtitle { padding-top: 0pt; color: #666666; font-size: 15pt; padding-bottom: 16pt; font-family: "Arial"; line-height: 1.15; page-break-after: avoid; orphans: 2; widows: 2; text-align: left } li { color: #000000; font-size: 11pt; font-family: "Arial" } p { margin: 0; color: #000000; font-size: 11pt; font-family: "Arial" } h1 { padding-top: 20pt; color: #000000; font-size: 20pt; padding-bottom: 6pt; font-family: "Arial"; line-height: 1.15; page-break-after: avoid; orphans: 2; widows: 2; text-align: left } h2 { padding-top: 18pt; color: #000000; font-size: 16pt; padding-bottom: 6pt; font-family: "Arial"; line-height: 1.15; page-break-after: avoid; orphans: 2; widows: 2; text-align: left } h3 { padding-top: 16pt; color: #434343; font-size: 14pt; padding-bottom: 4pt; font-family: "Arial"; line-height: 1.15; page-break-after: avoid; orphans: 2; widows: 2; text-align: left } h4 { padding-top: 14pt; color: #666666; font-size: 12pt; padding-bottom: 4pt; font-family: "Arial"; line-height: 1.15; page-break-after: avoid; orphans: 2; widows: 2; text-align: left } h5 { padding-top: 12pt; color: #666666; font-size: 11pt; padding-bottom: 4pt; font-family: "Arial"; line-height: 1.15; page-break-after: avoid; orphans: 2; widows: 2; text-align: left } h6 { padding-top: 12pt; color: #666666; font-size: 11pt; padding-bottom: 4pt; font-family: "Arial"; line-height: 1.15; page-break-after: avoid; font-style: italic; orphans: 2; widows: 2; text-align: left } .codeBgColor { background-color: black !important; }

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

import   \*   as  strings from   'DemoCascadeWebPartStrings' ;

import  DemoCascade from   './components/DemoCascade' ;

import  { IDemoCascadeProps } from   './components/IDemoCascadeProps' ;

import  { SPCommonOperations } from   'spfxhelper' ;

export   interface   IDemoCascadeWebPartProps  {

 description :   string ;

}

export   default   class   DemoCascadeWebPart   extends   BaseClientSideWebPart < IDemoCascadeWebPartProps \> {

  private  ddlListOptions :   IPropertyPaneDropdownOption \[\] \=  \[\];

  private  ddlViewsOptions :   IPropertyPaneDropdownOption \[\] \=  \[\];

  private  listsLoaded :   boolean   \=   false ;

  private   get   oSPComOps () :   SPCommonOperations  {

    return  SPCommonOperations. getInstance ( this .context.spHttpClient as   any , this .context.pageContext.web.absoluteUrl);

 }

  private   get   webUrl () : string {

    return   this .context.pageContext.web.absoluteUrl;

 }

  public   render () :   void  {

    const  element :   React . ReactElement < IDemoCascadeProps \> \=  React. createElement (

     DemoCascade,

     {

       description: this .properties.description

     }

   );

   ReactDom. render (element, this .domElement);

 }

  protected   get   dataVersion () :   Version  {

    return  Version. parse ( '1.0' );

 }

  protected   get   getAllLists () :   Promise < IPropertyPaneDropdownOption \[\]> {

    let  ddlOptions :   IPropertyPaneDropdownOption \[\] \=  \[\];

    return   this .oSPComOps. queryGETResquest ( \` ${ this .webUrl } /\_api/web/lists\` ). then ( resp   \=>  {

      if  (resp.ok) {

       resp.result.value. forEach ( lists   \=>  {

         ddlOptions. push ({

           key: lists.Title,

           text: lists.Title

         });

       });

     }

      return   Promise . resolve (ddlOptions);

   });

 }

  protected   getAllViews ( selectedList :   string ) :   Promise < IPropertyPaneDropdownOption \[\]> {

    let  ddlViewOptions :   IPropertyPaneDropdownOption \[\] \=  \[\];

    return   this .oSPComOps. queryGETResquest ( \` ${ this .webUrl } /\_api/web/lists/getByTitle(' ${ selectedList } ')/Views\` ). then ( respViews   \=>  {

      if  (respViews.ok) {

       respViews.result.value. forEach ( views   \=>  {

         ddlViewOptions. push ({

           key: views.Title,

           text: views.Title

         });

       });

     }

      return   Promise . resolve (ddlViewOptions);

   });

 }

  protected   onPropertyPaneFieldChanged ( propertyPath :   string , oldValue :   any , newValue :   any ) :   void  {

    if  (propertyPath \==   \`selectedList\` ) {

      this . getAllViews (newValue). then ( resView   \=>  {

        this .ddlViewsOptions \=  resView;

        this .context.propertyPane. refresh ();

     });

   }

 }

  protected   getPropertyPaneConfiguration () :   IPropertyPaneConfiguration  {

    // Check if the values are recieved

    if  ( ! this .listsLoaded) {

      // Call the method to get all the lists Titles

      this .getAllLists. then ( resp   \=>  {

        // Fill the values in the variable assigned

        this .ddlListOptions \=  resp;

        // update the flag so it is not called again

        this .listsLoaded \=   true ;

        // Refresh the property pane, to reflect the changes

        this .context.propertyPane. refresh ();

     });

   }

    return  {

     pages: \[

       {

         header: {

           description: strings.PropertyPaneDescription

         },

         groups: \[

           {

             groupName: strings.BasicGroupName,

             groupFields: \[

                PropertyPaneTextField ( 'description' , {

                 label: strings.DescriptionFieldLabel

               }),

                PropertyPaneDropdown ( \`selectedList\` , {

                 label: \`select List\` ,

                 options: this .ddlListOptions

               }),

                PropertyPaneDropdown ( \`selectedView\` ,{

                 label: \`select view\` ,

                 options: this .ddlViewsOptions,

                 disabled: this .ddlListOptions.length \==   0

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
Sumit Kanchan  
#SharePointWidgets #SharePointFramework #SPFx