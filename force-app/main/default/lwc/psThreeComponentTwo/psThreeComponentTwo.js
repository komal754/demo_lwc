import { LightningElement,api,track,wire } from 'lwc';
import getR from '@salesforce/apex/psThreegetRecord.getRelatedContact';

export default class PsThreeComponentTwo extends LightningElement 
{
//@api accountIdList;
@api recordId;


dataa=[];
 columns=[
{label:"Contact Name" ,type:"text" ,fieldName:"Name"  },
{label:"Phone Number" ,type:"phone" ,fieldName:"Phone"  },
{label:"Email" ,type:"email" ,fieldName:"Email"  },
// {label:"Account Name" ,type:"text" ,fieldName:"AccountName"  }
];
//  @wire(getR, { recordId: "$recordId" }) 
// wiredContacts({ error, data }) {
//     if (data) {
//         // Use the spread operator [...] to create a BRAND NEW array for the table
//        this.dataa=data;
       
//     } else if (error) {
//         console.error(error);
//         // this.data = [];
//     }
// }
connectedCallback() {
    console.log('recordId in child:', this.recordId);
}
@wire(getR, { recordId: '$recordId' })
wiredContacts({ error, data }) {
    if (data) {
        console.log('Contacts received:', JSON.stringify(data));

        // Always assign NEW reference (important in LWC)
        this.dataa = [...data];

    } else if (error) {
        console.error('Error fetching contacts:', error);

        // Clear data on error
        this.dataa = [];
    }
}
// 
 }