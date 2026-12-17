---
title: "Retrieve Secret from Key-Vault using PowerShell in Azure Runbook"
pubDate: "2021-01-28"
description: "Retrieve Secret from Key-Vault using PowerShell in Azure Runbook"
permalink: "/2021/01/retrieve-secret-from-key-vault-using.html"
categories: ["Azure & Identity", "PowerShell & PnP"]
---
[![Retrieve Secret from Key-Vault using PowerShell in Azure Runbook @SharePointWidgets.com](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg8Hf_xnqQiHQDThgQ2fD3oHIlMT608gKvKMLu8xdloVfDuYpialUWbLtQbGEyyCPWkTbhiNnd4m6b8s1oLHA0wAeVgbPt5ihI7DfQcSePaykVa9Vwf8UVFQS3y7IORY4FnDM0f1IbeZILI/w400-h265/RetrieveSecret.png "Retrieve Secret from Key-Vault using PowerShell in Azure Runbook @SharePointWidgets.com")](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg8Hf_xnqQiHQDThgQ2fD3oHIlMT608gKvKMLu8xdloVfDuYpialUWbLtQbGEyyCPWkTbhiNnd4m6b8s1oLHA0wAeVgbPt5ihI7DfQcSePaykVa9Vwf8UVFQS3y7IORY4FnDM0f1IbeZILI/s633/RetrieveSecret.png)

  

Today I will showcase to you how to retrieve the Secret from the Key-Vault using PowerShell in Azure Runbook.

This is one of the most common scenarios whenever you are writing the script and need credentials for authentication. 

### Step 1:

Check if the following Modules are available in the Azure Runbook

*   AZ.KeyVault
*   AZ.Accounts

To check to Navigate to your Automation account, then in the left navigation click on _**Modules**_ and search for the modules

  

### Step 2:

If the modules mentioned in Step 1 are not found, then navigate to the "**_Modules gallery_**", search for the modules, and then install. Once installed, re-check for the installed modules as mentioned in step 1. 

  

### Step 3:

Copy the below script and paste it into your runbook

  

    try {

        $connectionName \= "AzureRunAsConnection"

  

        # Get the connection "AzureRunAsConnection "

        $servicePrincipalConnection \= Get-AutomationConnection \-Name $connectionName

  

        "Logging in to Azure..."

        Connect-AzAccount \`

            \-ServicePrincipal \`

            \-TenantId $servicePrincipalConnection.TenantId \`

            \-ApplicationId $servicePrincipalConnection.ApplicationId \`

            \-CertificateThumbprint $servicePrincipalConnection.CertificateThumbprint | out-null

    }

    catch {

        if (!$servicePrincipalConnection) {

            $ErrorMessage \= "Connection $connectionName not found."

            throw $ErrorMessage

        }

        else {

            Write-Error \-Message $\_.Exception

            throw $\_.Exception

        }

    }

  

    # Variables for retrieving the correct secret from the correct vault

    $VaultName \= "KeyVaultName"

    $SecretName \= "SecretName"

    # Retrieve value from Key Vault

    $secret \= Get-AzKeyVaultSecret \-VaultName $VaultName \-Name $SecretName

    try {

        $SECRET\_TEXT \= \[System.Runtime.InteropServices.Marshal\]::PtrToStringBSTR(\[System.Runtime.InteropServices.Marshal\]::SecureStringToBSTR($secret.SecretValue))

    }

    finally {

        \[System.Runtime.InteropServices.Marshal\]::ZeroFreeBSTR(\[System.Runtime.InteropServices.Marshal\]::SecureStringToBSTR($secret.SecretValue))

    }

    Write-Output "Values retrieved from the key vault: $SECRET\_TEXT"

  

 Replace the following variables within the script with the actual values

*   $VaultName: Name of the key-vault
*   $SecretName: Name of the secret key created in the key-vault

  

Happy Coding... !!!