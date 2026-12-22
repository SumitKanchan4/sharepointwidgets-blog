---
title: "Useful RegEx patterns"
pubDate: "2018-04-20"
description: "Useful RegEx patterns"
permalink: "/2018/04/useful-regex-patterns.html"
categories: ["Modern JS / TypeScript", "AI & Agents"]
---
Hi Friends,  
  
Today I am not writing something about the SharePoint, but this will be more useful for the client side development. So in many scenarios we need to validate the input string eg valid email address and more.  
  

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjnU3aOSBG_BFUvwiGvkJmZ1VkFrixnYfy0B2lcPjDakJw1KSXPRWcIiEXS1MVIzxzvc_z7jhyphenhyphend3OD2fFTgjG5KvOmTseZ6jrBxdcUcRCPsf2dCrwDUR1mKUbxOEeb_3si_vgf4-yGnLA4g/s1600/spv5.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjnU3aOSBG_BFUvwiGvkJmZ1VkFrixnYfy0B2lcPjDakJw1KSXPRWcIiEXS1MVIzxzvc_z7jhyphenhyphend3OD2fFTgjG5KvOmTseZ6jrBxdcUcRCPsf2dCrwDUR1mKUbxOEeb_3si_vgf4-yGnLA4g/s1600/spv5.png)

  
  
I have found some of the common used validations which we can validate using the regular expressions. I'll be adding more to these as I encounter more and feel free to let me know if you need any more.  
  
  

