import { LightningElement,api,track } from 'lwc';
import { createMessageContext, releaseMessageContext, subscribe, unsubscribe } 
from 'lightning/messageService';
import MESSAGE_CHANNEL  from "@salesforce/messageChannel/lmsMessage__c";
export default class PsSixComponentTwo extends LightningElement {

    context = createMessageContext();
    subscription = null;
    @track receivedOrderDetails = {};
  
     
    connectedCallback(){
          if (this.subscription) {
           return;
       }
       this.subscription = subscribe(this.context, MESSAGE_CHANNEL, (message) => {
           this.handleMessage(message);
       });

       console.log('hello from subscriber side from connect callback')
    }
    unsubscribeMC() {
        unsubscribe(this.subscription);
        this.subscription = null;
        console.log('hello from subscriber side from unsubscribeMC')
    }
    
    handleMessage(message) {
        this.receivedOrderDetails ={...message.singleOrder};
        //need to remove this so to listen every time new order placed
       // this.unsubscribeMC();
        console.log('hello from subscriber side from handleMessage',this.receivedOrderDetails );
    }
    
    disconnectedCallback() {
        console.log('hello from subscriber side from disconnectedCallback');
        this.unsubscribeMC(); // Add this line to stop the listener
        releaseMessageContext(this.context);
    }
}
