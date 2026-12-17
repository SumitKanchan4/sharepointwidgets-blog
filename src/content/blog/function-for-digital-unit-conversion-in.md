---
title: "Function for Digital Unit Conversion in Power BI (KB, MB, GB...)"
pubDate: "2021-02-02"
description: "Function for Digital Unit Conversion in Power BI (KB, MB, GB...)"
permalink: "/2021/02/function-for-digital-unit-conversion-in.html"
categories: ["Power Platform"]
---
[![Function for Digital Unit Conversion in Power BI (KB, MB, GB...) @SharePointWidgtes.com](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj_OGLqsrTkIe5rVy5AGc79Fri92DRJgbIt4voxm_AxgjL_-KLYD0DJkNPWfxonk6-DFTwdG14_TBsDlW-gYmcg6z2vbf4qiUK0ENpiq-fRVQI8S15ACF1jzhKbACdoiJxtwS8zM3kC8yhv/w400-h329/PowerBi.png "Function for Digital Unit Conversion in Power BI (KB, MB, GB...) @SharePointWidgtes.com")](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj_OGLqsrTkIe5rVy5AGc79Fri92DRJgbIt4voxm_AxgjL_-KLYD0DJkNPWfxonk6-DFTwdG14_TBsDlW-gYmcg6z2vbf4qiUK0ENpiq-fRVQI8S15ACF1jzhKbACdoiJxtwS8zM3kC8yhv/s560/PowerBi.png)

While displaying reports it is very common to convert the units. So today I will be displaying the function that can be used in order to convert the Units

  

  

Space \=

VAR total \=

    SUM ( Table1\[Used Space\] ) + 0

RETURN

    IF (

        total < 1024,

        FORMAT ( total, "#0.0# B" ),

        IF (

            total < POWER ( 2, 20 ),

            FORMAT ( total / POWER ( 2, 10 ), "#0.0# KB" ),

            IF (

                total < POWER ( 2, 30 ),

                FORMAT ( total / POWER ( 2, 20 ), "#0.0# MB" ),

                FORMAT ( total / POWER ( 2, 30 ), "#0.0# GB" )

            )

        )

    )

  

So if you look into the function the core logic is 

  

    B \--> KB then divide by POWER ( 2, 10 )

    B \--> MB then divide by POWER ( 2, 20 )

    B \--> GB then divide by POWER ( 2, 30 )

And...

KB \--> B then multiply by POWER ( 2, 10 )

    MB \--> B then multiply by POWER ( 2, 20 )

    GB \--> B then multiply by POWER ( 2, 30 )

  

Use the above method in order to convert the units and display them in a friendly text

  

  

Happy Coding..!!