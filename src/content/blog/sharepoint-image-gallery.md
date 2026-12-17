---
title: "SharePoint Image Gallery"
pubDate: "2017-08-14"
description: "SharePoint Image Gallery"
permalink: "/2017/08/sharepoint-image-gallery.html"
categories: ["SPFx & Dev", "SharePoint Online", "PowerShell & PnP"]
---
 Hi Friends,

SharePoint Framework Image Gallery webpart will allow you to create a image gallery with lot of options. These are beautiful galleries options with responsiveness and configurations.

In this webpart, there are 3 types of gallery views, which will help you in desiging your SharePoint page more attractive and more meaningful

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjb0U3kdxIq8BcrgVhnhUndvF8qezk-5QVm8m8-U1c8SvvUBBS3XL1ESmYiWoul8mkg9J-hSuqob_fnFzdfRS4COadYieWefvpe1WA6oHzbDv2RUm4H9lfyRq5tjenAY3ojpfOSNA4V7Y7n/w400-h253/SPFxImageGallery.png)](https://github.com/SumitKanchan4/SPFxImageGallery)

  

  

Check the code [here](https://github.com/SumitKanchan4/SPFxImageGallery)

## Gallery Views

*   Lightbox Layout
*   Carousel layout
*   List Layout

## Features..!!

*   Add Captions to the images
*   Create redirect links with any view
*   Add description to the List layout for more information
*   Choose source from the current site or any other site
*   Option to choose from multiple document libraries
*   Option to choose from the number of images
*   Option to choose from the auto-rotation and the duration in the carousel layout
*   Option to choose from number of images in a row, set as per your area

### Lightbox Layout Screen

This layout is a flexible layout where multiple images can be displayed in a small area. You have the option to choose the number of images in a row, which will make more configurable to suite your needs and ofcourse you have the option to choose the number of images as well. Below is the glimpse of it.

  

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiOOIQJrGt9dMoSeTVbB4jRihEo-2vaoZD6Na115Dbq-WJdC69RpNulJG0gctN8SZeTiXFF7-bUSA9d3H4kHOMTpDyrwuRUPazsALIHceihmuRP6kFu0AfzCCbFBOup_NVwwo3R56AI5elS/w640-h296/Lightbox.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiOOIQJrGt9dMoSeTVbB4jRihEo-2vaoZD6Na115Dbq-WJdC69RpNulJG0gctN8SZeTiXFF7-bUSA9d3H4kHOMTpDyrwuRUPazsALIHceihmuRP6kFu0AfzCCbFBOup_NVwwo3R56AI5elS/s1240/Lightbox.png)

  

### Carousel Layout Screen

New improved carousel effect, which makes it more appealing. Choose from the option to auto-rotate or keep it manual. Displays the number of items in the carousel and choose the speed of the auto-rotation.

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgI5MpN8ibHy7hEWLg-levCP2KHe9TwrCFbojADph3Uw0hcKmqu-2li971TORJibi5aJdDIzXyMzALO46T7qlNG7ERyUmzowNCtl0GqxlY7rPRC2-vS2kdHkrin9OyfncCq9fPtPvUP4BAH/w640-h354/Carousel.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgI5MpN8ibHy7hEWLg-levCP2KHe9TwrCFbojADph3Uw0hcKmqu-2li971TORJibi5aJdDIzXyMzALO46T7qlNG7ERyUmzowNCtl0GqxlY7rPRC2-vS2kdHkrin9OyfncCq9fPtPvUP4BAH/s988/Carousel.png)

  

  

### List Layout Screen

This layout is more informative with an image to attract the type of information. Create redirect link to navigate user if they want to know more.

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiGujvqrJEJiCwDWSpymIwApU-UFO9b-vFT2k4qvxkGKDm765jDUqSHI2EeI6Zynr8Dyg6kJ1t_3uZ88WVMfEYjA4xtcDhhwBpUnMq6Xss7MEEsp8UMpseeAlGcjKBgn6PeBT1OMjZ-0n1h/w640-h472/List.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiGujvqrJEJiCwDWSpymIwApU-UFO9b-vFT2k4qvxkGKDm765jDUqSHI2EeI6Zynr8Dyg6kJ1t_3uZ88WVMfEYjA4xtcDhhwBpUnMq6Xss7MEEsp8UMpseeAlGcjKBgn6PeBT1OMjZ-0n1h/s907/List.png)

  

  

## Prerequisites

Document library with below columns

Column Internal Name

Column Type

Enable

Yes/No

Description

Multiple lines of text

RedirectLink

Single line of text

Caption

Single line of text

## [](https://github.com/SumitKanchan4/SPFxImageGallery#how-to-add-the-webpart)How to add the webpart

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiXcrgyIQwAbMNDtDchv1d0_z4KJPW9JApfdc2cMFLnf7djPqtkobmE6cxd5NLHFt9M8ibZXy7SVU9_8nO7eavt28F7Z76JhmQ-XTRZeQxXI5S0SZJsu0GhPzPBJTHZZIg_KPOYktFB1k1_/s320/HowToAdd.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiXcrgyIQwAbMNDtDchv1d0_z4KJPW9JApfdc2cMFLnf7djPqtkobmE6cxd5NLHFt9M8ibZXy7SVU9_8nO7eavt28F7Z76JhmQ-XTRZeQxXI5S0SZJsu0GhPzPBJTHZZIg_KPOYktFB1k1_/s664/HowToAdd.png)

  

  

## Configuration

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgr_eUG6i9qREQQaY9UexpLeou8Q9VDesN3mrD8npZA1pZupDFBIlEkAWKVPypJIY8oxgkK7SfCT09Gnp9NHUGemP_TQj_KQO3ZxA3gk1YWyHJrhOLQZzjZxAqTQliTLf_vQzJATfcJG32Y/w640-h462/configuration.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgr_eUG6i9qREQQaY9UexpLeou8Q9VDesN3mrD8npZA1pZupDFBIlEkAWKVPypJIY8oxgkK7SfCT09Gnp9NHUGemP_TQj_KQO3ZxA3gk1YWyHJrhOLQZzjZxAqTQliTLf_vQzJATfcJG32Y/s1692/configuration.png)

  

[Code & Package](https://github.com/SumitKanchan4/SPFxImageGallery)

  

Happy Coding...!!

#SharePointWidgets #Microsoft #SPFx