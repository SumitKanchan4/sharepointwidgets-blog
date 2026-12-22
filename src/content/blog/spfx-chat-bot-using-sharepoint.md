---
title: "SPFx Chat Bot - using SharePoint Framework Extension"
pubDate: "2020-09-02"
description: "SPFx Chat Bot - using SharePoint Framework Extension"
permalink: "/2020/09/spfx-chat-bot-using-sharepoint.html"
categories: ["SharePoint Online", "AI & Agents", "SPFx & Dev"]
---
 Hi Friends,

  

Today I have created an SPFx chatbot using the SharePoint Framework extension. This is a small simple to configure bot. It consumes the QnAMaker API to retrieve the answers for the asked questions.

[![SPFx Chat Bot - using SharePoint Framework Extension](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh6uFVNpnDXLZ0K3xJ_oGtT1rbztzsmJ5qszJHfR3IsNQtzXNvATohXIdRs-9BL9F3JdcYRi8tPVzX2gXc3Nc0z0SK52m5BKZf1QarM26I33fph1q7VtfuAlXZBFNGLxuBPrEdgCrE9u9as/w400-h266/SPFxChatBotLogo.png "SPFx Chat Bot - using SharePoint Framework Extension")](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh6uFVNpnDXLZ0K3xJ_oGtT1rbztzsmJ5qszJHfR3IsNQtzXNvATohXIdRs-9BL9F3JdcYRi8tPVzX2gXc3Nc0z0SK52m5BKZf1QarM26I33fph1q7VtfuAlXZBFNGLxuBPrEdgCrE9u9as/s1094/SPFxChatBotLogo.png)

  

[The code c](https://github.com/SumitKanchan4/SPFx-QnA-ChatBot)[an be found here](https://github.com/SumitKanchan4/SPFx-QnA-ChatBot)

### Features !!

*   Easy to configure with little configurations
*   Compatible with the prompts
*   Displays the formatted text as done in the knowledgebase
*   Can filter on single metadata value as well as multi values
*   Option to select the operator for the filter values
*   Its an SPFx extension, so can be deployed at a site collection level or the tenant level

 

[![SPFx Chat Bot - using SharePoint Framework Extension](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjgv4TX7q8wIDdWzLgOhZ5FgMQ3EHguh2WPYD_uH98mpUytjyiurna9sn-nQb4tu166Ci4sGYSZxVVUCjm2H5-BO1B55oeZX_lFTmpuDWbufA0HDNnu-6s6G_acD2TLlpaxRmpOeVnPkRoS/w379-h640/SPFxChatBot.png "SPFx Chat Bot - using SharePoint Framework Extension")](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjgv4TX7q8wIDdWzLgOhZ5FgMQ3EHguh2WPYD_uH98mpUytjyiurna9sn-nQb4tu166Ci4sGYSZxVVUCjm2H5-BO1B55oeZX_lFTmpuDWbufA0HDNnu-6s6G_acD2TLlpaxRmpOeVnPkRoS/s719/SPFxChatBot.png)

  

### Configuration Needed.

*   Login to the QnAMaker.ai
*   Create the knowledgebase (follow steps [here](https://docs.microsoft.com/en-us/azure/cognitive-services/QnAMaker/Quickstarts/create-publish-knowledge-base) )
*   Got to the settings 
*   follow the markers below to retrieve the configuration

[![SPFx Chat Bot - using SharePoint Framework Extension](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh2rPqnu8XMWgHCldJ3mHkdVAWeT_UdYcoyOfw6FXyjY7EQVeB9BBSauebIWMgL7tBOV5cgdRjb8ANyc_KgHlhb6i1aZDuN0rU8vTpfAHGZ2flDFmoWuD7o1dV_6_XpKGxv7d1mpxZFa5r9/w640-h257/SPFxChatBot_configuration.png "SPFx Chat Bot - using SharePoint Framework Extension")](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh2rPqnu8XMWgHCldJ3mHkdVAWeT_UdYcoyOfw6FXyjY7EQVeB9BBSauebIWMgL7tBOV5cgdRjb8ANyc_KgHlhb6i1aZDuN0rU8vTpfAHGZ2flDFmoWuD7o1dV_6_XpKGxv7d1mpxZFa5r9/s649/SPFxChatBot_configuration.png)

  

To get the source code click [here](https://github.com/SumitKanchan4/SPFx-QnA-ChatBot)

  

### Working Demo

[![SharePoint Framework chatbot using SPFx Extension](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhvHM_gIL5WrL-RPavxQbzLJ9hlVlBWBy3RglKoZMOk4crWCC5xbkgaOeB1yH1ExN6rkcPYbyBJMLD7y7YIAem-YBTszNVvIYrb2u7GktF0hfnjdMHwoatn5muhZ0s_QtVjDj2_OGlMwgLU/w640-h314/SPFx-QnA-Bot.gif "SharePoint Framework chatbot using SPFx Extension")](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhvHM_gIL5WrL-RPavxQbzLJ9hlVlBWBy3RglKoZMOk4crWCC5xbkgaOeB1yH1ExN6rkcPYbyBJMLD7y7YIAem-YBTszNVvIYrb2u7GktF0hfnjdMHwoatn5muhZ0s_QtVjDj2_OGlMwgLU/s640/SPFx-QnA-Bot.gif)

  

  

### Steps for deployment

There are 2 ways how you can deploy

#### 

*   Deploying package directly

To deploy the package directly follow the below steps

*   Go to the release page on Github by clicking [here](https://github.com/SumitKanchan4/SPFx-QnA-ChatBot/releases/)
*   Download the .sppkg file from the latest release
*   Deploy the file in App Catalogue
*   When deployed successfully navigate to  Site Contents --> Tenant Wise Extensions
*   Look for the entry "ChatBot" 
*   Edit the item and fill in the Component Properties

  

*   Deploying via building the codebase

To deploy the package via build

*   Make a clone of the [repository](https://github.com/SumitKanchan4/SPFx-QnA-ChatBot)
*   Navigate to the folder sharepoint > assets
*   Update the properties in both ClientSiteInstance.xml & elements.xml file
*   Execute the below commands

*   npm install
*   npm bundle --ship
*   npm package-solution --ship

*   Navigate to the folder sharepoint > solution
*   you'll find the spfxqnabot.sppkg file
*   Follow the Steps mentioned in "Deploying package directly"

  

  

### You can also check out my video on youtube

  

  

  

Happy Coding...!!

#MicrosoftSharePoint #SharePointWidgets