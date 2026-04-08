# Salesforce DX Project: Next Steps

Now that you’ve created a Salesforce DX project, what’s next? Here are some documentation resources to get you started.

## How Do You Plan to Deploy Your Changes?

Do you want to deploy a set of changes, or create a self-contained application? Choose a [development model](https://developer.salesforce.com/tools/vscode/en/user-guide/development-models).

## Configure Your Salesforce DX Project

The `sfdx-project.json` file contains useful configuration information for your project. See [Salesforce DX Project Configuration](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_ws_config.htm) in the _Salesforce DX Developer Guide_ for details about this file.

## Read All About It

- [Salesforce Extensions Documentation](https://developer.salesforce.com/tools/vscode/)
- [Salesforce CLI Setup Guide](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_intro.htm)
- [Salesforce DX Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_intro.htm)
- [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference.htm)


## important componnents


## wire function usage -->

in the  --> force-app\main\default\lwc\psThreeComponentOne\psThreeComponentTwo.js -->

## input field and button search functionalities-->
 -->force-app\main\default\lwc\firstlwc\firstlwc.js
-->force-app\main\default\lwc\psFive\psFive.js
-->force-app\main\default\lwc\getAccountRecords\getAccountRecords.js

## parent child with lifecycle hooks-->
 --> force-app\main\default\lwc\psThreeComponentOne\psThreeComponentTwo.js -->

## sorting and filteration on multiple criteria  ALSO USED THE MODAL AS CHILD COMPONENT-->
force-app\main\default\lwc\psTwo\psTwo.js


## child to parent-->
force-app\main\default\lwc\childLwc\childLwc.js

## Publisher and Subscriber-->
force-app\main\default\lwc\parentLwc\parentLwc.js
force-app\main\default\lwc\childLwc\childLwc.js

## creating record,setting default values through button click-->
force-app\main\default\lwc\createRecord\createRecord.js


## fetching record through wire and imperative calls-->
force-app\main\default\lwc\getAccountRecords\getAccountRecords.js

## lds (creating table with actions deleted and show details) and using uiRecordApi DYNAMIC PICKLIST VALUE
force-app\main\default\lwc\ldsExample\ldsExample.js
force-app\main\default\lwc\psFive\psFive.js

## basic of lifecycleHook with lwc directive if:true showing other component 
force-app\main\default\lwc\lifecyclelwc\lifecyclelwc.js
force-app\main\default\lwc\lifecyclelwcTwo

## Ps five:->
-->force-app\main\default\lwc\psFive\psFive.js

----features:
-searching via input field andd search button
-using the combox(dropdown) consist of the value of picklist through wire adapter

## PS_SIX

--Lms service

## GETTING THE DATA THROUGHT OBJECT OF RELATED RECORDS LIKE ACCOUNT.NAME FROM CONTACT USING WIRE FUNCTION
force-app\main\default\lwc\psSeven\psSeven.js

## using action button from datatable using uirecordapi to delete records,view through record form and edit
## LightningConfirm for deleting confirmation modal and deletion toast
## button to navigate to create new contact
## creating the field in datable as link/button on clicking account name field show account details;
## edit record form as mmodal using slds library/MODAL POPUP
## navigate to view recently accessed contacts
## refresh apex
## accesing related field name

force-app\main\default\lwc\psSeven\psSeven.js


## record form view
psone



## to automatically rexord id record view form fetch these if component used in record page
<!-- 
import { LightningElement, api } from 'lwc';

export default class MyComponent extends LightningElement {
    @api recordId; // Automatically populated on record pages
    @api objectApiName; // Automatically populated on record pages
} -->

## to dynamically take object  in salesforce db

<!-- import CONTACT_OBJECT from '@salesforce/schema/Contact';
import NAME_FIELD from '@salesforce/schema/Contact.Name';
import EMAIL_FIELD from '@salesforce/schema/Contact.Email';
// ... import other fields
export default class PsSeven extends LightningElement {
    contactObj = CONTACT_OBJECT; // Reference this in HTML
    
    // You can even use the imported fields in your column definitions
    columns = [
        { label: 'Name', fieldName: NAME_FIELD.fieldApiName },
        { label: 'Email', fieldName: EMAIL_FIELD.fieldApiName, type: 'email' },
        // ...
    ];
} -->



<!-- Use lightning-record-view-form for read-only (View mode)
👉 Use lightning-record-form / record-edit-form` for Edit/Create -->

<!-- Quick form (view/edit)	lightning-record-form--not need field
Custom view UI	getRecord OR record-view-form  ---needed field
Custom edit UI	record-edit-form      --needed field
Full control over data	uiRecordApi -->

## force-app\main\default\lwc\jrl

<!-- use this to avoid proxy    console.log(structuredClone(result))  -->
-->search field fiteration 
-->dynamic picklist
-->error message 
-->create record


## drpdown accordion
D:\cyntexa\Practice-Test\ExtraTopics\Komal_Rani_DAP_Practice_Test_2\force-app\main\default\lwc\oppStages

## custome table with styling
## custom table sorting
## checkbox on custom table
## refresh apex
## inline editing double click in custom table
## upload file : existing and from computer custome upload and also the lightning upoad from computer
## mass selcet records
D:\cyntexa\Practice-Test\Komal_Rani_DAP_Practice_Test 3\Komal_Rani_DAP_Practice_Test3\force-app\main\default\lwc\jrl\jrl.css


//--> fro inline editing 
onblur (Focus Lost Event)

What it does:
Triggers when an element loses focus (user clicks outside or tabs away).


<lightning-file-upload> (what you posted)


❌ Cannot select “existing files”
❌ Limited customization inside the button UI


Fusing 