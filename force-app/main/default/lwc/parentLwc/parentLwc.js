import { LightningElement } from 'lwc';
import { createMessageContext, publish } from 'lightning/messageService';
import sampleLms from "@salesforce/messageChannel/lmsMessage__c";


export default class ParentComponent extends LightningElement {
// receivedData; 
//    receivingData(event){
//     this.receivedData=event.detail;
//     console.log("data received:",JSON.parse(JSON.stringify(this.receivedData)));
//    }



//-------for the lightning messgaging service---working on parent as publisher------
    context = createMessageContext();

          data={'Name':'Komal'};

    publishData(){
      this.data.Name=this.template.querySelector('.name').value
      publish(this.context,sampleLms,this.data);
    }


}