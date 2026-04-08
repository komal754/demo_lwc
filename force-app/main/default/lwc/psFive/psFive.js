import { LightningElement, track, wire } from 'lwc';
import getRec from '@salesforce/apex/psFive.getOpp';
import getSearchedRec from '@salesforce/apex/psFive.searchedOpp'
import { getPicklistValues } from 'lightning/uiObjectInfoApi';
import { getObjectInfo } from 'lightning/uiObjectInfoApi';
import OPPORTUNITY_OBJECT from '@salesforce/schema/Opportunity';
import STAGENAME_FIELD from "@salesforce/schema/Opportunity.StageName";
import updateOpportunities from '@salesforce/apex/psFive.updateOpportunities';
import { notifyRecordUpdateAvailable } from 'lightning/uiRecordApi'
import { refreshApex } from '@salesforce/apex';
const columns = [
    { label: 'Name', fieldName: 'Name' },
    { label: 'Close Date', fieldName: 'CloseDate', type: 'date' },
    { label: 'Stage Name', fieldName: 'StageName', type: 'text' },
    { label: 'Status', fieldName: 'status__c', type: 'text' },

];

export default class PsFive extends LightningElement {
    @track data = [];
    columns = columns;
    selectedStatus = '';
    status = [];
    opportunityRecordTypeId
    picklistValues;

    @wire(getObjectInfo, { objectApiName: OPPORTUNITY_OBJECT })
    results({ error, data }) {
        if (data) {
            this.opportunityRecordTypeId = data.defaultRecordTypeId;
            this.error = undefined;
        } else if (error) {
            this.error = error;
            this.opportunityRecordTypeId = undefined;
        }
    }

    @wire(getPicklistValues, { recordTypeId: "$opportunityRecordTypeId", fieldApiName: STAGENAME_FIELD })
    picklistResults({ error, data }) {
        if (data) {
            this.status = data.values.map(row => { return { label: row.label, value: row.value } });
            console.log('option values for the picklist', this.status);
            this.error = undefined;
            console.log(this.status);
        } else if (error) {
            this.error = error;
            this.status = undefined;
        }
    }

    connectedCallback() {   //initially showing all opportunity data
        getRec().then(result => {
            this.data = result;
            console.log('data fetched by connected callback',JSON.parse(JSON.stringify(this.data)));
        }).catch(error => { console.log(error); });
    }

    @track searchedValue = '';

    @track enteredValue

    //when the value in searchfield changes
    handleEvent(event) {
        try {
            this.enteredValue = event.target.value;
            console.log('value entered: ', this.enteredValue);
        }
        catch (error) {
            console.log(error);
        };
    }

    // when th button of seasrch clicked then shows the records matching th ecriteria using the imperative call
    handleClick() {
        console.log("button clicked");
        this.searchedValue = this.template.querySelector('.input').value;
        console.log('searched value is : ', this.searchedValue);

        getSearchedRec({ searchedValue: this.searchedValue }).then(result => {
            this.data = result;
            console.log('Table Refreshed with Data:', JSON.parse(JSON.stringify(this.data)));

        })
            .catch(error => {
                console.log(error);
            });
    }

    @track selectedRec;
    handleRowSelection(event) {
        this.selectedRec = event.detail.selectedRows;
        console.log('Selected Records: ', JSON.parse(JSON.stringify(this.selectedRec)));

    }
    handleChange(event) {
        this.selectedStatus = event.detail.value;
        if (!this.selectedRec || this.selectedRec.length === 0) {
            console.error('No records selected');
            return;
        }

        console.log('Selected Status: ', this.selectedStatus);

    }

    changeStatusButton() {

        console.log('Button Clicked');
        const selectedRecordsIds = this.selectedRec.map(row => row.Id
        );


        console.log('selectedRecordsIds', selectedRecordsIds);
        updateOpportunities({ updateoppList: selectedRecordsIds, selectedStatus: this.selectedStatus }).then(() => {

            console.log('Updated Records!!');

            //  this refreshes the data by calling the function again

            this.handleClick();

        }).catch(error => {
            console.log('updation failed', error);
        });
    }

}