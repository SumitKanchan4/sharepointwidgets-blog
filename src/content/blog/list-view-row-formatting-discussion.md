---
title: "List View row Formatting: Discussion Board"
pubDate: "2020-07-08"
description: "List View row Formatting: Discussion Board"
permalink: "/2020/07/list-view-row-formatting-discussion.html"
categories: ["SharePoint Online"]
---
Hi Friends,

  

I have seen that in on-prem many of the users are using the discussion feature, but in SharePoint Online we do not have this feature. To give it a thought I have implemented somewhat similar functionality.

  

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhcunOd1vY4rKmzQE37QQdgLR4q-2stHgygL1Z169fPS_hT9VDBphWXAAt0WELY6IHYQZ9Rnzs7zLud0sAlHKuqjipVEaTsRngLgBrDfGgznOD0KJelPBh3ddCi88PsfPDy3IvK82KOV-lk/s320/spv5.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhcunOd1vY4rKmzQE37QQdgLR4q-2stHgygL1Z169fPS_hT9VDBphWXAAt0WELY6IHYQZ9Rnzs7zLud0sAlHKuqjipVEaTsRngLgBrDfGgznOD0KJelPBh3ddCi88PsfPDy3IvK82KOV-lk/s810/spv5.png)

  

Discussion board formatting gives the ability to showcase the discussion which is a page, under specific category which will make more sense to the discussion board. So, whatever category you want to create, create the folder for that and the corresponding pages beneath it.

  

This discussion board formatted displays the banner image (not the thumbnail image) and showcases it in the front along with the title, description, Likes, Comments, Date of last edit, and the owner of the page(not the author).

  

No new column needs to be created only the existing column needs to be added to the view. For that execute the below PnP code

  

  

# If want to modify the existing view

Set-PnPView \-List "Site Pages" \-Identity "<Name of the view>" \-Fields "Modified",

"\_CommentCount","Description","ID","\_LikeCount","BannerImageUrl","\_AuthorByline","Title"

  

# If want to create a new view

Add-PnPView \-List "Site Pages" \-Title "Discussion Board" \-Fields "Modified","\_CommentCount",

"Description","ID","\_LikeCount","BannerImageUrl","\_AuthorByline","Title"

  

  

The above PnP code will add all the necessary columns to the view. Now paste the JSON in the formatter.

  

Code can be found **[here](https://github.com/SumitKanchan4/SP-List-Formatting/tree/master/Row%20Formatting/Discussion%20Board)**

  

[![List View row Formatting: Discussion Board](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgsJR8riv0HtB78c2sScict25ctla03V4xnZED_rdhOIlxg0o921sdTkL9uDxdThoheAu3NPuQM-hI_m64LybAqzTi-8LKt3oohsyylT7s6-u33LLLHZs7dsV9D8ZrAmA8uNK5fK40N_n2M/w781-h419/Discussion-Board+%25281%2529.gif "List View row Formatting: Discussion Board")](https://github.com/SumitKanchan4/SP-List-Formatting/tree/master/Row%20Formatting/Discussion%20Board)

  

  

  

  

Hope this will help you.

  

  

Happy Coding..!!

#Microsoft #RowFormatting #SharePointWidgets