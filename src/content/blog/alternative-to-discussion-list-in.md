---
title: "Alternative to Discussion list in SharePoint Online"
pubDate: "2021-04-19"
description: "Alternative to Discussion list in SharePoint Online"
permalink: "/2021/04/alternative-to-discussion-list-in.html"
categories: ["SharePoint Online"]
---
[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgAE0NE5IHMiq_KihVO0TCEcAiXIsHiGlCcDp-mHVadxCSI9Ay1N0V06DslML2oJbj3aUKVtspJABB9h_kRc99bfN5bmopnspJDpL9nGRCYDicQy9f8A4L_6MOKmeBibbkXg8THRBzPgiMG/w513-h280/DiscussionForum.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgAE0NE5IHMiq_KihVO0TCEcAiXIsHiGlCcDp-mHVadxCSI9Ay1N0V06DslML2oJbj3aUKVtspJABB9h_kRc99bfN5bmopnspJDpL9nGRCYDicQy9f8A4L_6MOKmeBibbkXg8THRBzPgiMG/s1110/DiscussionForum.png)

  

  

In SharePoint Online one of the most missed features from the legacy system is the ability to create discussion forums. Since we do not have the OOB functionality, but we still can achieve it using the OOB features. In this post, I will show you how you can create the discussion forums using OOB features and with a more attractive UI. 

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiHqJ0QBZIm_gRwZ20eHip9bKup2Z7fKBZUUga2mHpw1vB2lXXpSaXgzfs6X9nP5yaTMGLYEYUR9Y520FnJojeyajJATWaYfYLaYS_VCiXmkuLEu3jhTIGWfEO36sWHo1R_LkN87lU9jjkN/w640-h336/Discussion.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiHqJ0QBZIm_gRwZ20eHip9bKup2Z7fKBZUUga2mHpw1vB2lXXpSaXgzfs6X9nP5yaTMGLYEYUR9Y520FnJojeyajJATWaYfYLaYS_VCiXmkuLEu3jhTIGWfEO36sWHo1R_LkN87lU9jjkN/s1351/Discussion.png)

  

Let's start and set up the discussion Forum.

  

### STEP 1: Create necessary columns in Site Pages Library

To Achieve the functionality, I have made use of the "Site Pages" Library as it gives you the OOB ability to comment and like on the page. In order to make it fully usable, we will create a column 

*   PageType: This will tell us whether the page created is a discussion or the page

*   Values: Page, Discussion

  

### STEP 2: Create Custom View

Create a View (in my case I have created the view by the name Discussion), and filter it based on the page type equals "Discussion"

  

### STEP 3: Add Columns & View Formatting to the above-created view

Use the below code to add the necessary column into the view, so the metadata can be showing in the List view formatting.

  

  
Add-PnPView \-List "Site Pages" \-Title "Discussion Board" \-Fields "Modified","\_CommentCount","Description","ID","\_LikeCount","BannerImageUrl","\_AuthorByline","Title"

  

  

Formatting JSON can be taken from the below GitHub Link.

  

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgnWS4Ti-7S3DD4uZTYVEg9y9asR3fCKWZVvlzB2Ksw_ZfCSQA53POZy5vAK8Oi84dAW5v0zTblrvmuY7auQSrc9jBDs3Ez3ajDJAViYU-3sG8_dXCnb0NFW-An8MWcfjXcJUiZUDnTyjwG/w640-h110/githubLinkDiscussion.png)](https://github.com/SumitKanchan4/SP-List-Formatting/tree/master/Row%20Formatting/Discussion%20Board)

  

  

### Step 4: Create the Template

*   Create a Blank Page
*   Edit the Page Properties
*   Set the PageType property to "Discussion"
*   Save the page as a template

Now whenever the new page is created, the user will get the option to create the page with the template and in that case, this property need not be set manually every time.

  

### Step 5: Display the discussion list on any page

*   Create a blank page
*   Add the document library web part and select the "Site Pages" Library
*   Select the "Discussion" view created in Step 2
*   Hide the command bar (optional)

  

And Setup is completed. Now you have achieved the Discussion list alternative in SharePoint Online using the out-of-box features

  

Another benefit of this is that this is 

*   Highly scalable
*   Setup as many Discussion boards within the same site
*   Quick Setup can be scripted as well in order to replicate at multiple places
*   Out-of-box comments and likes count no need to have extra code
*   View count is still not accurate as MS uses 2 APIs to retrieve the information so there can be a mismatch in the count but is retrievable in future
*   Best Performance

  

Please let me know through your comments, how you liked the setup.

Thanks...

Sumit Kanchan