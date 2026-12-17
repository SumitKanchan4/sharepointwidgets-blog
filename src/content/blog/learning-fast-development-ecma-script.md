---
title: "Learning fast development : ECMA script useful methods"
pubDate: "2020-08-19"
description: "Learning fast development : ECMA script useful methods"
permalink: "/2020/08/learning-fast-development-ecma-script.html"
categories: ["Modern JS / TypeScript", "PowerShell & PnP"]
---
html, body, div, span, applet, object, iframe, h1, h2, h3, h4, h5, h6, p, blockquote, pre, a, abbr, acronym, address, big, cite, code, del, dfn, em, img, ins, kbd, q, s, samp, small, strike, strong, sub, sup, tt, var, b, u, i, center, dl, dt, dd, ol, ul, li, fieldset, form, label, legend, table, caption, tbody, tfoot, thead, tr, th, td, article, aside, canvas, details, embed, figure, figcaption, footer, header, hgroup, menu, nav, output, ruby, section, summary, time, mark, audio, video { margin: 0px; padding: 0px; border: 0px; font-size: 100%; font-weight: inherit; font-family: inherit; font-style: inherit; vertical-align: baseline; }\* { box-sizing: border-box; }.container.jsx-3458713232 .bg.jsx-3458713232 { background: 0% 0% / auto repeat rgb(171, 184, 195); position: absolute; top: 0px; right: 0px; bottom: 0px; left: 0px; }html, body, div, span, applet, object, iframe, h1, h2, h3, h4, h5, h6, p, blockquote, pre, a, abbr, acronym, address, big, cite, code, del, dfn, em, img, ins, kbd, q, s, samp, small, strike, strong, sub, sup, tt, var, b, u, i, center, dl, dt, dd, ol, ul, li, fieldset, form, label, legend, table, caption, tbody, tfoot, thead, tr, th, td, article, aside, canvas, details, embed, figure, figcaption, footer, header, hgroup, menu, nav, output, ruby, section, summary, time, mark, audio, video { margin: 0px; padding: 0px; border: 0px; font-size: 100%; font-weight: inherit; font-family: inherit; font-style: inherit; vertical-align: baseline; }\* { box-sizing: border-box; }.container.jsx-3458713232 .bg.jsx-3458713232 { background: 0% 0% / auto repeat rgb(171, 184, 195); position: absolute; top: 0px; right: 0px; bottom: 0px; left: 0px; }.section.jsx-3010492552, .export-container.jsx-3010492552 { height: 100%; display: flex; flex-direction: column; -webkit-box-pack: center; justify-content: center; -webkit-box-align: center; align-items: center; overflow: hidden; }.container.jsx-3458713232 { position: relative; min-width: 90px; max-width: 1024px; padding: 15px 11px; }.window-controls.jsx-1642281216 { margin-top: -24px; position: relative; top: 34px; margin-left: 14px; margin-right: 0px; z-index: 2; text-align: initial; }.window-title-container.jsx-1642281216 { position: absolute; margin: 0px; top: -3px; left: -9px; width: 100%; text-align: center; }input.jsx-1642281216 { width: 250px; background: none; outline: none; border: none; text-align: center; max-width: calc(100% - 140px); font-size: 14px; color: rgb(255, 255, 255); }.container.jsx-3458713232 .CodeMirror\_\_container { min-width: inherit; position: relative; z-index: 1; border-radius: 5px; box-shadow: rgba(0, 0, 0, 0.55) 0px 20px 68px; }.CodeMirror\_\_container .CodeMirror { color: rgb(230, 230, 230) !important; background-color: rgb(41, 42, 43) !important; }.container.jsx-3458713232 .CodeMirror\_\_container .CodeMirror { height: auto; min-width: inherit; padding: 18px 18px 18px 12px; border-radius: 5px; font-size: 14px; line-height: 133%; font-variant-ligatures: contextual; font-feature-settings: "calt"; user-select: none; font-family: Hack, monospace !important; }.container.jsx-3458713232 .window-controls + .CodeMirror\_\_container > .CodeMirror { padding-top: 48px; }.CodeMirror { font-family: monospace; height: 300px; color: rgb(0, 0, 0); direction: ltr; }.CodeMirror { position: relative; overflow: hidden; background: rgb(255, 255, 255); }.cm-s-panda-syntax { background: rgb(41, 42, 43); color: rgb(230, 230, 230); line-height: 1.5; font-family: "Operator Mono", "Source Code Pro", Menlo, Monaco, Consolas, "Courier New", monospace; }.CodeMirror-gutter-filler, .CodeMirror-hscrollbar, .CodeMirror-scrollbar-filler, .CodeMirror-vscrollbar { position: absolute; z-index: 6; display: none; }.CodeMirror-vscrollbar { right: 0px; top: 0px; overflow: hidden scroll; }.container.jsx-3458713232 .CodeMirror-scroll, .container.jsx-3458713232 .CodeMirror-hscrollbar { overflow: hidden !important; }.CodeMirror-hscrollbar { bottom: 0px; left: 0px; overflow: scroll hidden; }.CodeMirror-gutter-filler, .CodeMirror-scrollbar-filler { background-color: rgb(255, 255, 255); }.CodeMirror-scrollbar-filler { right: 0px; bottom: 0px; }.CodeMirror-gutter-filler { left: 0px; bottom: 0px; }.CodeMirror-scroll { margin-bottom: -30px; margin-right: -30px; padding-bottom: 30px; height: 100%; outline: 0px; position: relative; overflow: scroll !important; }.CodeMirror-gutter, .CodeMirror-gutters, .CodeMirror-linenumber, .CodeMirror-scroll, .CodeMirror-sizer { box-sizing: content-box; }.CodeMirror-sizer { position: relative; border-right: 30px solid transparent; }.CodeMirror-lines { padding: 4px 0px; }.CodeMirror-lines { cursor: text; min-height: 1px; }.CodeMirror-measure { position: absolute; width: 100%; height: 0px; overflow: hidden; visibility: hidden; }.CodeMirror pre { padding: 0px 4px; }.CodeMirror pre { border-radius: 0px; border-width: 0px; background: 0px 0px; font-family: inherit; font-size: inherit; margin: 0px; white-space: pre; overflow-wrap: normal; line-height: inherit; color: inherit; z-index: 2; position: relative; overflow: visible; -webkit-tap-highlight-color: transparent; font-variant-ligatures: contextual; }.CodeMirror-wrap pre { overflow-wrap: break-word; white-space: pre-wrap; word-break: normal; }.CodeMirror-measure pre { position: static; }div.CodeMirror-cursors { visibility: hidden; position: relative; z-index: 3; }.container.jsx-3458713232 .CodeMirror-cursor { }.CodeMirror-cursor { border-left: 1px solid rgb(0, 0, 0); border-right: none; width: 0px; }.CodeMirror-cursor { position: absolute; pointer-events: none; }.cm-s-panda-syntax .CodeMirror-cursor { border-color: rgb(255, 44, 109); }.CodeMirror-code { outline: 0px; }.cm-keyword { color: rgb(255, 117, 181) !important; }.cm-s-panda-syntax .cm-keyword { color: rgb(255, 117, 181); }.cm-def { color: rgb(230, 230, 230) !important; }.cm-s-panda-syntax .cm-def { color: rgb(230, 230, 230); }.cm-operator { color: rgb(243, 243, 243) !important; }.cm-s-panda-syntax .cm-operator { color: rgb(243, 243, 243); }.cm-string, .cm-string-2 { color: rgb(25, 249, 216) !important; }.cm-s-panda-syntax .cm-string { color: rgb(25, 249, 216); }.cm-number { color: rgb(255, 184, 108) !important; }.cm-s-panda-syntax .cm-number { color: rgb(255, 184, 108); }.cm-variable { color: rgb(255, 184, 108) !important; }.cm-s-panda-syntax .cm-variable { color: rgb(255, 184, 108); }.cm-comment { color: rgb(103, 107, 121) !important; }.cm-s-panda-syntax .cm-comment { font-style: italic; color: rgb(103, 107, 121); }.cm-property { color: rgb(243, 243, 243) !important; }.cm-s-panda-syntax .cm-property { color: rgb(243, 243, 243); }.cm-tab { display: inline-block; text-decoration: inherit; }.cm-s-panda-syntax .cm-string-2 { color: rgb(255, 184, 108); }.container.jsx-3458713232 .CodeMirror-gutters { background-color: unset; border-right: none; }.CodeMirror-gutters { border-right: 1px solid rgb(221, 221, 221); background-color: rgb(247, 247, 247); white-space: nowrap; }.CodeMirror-gutters { position: absolute; left: 0px; top: 0px; min-height: 100%; z-index: 3; }.cm-s-panda-syntax .CodeMirror-gutters { background: rgb(41, 42, 43); border-right-color: rgba(255, 255, 255, 0.1); }.container.jsx-3458713232 .container-bg.jsx-3458713232 { position: absolute; top: 0px; right: 0px; bottom: 0px; left: 0px; }.container.jsx-3458713232 .white.jsx-3458713232 { background: rgb(255, 255, 255); position: absolute; top: 0px; right: 0px; bottom: 0px; left: 0px; }.container.jsx-3458713232 .alpha.jsx-3458713232 { position: absolute; top: 0px; right: 0px; bottom: 0px; left: 0px; background: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAMUlEQVQ4T2NkYGAQYcAP3uCTZhw1gGGYhAGBZIA/nYDCgBDAm9BGDWAAJyRCgLaBCAAgXwixzAS0pgAAAABJRU5ErkJggg=="); }.handler.jsx-3322986180 { z-index: 2; position: absolute; background-color: rgb(87, 181, 249); top: 11px; bottom: 11px; right: 11px; width: 8px; cursor: ew-resize; opacity: 0; }.handler.jsx-3322986180:hover { opacity: 0.4; }.twitter-png-fix.jsx-3010492552 { height: 0px; width: 100%; background: rgba(0, 0, 0, 0.01); }html, body, div, span, applet, object, iframe, h1, h2, h3, h4, h5, h6, p, blockquote, pre, a, abbr, acronym, address, big, cite, code, del, dfn, em, img, ins, kbd, q, s, samp, small, strike, strong, sub, sup, tt, var, b, u, i, center, dl, dt, dd, ol, ul, li, fieldset, form, label, legend, table, caption, tbody, tfoot, thead, tr, th, td, article, aside, canvas, details, embed, figure, figcaption, footer, header, hgroup, menu, nav, output, ruby, section, summary, time, mark, audio, video { margin: 0px; padding: 0px; border: 0px; font-size: 100%; font-weight: inherit; font-family: inherit; font-style: inherit; vertical-align: baseline; }\* { box-sizing: border-box; }.container.jsx-3458713232 .bg.jsx-3458713232 { background: 0% 0% / auto repeat rgb(171, 184, 195); position: absolute; top: 0px; right: 0px; bottom: 0px; left: 0px; }.section.jsx-3010492552, .export-container.jsx-3010492552 { height: 100%; display: flex; flex-direction: column; -webkit-box-pack: center; justify-content: center; -webkit-box-align: center; align-items: center; overflow: hidden; }.container.jsx-3458713232 { position: relative; min-width: 90px; max-width: 1024px; padding: 15px 11px; }.window-controls.jsx-1642281216 { margin-top: -24px; position: relative; top: 34px; margin-left: 14px; margin-right: 0px; z-index: 2; text-align: initial; }.window-title-container.jsx-1642281216 { position: absolute; margin: 0px; top: -3px; left: -9px; width: 100%; text-align: center; }input.jsx-1642281216 { width: 250px; background: none; outline: none; border: none; text-align: center; max-width: calc(100% - 140px); font-size: 14px; color: rgb(255, 255, 255); }.container.jsx-3458713232 .CodeMirror\_\_container { min-width: inherit; position: relative; z-index: 1; border-radius: 5px; box-shadow: rgba(0, 0, 0, 0.55) 0px 20px 68px; }.CodeMirror\_\_container .CodeMirror { color: rgb(230, 230, 230) !important; background-color: rgb(41, 42, 43) !important; }.container.jsx-3458713232 .CodeMirror\_\_container .CodeMirror { height: auto; min-width: inherit; padding: 18px 18px 18px 12px; border-radius: 5px; font-size: 14px; line-height: 133%; font-variant-ligatures: contextual; font-feature-settings: "calt"; user-select: none; font-family: Hack, monospace !important; }.container.jsx-3458713232 .window-controls + .CodeMirror\_\_container > .CodeMirror { padding-top: 48px; }.CodeMirror { font-family: monospace; height: 300px; color: rgb(0, 0, 0); direction: ltr; }.CodeMirror { position: relative; overflow: hidden; background: rgb(255, 255, 255); }.cm-s-panda-syntax { background: rgb(41, 42, 43); color: rgb(230, 230, 230); line-height: 1.5; font-family: "Operator Mono", "Source Code Pro", Menlo, Monaco, Consolas, "Courier New", monospace; }.CodeMirror-gutter-filler, .CodeMirror-hscrollbar, .CodeMirror-scrollbar-filler, .CodeMirror-vscrollbar { position: absolute; z-index: 6; display: none; }.CodeMirror-vscrollbar { right: 0px; top: 0px; overflow: hidden scroll; }.container.jsx-3458713232 .CodeMirror-scroll, .container.jsx-3458713232 .CodeMirror-hscrollbar { overflow: hidden !important; }.CodeMirror-hscrollbar { bottom: 0px; left: 0px; overflow: scroll hidden; }.CodeMirror-gutter-filler, .CodeMirror-scrollbar-filler { background-color: rgb(255, 255, 255); }.CodeMirror-scrollbar-filler { right: 0px; bottom: 0px; }.CodeMirror-gutter-filler { left: 0px; bottom: 0px; }.CodeMirror-scroll { margin-bottom: -30px; margin-right: -30px; padding-bottom: 30px; height: 100%; outline: 0px; position: relative; overflow: scroll !important; }.CodeMirror-gutter, .CodeMirror-gutters, .CodeMirror-linenumber, .CodeMirror-scroll, .CodeMirror-sizer { box-sizing: content-box; }.CodeMirror-sizer { position: relative; border-right: 30px solid transparent; }.CodeMirror-lines { padding: 4px 0px; }.CodeMirror-lines { cursor: text; min-height: 1px; }.CodeMirror-measure { position: absolute; width: 100%; height: 0px; overflow: hidden; visibility: hidden; }.CodeMirror pre { padding: 0px 4px; }.CodeMirror pre { border-radius: 0px; border-width: 0px; background: 0px 0px; font-family: inherit; font-size: inherit; margin: 0px; white-space: pre; overflow-wrap: normal; line-height: inherit; color: inherit; z-index: 2; position: relative; overflow: visible; -webkit-tap-highlight-color: transparent; font-variant-ligatures: contextual; }.CodeMirror-wrap pre { overflow-wrap: break-word; white-space: pre-wrap; word-break: normal; }.CodeMirror-measure pre { position: static; }div.CodeMirror-cursors { visibility: hidden; position: relative; z-index: 3; }.container.jsx-3458713232 .CodeMirror-cursor { }.CodeMirror-cursor { border-left: 1px solid rgb(0, 0, 0); border-right: none; width: 0px; }.CodeMirror-cursor { position: absolute; pointer-events: none; }.cm-s-panda-syntax .CodeMirror-cursor { border-color: rgb(255, 44, 109); }.CodeMirror-code { outline: 0px; }.cm-keyword { color: rgb(255, 117, 181) !important; }.cm-s-panda-syntax .cm-keyword { color: rgb(255, 117, 181); }.cm-def { color: rgb(230, 230, 230) !important; }.cm-s-panda-syntax .cm-def { color: rgb(230, 230, 230); }.cm-operator { color: rgb(243, 243, 243) !important; }.cm-s-panda-syntax .cm-operator { color: rgb(243, 243, 243); }.cm-string, .cm-string-2 { color: rgb(25, 249, 216) !important; }.cm-s-panda-syntax .cm-string { color: rgb(25, 249, 216); }.cm-number { color: rgb(255, 184, 108) !important; }.cm-s-panda-syntax .cm-number { color: rgb(255, 184, 108); }.cm-variable { color: rgb(255, 184, 108) !important; }.cm-s-panda-syntax .cm-variable { color: rgb(255, 184, 108); }.cm-comment { color: rgb(103, 107, 121) !important; }.cm-s-panda-syntax .cm-comment { font-style: italic; color: rgb(103, 107, 121); }.cm-property { color: rgb(243, 243, 243) !important; }.cm-s-panda-syntax .cm-property { color: rgb(243, 243, 243); }.cm-tab { display: inline-block; text-decoration: inherit; }.cm-s-panda-syntax .cm-string-2 { color: rgb(255, 184, 108); }.container.jsx-3458713232 .CodeMirror-gutters { background-color: unset; border-right: none; }.CodeMirror-gutters { border-right: 1px solid rgb(221, 221, 221); background-color: rgb(247, 247, 247); white-space: nowrap; }.CodeMirror-gutters { position: absolute; left: 0px; top: 0px; min-height: 100%; z-index: 3; }.cm-s-panda-syntax .CodeMirror-gutters { background: rgb(41, 42, 43); border-right-color: rgba(255, 255, 255, 0.1); }.container.jsx-3458713232 .container-bg.jsx-3458713232 { position: absolute; top: 0px; right: 0px; bottom: 0px; left: 0px; }.container.jsx-3458713232 .white.jsx-3458713232 { background: rgb(255, 255, 255); position: absolute; top: 0px; right: 0px; bottom: 0px; left: 0px; }.container.jsx-3458713232 .alpha.jsx-3458713232 { position: absolute; top: 0px; right: 0px; bottom: 0px; left: 0px; background: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAMUlEQVQ4T2NkYGAQYcAP3uCTZhw1gGGYhAGBZIA/nYDCgBDAm9BGDWAAJyRCgLaBCAAgXwixzAS0pgAAAABJRU5ErkJggg=="); }.handler.jsx-3322986180 { z-index: 2; position: absolute; background-color: rgb(87, 181, 249); top: 11px; bottom: 11px; right: 11px; width: 8px; cursor: ew-resize; opacity: 0; }.handler.jsx-3322986180:hover { opacity: 0.4; }.twitter-png-fix.jsx-3010492552 { height: 0px; width: 100%; background: rgba(0, 0, 0, 0.01); }.CodeMirror\_\_container .CodeMirror { color: rgb(212, 212, 212) !important; background-color: rgb(30, 30, 30) !important; }.cm-keyword { color: rgb(197, 134, 192) !important; }.cm-def { color: rgb(220, 220, 170) !important; }.cm-operator { color: rgb(212, 212, 212) !important; }.cm-string, .cm-string-2 { color: rgb(206, 145, 120) !important; }.cm-number { color: rgb(181, 206, 168) !important; }.cm-variable { color: rgb(156, 220, 254) !important; }.cm-comment { color: rgb(106, 153, 85) !important; }.cm-property { color: rgb(220, 220, 170) !important; }@media print{.CodeMirror div.CodeMirror-cursors { visibility: hidden; }}@media print{.CodeMirror div.CodeMirror-cursors { visibility: hidden; }}@media print{.CodeMirror div.CodeMirror-cursors { visibility: hidden; }}

 Hi Friends,

