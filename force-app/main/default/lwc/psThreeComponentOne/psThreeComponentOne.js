import { LightningElement } from 'lwc';
import getRec from '@salesforce/apex/psThreegetRecord.getAccountRecords';
import getRecfromContact from '@salesforce/apex/psThreegetRecord.getRelatedContact';
export default class PsThreeComponentOne extends LightningElement {
  recordId;
 data=[];
 columns=[
{label:"Account Name" ,type:"text" ,fieldName:"Name"  },
{label:"Phone" ,type:"phone" ,fieldName:"Phone"  },
{label:"Industry" ,type:"text" ,fieldName:"Industry"  }];

    connectedCallback(){
        getRec().then(result=>{
            console.log("connected callback");
            console.log(result);
            this.data=result;
        }).catch(error=>{
            console.log(error)
        });
        
    }
    selectedrecords;
 //   selectedAccountId;
    // selected(event){
    //     console.log('selected rows',JSON.parse(JSON.stringify(event.detail.selectedRows)));     
    //     this.selectedrecords=event.detail.selectedRows;
    // //    this.AccountIdList= this.selectedrecords.forEach(record => {    //not passing value in account list
    // //         console.log(record.Id);          
    // //     });
    // this.AccountIdList = this.selectedrecords.map(record => {
    //     return record.Id; 
    // });
    //     console.log('Array being sent:', this.AccountIdList); 


    //     // this.selectedAccountId=event.detail.row.Id;}
    //     // catch(error){console.log(error.message)};
    // }
//     selected(event) {
//                 accountIdList;

//     this.selectedrecords = event.detail.selectedRows;
    
//     // The [...] ensures LWC sees this as a COMPLETELY NEW value
//     this.accountIdList = [...this.selectedrecords.map(record => record.Id)];
    
//     console.log('Array sent to Child:', JSON.stringify(this.accountIdList)); 

//     this.recordId=this.accountIdList;
//     console.log(recordId);
// //     getRecfromContact({recordId:accountIdList}).then(result=>{
// //     console.log('contact from apex',result);});
// // }

// }

selected(event) {

    this.selectedrecords = event.detail.selectedRows;

    this.recordId = [...this.selectedrecords.map(record => record.Id)];

    console.log('Array sent to Child:', JSON.stringify(this.recordId));
}
}