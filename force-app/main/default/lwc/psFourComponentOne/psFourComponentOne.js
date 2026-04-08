import { LightningElement,track } from 'lwc';
import getCases from '@salesforce/apex/psFour.getCases';
import summary from '@salesforce/apex/psFour.getCasesCount';

export default class PsFourComponentOne extends LightningElement {
 data;
 summaryData;
// Subject, Status, Priority, and Created Date,id
 columns = [
    { label: 'Id', fieldName:'Id', type: 'text' },
    { label: 'Subject', fieldName: 'Subject', type: 'text' },
    { label: 'Status', fieldName: 'Status', type: 'text' },
    { label: 'Priority', fieldName: 'Priority', type: 'text' },
    { label: 'Created Date', fieldName: 'CreatedDate', type: 'date' },
];

newCount;
workingCount;
escalatedCount;
    connectedCallback(){

        console.log('printing the cases present');
        getCases().then(result=>{
            console.log(result);
            this.data=result;
        }).catch(error=>{
            console.log(error);
        });
        
        summary().then(result=>{
            this.summaryData=result;
            this.newCount=this.summaryData[0].ct;
            this.escalatedCount=this.summaryData[1].ct;
            this.workingCount=this.summaryData[2].ct;
            console.log(this.summaryData);
        }).catch(error=>{
            console.log(error);
        });
   
        
    }
    
   @track record={};
    recordId;
    handleRowSelection(event){

        const selectedRows=event.detail.selectedRows;
        try{
        // const row=event.detail.row;

        if(selectedRows.length>0){
        this.record=selectedRows[0];
         this.recordId=this.record.Id;
        console.log('selected case: ',this.record); //       <!--to know which row is clicked key field is used-->

        }
    }
        catch(error){
            console.log(error);
        }
    }
    }