In this blog post, I will be updating the most useful ECMA methods that are often used and are very useful in getting the expected results and also speeds up the development time.

  

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj52Pmch8LudDoSL3gU5LTaKoDNUZeqEV6ynbKvVlNTm4A6u9CBqZvmYGyARqGf89kKEa43Q4G1hmP3HGqPD7NMJePdR4byAyZ_FHvIpK5stiRFyDNBCHSbPgk1gs1iiq3p6SFfIIM3S_4F/s640/Token+request+failed.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj52Pmch8LudDoSL3gU5LTaKoDNUZeqEV6ynbKvVlNTm4A6u9CBqZvmYGyARqGf89kKEa43Q4G1hmP3HGqPD7NMJePdR4byAyZ_FHvIpK5stiRFyDNBCHSbPgk1gs1iiq3p6SFfIIM3S_4F/s850/Token+request+failed.png)

  

Go through them and try them, and I am quite confident you'll see the difference.

## Template Literals

  

  

xxxxxxxxxx

const Currency1 \= "Dollars";

const Currency2 \= "Rupees";

const exchange\_rate \= 72;

​

news\_string \= "Today 100 " + Currency1 + " are trading for " + exchange\_rate \* 100 + " " + Currency2;

//The normal way

console.log(news\_string);   //Today 100 Dollars are trading for 7200 Rupees