/\* info (hed, dek, source, credit) \*/ .rg-container { font-family: 'Lato', Helvetica, Arial, sans-serif; font-size: 16px; line-height: 1.4; margin: 0; padding: 1em 0.5em; color: #222; } .rg-header { margin-bottom: 1em; text-align: left; } .rg-header > \* { display: block; } .rg-hed { font-weight: bold; font-size: 1.4em; } .rg-dek { font-size: 1em; } .rg-source { margin: 0; font-size: 0.75em; text-align: right; } .rg-source .pre-colon { text-transform: uppercase; } .rg-source .post-colon { font-weight: bold; } /\* table \*/ table.rg-table { width: 100%; margin-bottom: 0.5em; font-size: 1em; border-collapse: collapse; border-spacing: 0; } table.rg-table tr { -moz-box-sizing: border-box; box-sizing: border-box; margin: 0; padding: 0; border: 0; font-size: 100%; font: inherit; vertical-align: baseline; text-align: left; color: #333; } table.rg-table thead { border-bottom: 3px solid #ddd; } table.rg-table tr { border-bottom: 1px solid #ddd; color: #222; } table.rg-table tr.highlight { background-color: #dcf1f0 !important; } table.rg-table.zebra tr:nth-child(even) { background-color: #f6f6f6; } table.rg-table th { font-weight: bold; padding: 0.35em; font-size: 0.9em; } table.rg-table td { padding: 0.35em; font-size: 0.9em; } table.rg-table .highlight td { font-weight: bold; } table.rg-table th.number, td.number { text-align: right; } /\* media queries \*/ @media screen and (max-width: 600px) { .rg-container { max-width: 600px; margin: 0 auto; } table.rg-table { width: 100%; } table.rg-table tr.hide-mobile, table.rg-table th.hide-mobile, table.rg-table td.hide-mobile { display: none; } table.rg-table thead { display: none; } table.rg-table tbody { width: 100%; } table.rg-table tr, table.rg-table th, table.rg-table td { display: block; padding: 0; } table.rg-table tr { border-bottom: none; margin: 0 0 1em 0; padding: 0.5em; } table.rg-table tr.highlight { background-color: inherit !important; } table.rg-table.zebra tr:nth-child(even) { background-color: transparent; } table.rg-table.zebra td:nth-child(even) { background-color: #f6f6f6; } table.rg-table tr:nth-child(even) { background-color: transparent; } table.rg-table td { padding: 0.5em 0 0.25em 0; border-bottom: 1px dotted #ccc; text-align: right; } table.rg-table td\[data-title\]:before { content: attr(data-title); font-weight: bold; display: inline-block; content: attr(data-title); float: left; margin-right: 0.5em; font-size: 0.95em; } table.rg-table td:last-child { padding-right: 0; border-bottom: 2px solid #ccc; } table.rg-table td:empty { display: none; } table.rg-table .highlight td { background-color: inherit; font-weight: normal; } }  

Commonly used Regular Expressions

Title

Description

Regular Expression

Date Time Format

Regular expression will match the dates with dashes or slashes or spaces. eg: dd-mm-yyy or dd/mm/yyy and optional time separated by space or dash eg: dd-mm-yyy-hh:mm:ss

/^(0?\[1-9\]|\[12\]\[0-9\]|3\[01\])(\[ \\/\\-\])(0?\[1-9\]|1\[012\])\\2(\[0-9\]\[0-9\]\[0-9\]\[0-9\])((\[ -\])(\[0-1\]?\[0-9\]|2\[0-3\]):\[0-5\]?\[0-9\]:\[0-5\]?\[0-9\])?$/

24 hour time format

Regular expression to matches time in 24 hour format

/^(\[01\]?\[0-9\]|2\[0-3\]):\[0-5\]\[0-9\]$/

ISO 8601 format for Date and Time

Regular expression will match the valid ISO-8601 date and time format

/^(?!\[+-\]?\\d{4,5}-?(?:\\d{2}|W\\d{2})T)(?:|(\\d{4}|\[+-\]\\d{5})-?(?:|(0\\d|1\[0-2\])(?:|-?(\[0-2\]\\d|3\[0-1\]))|(\[0-2\]\\d{2}|3\[0-5\]\\d|36\[0-6\])|W(\[0-4\]\\d|5\[0-3\])(?:|-?(\[1-7\])))(?:(?!\\d)|T(?=\\d)))(?:|(\[01\]\\d|2\[0-4\])(?:|:?(\[0-5\]\\d)(?:|:?(\[0-5\]\\d)(?:|\\.(\\d{3})))(?:|\[zZ\]|(\[+-\](?:\[01\]\\d|2\[0-4\]))(?:|:?(\[0-5\]\\d)))))$/

HTML tags

Regular expression to match opening and closing HTML tags with content between

/^<(\[a-z1-6\]+)(\[^<\]+)\*(?:>(.\*)<\\/\\1>| \*\\/>)$/

Password

Regular expression to validate string between 3 and 16 characters, allowing alphanumeric characters and hyphens and underscores

/^\[a-zA-Z0-9\_-\]{3,16}$/

Hex Color Value

Regular expression to validate the hex color

/^#?(\[a-fA-F0-9\]{6}|\[a-fA-F0-9\]{3})$/

Email

Regular expression to verify if there is '@' in the email address mentioned

/^.+@.+$/

Source of an image

Regular expression which matches the src attribute of an image HTML tag

/^<\\s\*img\[^>\]+src\\s\*=\\s\*(\["'\])(.\*?)\\1\[^>\]\*>$/

Positive Integer

Regular expression for positive integer

/^\\d+$/

Negative Integer

Regular expression for negative integer

/^-\\d+$/

Integer

Regular expression for integer

/^-?\\d+$/

Number

Regular expression for Integer or float which are positive as well as negative

/^-?\\d\*\\.?\\d+$/

Positive Number

Regular expression for Integer or float which are positive

/^-\\d\*\\.?\\d+$/

Negative Number

Regular expression for Integer or float which are negative

/^\\d\*\\.?\\d+$/

New Line

Regular expression for new line in the text

/\[\\r\\n\]|$/

CSS Comments

Regular expression to match the standard CSS comments

/\\/\\\*\[^\*\]\*\\\*+(\[^\\/\*\]\[^\*\]\*\\\*+)\*\\//

  
  
Happy Validating  
\- Sumit Kanchan