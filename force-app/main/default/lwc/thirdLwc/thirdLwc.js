import { LightningElement,api,track } from 'lwc';
import { createMessageContext, subscribe } from 'lightning/messageService';
import sampleLms from "@salesforce/messageChannel/lmsMessage__c";
export default class ThirdLwc extends LightningElement {
    
    context = createMessageContext();
        sub = null;
       @track msg=''; //as value msg chnages we need to use track and make it reactive as getting th e value from inout field that continuously chnages

        connectedCallback(){
            this.sub=subscribe(this.context,sampleLms,(message)=>{
                console.log('from Child=>',message);
                this.msg=message;
                
            })
        }
    }