​

//The template literal way

news\_string\_tl \= \`Today 100 ${Currency1} are trading for ${exchange\_rate \* 100} ${Currency2}\`;

console.log(news\_string\_tl);    //Today 100 Dollars are trading for 7200 Rupees

  

## Destructuring Objects

  

xxxxxxxxxx

const financialInfo \= {

  City: "New York",

  Artform: "Jazz",

  Artist: "Miles Davis",

  TicketCurrency: "$",

  Cost: 200,

};

​

//Destructuring Object

const { Artist, TicketCurrency, Cost } \= financialInfo;

console.log(\`For ${Artist} please pay ${Cost}${TicketCurrency}\`);   // For Miles Davis please pay 200$

​

//Object destructuring with alias creation

const { Artist: a, TicketCurrency: tc, Cost: c } \= financialInfo;

console.log(\`For ${a} please pay ${c}${tc}\`);   // For Miles Davis please pay 200$  

## For-of Loop

  
  

xxxxxxxxxx

let details \= \[11, 13, 17, "Prime Numbers"\];

​

//Looping through array

for (const detail of details) {

  console.log(detail);

}

​

//Output

11

13

17

Prime Numbers

## Spread Operator

  
  

xxxxxxxxxx

array1 \= \[1, 2, 3, 5\];

object1 \= {

  key1: "value1",

  key2: "value2",

};

​

//Spread operator in array

array2 \= \[10, ...array1\];

console.log(array2);    // \[10,1,2,3,5\]

​

//Spread operator in object

object2 \= {

  key3: "value3",

  ...object1,

};

console.log(object2);   // {key3:'value3', key1:'value1', key2:'value2'}

## Arrow Functions

  
  

x

//The old way of writing functions

var addf \= function add(x, y) {

  var sum \= x + y;

  return sum;

};

console.log(\`The sum is : ${addf(10, 20)}\`);    //The sum is : 30

​

//The new way of writing functions

var newAdd \= (x, y) \=> x + y;

console.log(\`The sum is : ${newAdd(10, 20)}\`);  //The sum is : 30

## Default Parameters

  
  

x

//Default parameter z

var sum \= function (x, y, z \= 10) {

  return x + y + z;

};

console.log(\`Sum = ${sum(10, 20)}\`);    //Sum = 40

console.log(\`Sum = ${sum(10, 20, 5)}\`); //Sum = 35

## Sets

  
  

x

//Create set from an array

var set1 \= new Set(\[1, 2, 2, 3, 3, 3, 4, 4, 4, 4\]);

console.log(set1);  //\[1,2,3,4\]

//Add a new element to it

set1.add(5);        

console.log(set1);  //\[1,2,3,4,5\]

  

  

Hope these methods will help you in gaining momentum while coding and getting the result right.

  

Happy coding..!!

#Javascript #SharePointWidgets #Typescript