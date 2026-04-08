import { LightningElement, track } from 'lwc';
import {
    createMessageContext, releaseMessageContext,
    subscribe, unsubscribe
} from 'lightning/messageService';

import MESSAGE_CHANNEL from "@salesforce/messageChannel/lmsMessage__c";
export default class PsSixThree extends LightningElement {
    context = createMessageContext();
    subscription = null;
    @track receivedAllOrders = [];

    connectedCallback() {
        if (this.subscription) {
            return;
        }
        this.subscription = subscribe(this.context, MESSAGE_CHANNEL, (message) => {
            this.handleMessage(message);
        });
        console.log('component three  from connectedCallback ');
    }

    unsubscribeMC() {
        unsubscribe(this.subscription);
        this.subscription = null;
    }

    columns = [
        { label: 'Order ID', fieldName: 'OrderId' },
        { label: 'Customer Name', fieldName: 'CustomerName' },
        { label: 'Item', fieldName: 'Item' },
        { label: 'Quantity', fieldName: 'Quantity' },
        { label: 'Status', fieldName: 'Status' }
    ];
    handleMessage(message) {
        this.receivedAllOrders = message.allOrders;
        console.log('hello from subscriber side of component three from handleMessage',JSON.parse(JSON.stringify(this.receivedAllOrders)));
 
    }

    disconnectedCallback() {
        releaseMessageContext(this.context);
        unsubscribeMC();
    }
}