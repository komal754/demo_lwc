import { LightningElement, wire, track } from 'lwc';
import getRecords from '@salesforce/apex/psSeven.getContacts';
import { getRecord, getFieldValue, getRelatedListRecords } from 'lightning/uiRecordApi';
import { deleteRecord } from 'lightning/uiRecordApi';
import { refreshApex } from '@salesforce/apex';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import LightningConfirm from 'lightning/confirm';
import NAME_FIELD from '@salesforce/schema/Contact.Name';
import EMAIL_FIELD from '@salesforce/schema/Contact.Email';
import PHONE_FIELD from '@salesforce/schema/Contact.Phone';
import LEADSOURCE_FIELD from '@salesforce/schema/Contact.LeadSource';
import TITLE_FIELD from '@salesforce/schema/Contact.Title';
import DEPARTMENT_FIELD from '@salesforce/schema/Contact.Department';
import CITY_FIELD from '@salesforce/schema/Contact.MailingCity';
import ACCOUNT_NAME_FIELD from '@salesforce/schema/Contact.Account.Name';
import ACCOUNT_NAME from '@salesforce/schema/Account.Name';

import ACCOUNT_NUMBER from '@salesforce/schema/Account.AccountNumber';
import ACCOUNT_PHONE from '@salesforce/schema/Account.Phone';
import ACCOUNT_INDUSTRY from '@salesforce/schema/Account.Industry';
import { NavigationMixin } from "lightning/navigation";

//for the view action modal
const FIELDS = [
    NAME_FIELD,
    EMAIL_FIELD,
    PHONE_FIELD,
    LEADSOURCE_FIELD,
    ACCOUNT_NAME_FIELD,
    TITLE_FIELD,
    DEPARTMENT_FIELD,
    CITY_FIELD
];

//for the view account modal
const ACCOUNTFIELDS = [
    ACCOUNT_NAME,
    ACCOUNT_NUMBER,
    ACCOUNT_PHONE,
    ACCOUNT_INDUSTRY,
];
export default class PsSeven extends NavigationMixin(LightningElement) {
    @track contacts = [];
    @track record = {};
    columnCount = 2;
    refreshResult;
    @track recordId;
    @track isEditOption = false;
    @track isViewOption = false;

    // for datable
    actions = [
        { label: 'View', name: 'view' },
        { label: 'Edit', name: 'edit' },
        { label: 'Delete', name: 'delete' },
    ];
    columns = [
        { label: 'Name', fieldName: 'Name' },
        { label: 'Email', fieldName: 'Email', type: 'email' },
        {
            label: 'Account Name', fieldName: 'AccountName', type: 'button',
            typeAttributes: {

                label: { fieldName: "AccountName" },
                name: "openAccountDetails",
                variant: "base"
            }
        },
        { label: 'Lead Source', fieldName: 'LeadSource', type: 'text' },
        {
            type: 'action',
            typeAttributes: { rowActions: this.actions },
        },
    ];

    @wire(getRecords)
    wiredContacts(result) {
        this.refreshResult = result;
        const { error, data } = result
        if (data) {
            let contactData = JSON.parse(JSON.stringify(data));

            //data like this
            //             {
            //     "Id": "003...",
            //     "Name": "John Doe",
            //     "Account": {
            //         "Name": "Acme Corp",
            //         "Id": "001..." 
            //     }
            // }

            console.log('contact data', contactData);

            contactData.forEach(record => {
                if (record.Account) {
                    record.AccountName = record.Account.Name;
                    record.AccountId = record.Account.Id;
                    //                 ...record,
                    // AccountName: record.Account ? record.Account.Name : ''
                }

            });
            this.contacts = contactData;
        } else if (error) {
            this.error = error;

        }
    }

    //   ----------  //for for view action
    @wire(getRecord, { recordId: "$recordId", fields: FIELDS })
    viewrecords;


    //option getter for html 
    get accountName() {
        console.log(this.viewrecords);
        if (this.viewrecords.data) {
            let accName = getFieldValue(this.viewrecords.data, ACCOUNT_NAME_FIELD);

            if (accName) {
                return accName;
            } else {
                return 'No Account';
            }
        } else {
            return '';
        }
    }

    get accName() { if (this.viewAccountrecord) { return getFieldValue(this.viewAccountrecord, ACCOUNT_NAME); } }
    get accNumber() { return getFieldValue(this.viewAccountrecord, ACCOUNT_NUMBER); }
    get accPhone() { return getFieldValue(this.viewAccountrecord, ACCOUNT_PHONE); }
    get accIndustry() { return getFieldValue(this.viewAccountrecord, ACCOUNT_INDUSTRY); }
    //   ----------  //for for the account name click action
    @track accountId;

