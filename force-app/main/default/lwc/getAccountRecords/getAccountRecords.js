import {LightningElement,wire} from 'lwc';
import fetchingRecords from '@salesforce/apex/getRecords.records';
export default class GetAccountRecords extends LightningElement {

  //  @wire (fetchingRecords) recordsFromApex; (not used when using imperative function)
    recordsFromApex=[];
    renderedCallback() {  
        console.log('rendered');
    }
    handleClick(){
            //imperative functio n which we seen from @wire (fetchingRecords) recordsFromApex;  laternate of wire
        let se=this.template.querySelector('.account').value; // to get the value from lightning input field
        fetchingRecords({'searchName':se})
            .then(data => {
                console.log('data', data);
                // Assign raw data directly
                this.recordsFromApex = data; 
            })
            .catch(error => {
                console.error('Error:', error);
            });
    }
}