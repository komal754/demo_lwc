import { LightningElement,api } from 'lwc';
import { createRecord,deleteRecord } from 'lightning/uiRecordApi';
import getR from '@salesforce/apex/getRecords.getRec';
export default class LdsExample extends LightningElement {




// -----------------------creating table logic
actions = [
{ label: 'Show details', name: 'show_details' },
{ label: 'Delete', name: 'delete' },
];
flag=false;
columns=[
{label:"Name" ,type:"text" ,fieldName:"Name"  },
{label:"Number" ,type:"number" ,fieldName:"NumberOfEmployees"  },
    {
    type: 'action',
    typeAttributes: { rowActions: this.actions },
}
]

data=[
]


renderedCallback(){
if(this.flag==false){
    
    getR().then(result=>{
console.log('trying to get records');
console.log(result);
this.data=result;
this.flag=true;
}).catch(error=>{
console.log(error)
});
}
}
handleRowAction(event) {
    const actionName = event.detail.action.name;
    
    const row = event.detail.row;
    console.log(JSON.parse(JSON.stringify(row)));
    switch (actionName) {
    
        case 'delete':
            //this.deleteRow(row.Id);
            deleteRecord(''+row.Id)
            break;
        case 'show_details':
            this.showRowDetails(row.Id);
        default:
    }
}

selectedRecords;
selected(event){
    console.log("selectedrows",JSON.parse(JSON.stringify(event.detail.selectedRows)));
    this.selectedRecords=event.detail.selectedRows;
}
deleteSelected(){
console.log(JSON.parse(JSON.stringify(this.selectedRecords)));
this.selectedRecords.forEach(element => {
    console.log(JSON.parse(JSON.stringify(element))); 
    deleteRecord(''+element.Id).then(()=>{
        getR().then(result=>{
            console.log(result);
            this.data=result;
            this.flag=true;
        })

    })  ;
});
}
    
}
//---------------------------------using ui-record-api------------------------c/childComponent
// objectApiName="Account";
// fields=["Name","NumberOfEmployees","Description"];
// @api recordId;
// recId;
// handleClick(){
//     let name=this.template.querySelector('.name').value;
//     let data={"apiName":"Account",
//         "fields":{
//             "Name":name
//         }
//     }
//     //create account object record
//     createRecord(data).then(r=>{
//         console.log(r);
//         this.recId=r.id;
//         console.log(r.id);  
//         this.template.querySelector('.name').value=''; //for resetting the input field
//     });
// }
// handleClick1(){
//     deleteRecord(''+this.recId).then(console.log("deleted"));
// }
// }