    import { LightningElement,api,track } from 'lwc';
    import { createMessageContext, subscribe,unsubscribe } from 'lightning/messageService';
    import sampleLms from "@salesforce/messageChannel/lmsMessage__c";
    export default class ChildLwc extends LightningElement {

    ///child------>parent(event) using custom event (dispatch event)

        //@api sendValue
        // sendValue={'Name':''};
        // handleClick(){
    //let name =this.template.querySelector('.name').value;

    //different way of setting event
        // const selectEvent = new CustomEvent('sendv', { detail: this.sendValue});
        // const selectEvent = new CustomEvent('mycustomevent', { detail:name});
        //using in json
        //  this.sendValue.Name=this.template.querySelector('.name').value;
        // const selectEvent=new CustomEvent('mycustomevent', { detail:this.sendValue});
        //  this.dispatchEvent(selectEvent);
    // } 


    //---------------using lms ------------
    //acting as a subscriber 

    context = createMessageContext();
        sub = null;
       @track msg=''; //as value msg chnages we need to use track and make it reactive as getting th e value from inout field that continuously chnages

        connectedCallback(){
            this.sub=subscribe(this.context,sampleLms,(message)=>{
                console.log('from Child=>',message);
                this.msg=message;
                unsubscribe(this.sub);
                sub=null;
            })
        }
    }