    // @wire(getRecord, { recordId: "$accountId", fields: ACCOUNTFIELDS })
    viewAccountrecord = {};
    //runs every time account accounf updates on clicking
    @wire(getRecord, { recordId: "$accountId", fields: ACCOUNTFIELDS })
    wiredAccountRecord({ error, data }) {
        if (data) {
            // This will print the actual data to your browser console
            console.log('Account Data retrieved:', JSON.parse(JSON.stringify(data)));
            this.viewAccountrecord = data; // Assigning back to keep your HTML working
        } else if (error) {
            console.error('Error loading account:', error);
            this.viewAccountrecord = { error };
        }
    }

    isViewAccount = false;


    handleRowAction(event) {
        const actionName = event.detail.action.name;
        const row = event.detail.row;
        this.recordId = row.Id;

        console.log('action triggering event:->' + actionName);
        try {
            switch (actionName) {
                case 'view':
                    this.showRowDetails(row);
                    console.log('clicked on view action');
                    break;
                case 'edit':
                    // this.editRowDetail(row);
                    console.log('clicked on edit action');
                    this.editRecord(row);
                    break;
                case 'delete':
                    // deleteRecord(''+row.Id)
                    this.deleteRow(row);
                    console.log('clicked on delete action');
                    break;
                case 'openAccountDetails':
                    this.showAccountDetails(row);
                    console.log('clicked on Account Name');
                    break;
                default:
            }
        }
        catch (error) {
            console.log(error);
        }
    }

    async deleteRow(row) {
        console.log('from delete function');
        const recordId = row.Id;

        const result = await LightningConfirm.open({
            message: 'Are you sure you want to delete this record ?',
            variant: 'header',
            label: 'Please Confirm',
            theme: 'error',
        });

        if (result == true) {
            try {
                await deleteRecord(recordId);
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Success',
                        message: 'Contact deleted',
                        variant: 'success'
                    })
                );
                await refreshApex(this.refreshResult);
            } catch (error) {
                console.log(error);
                let message = 'Unknown error';
                if (error.body && error.body.output && error.body.output.errors.length > 0) {
                    message = error.body.output.errors[0].message;
                } else if (error.body && typeof error.body.message === 'string') {
                    message = error.body.message;
                }
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Error deleting record',
                        message: message,
                        variant: 'error'
                    })
                );
            }
        }
    }

    editRecord(row) {
        try {
            console.log('from edit function');
            this.isViewOption = false;

            this.recordId = row.Id;
            this.isEditOption = true;

            console.log('from edit function');
        }
        catch (error) {
            console.log(error);
        }

    }

    handleSuccess() {
        this.dispatchEvent(
            new ShowToastEvent({
                title: 'Success',
                message: 'Contact Updated',
                variant: 'success'
            })
        );
        this.isEditOption = false;
        this.recordId = null;

        return refreshApex(this.refreshResult);

    }

    handleCancel() {
        this.isEditOption = false;
        this.recordId = null;

        return refreshApex(this.refreshResult);
    }
    showRowDetails(row) {
        this.isEditOption = false;
        this.recordId = row.Id;
        this.isViewOption = true;

    }
    showAccountDetails(row) {
        try {
            console.log(JSON.parse(JSON.stringify(row)));
            this.accountId = row.Account.Id;
            console.log(this.accountId);
            this.isViewAccount = true;
        } catch (error) {
            console.log(error);
        }
    }
    handleViewClose() {
        this.isViewOption = false;
        this.isViewAccount = false;
        this.recordId = null;
    }

handleCreateContactClick(){
     
    this[NavigationMixin.Navigate]({
      type: "standard__objectPage",
      attributes: {
        objectApiName: "Contact",
        actionName: "new",
      },
    });
  }

  navigateToRecentContact() {
    // Navigate to the Contact object's Recent list view.
    this[NavigationMixin.Navigate]({
      type: "standard__objectPage",
      attributes: {
        objectApiName: "Contact",
        actionName: "list",
      },
      state: {
        // 'filterName' is a property on the page 'state'
        // and identifies the target list view.
        // It may also be an 18 character list view id.
        filterName: "Recent", // or by 18 char '00BT0000002TONQMA4'
      },
    });
  }

}