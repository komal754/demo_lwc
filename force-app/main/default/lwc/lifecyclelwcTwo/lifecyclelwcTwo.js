import { LightningElement, api } from 'lwc'
export default class LifecycleLwcTwo extends LightningElement{
 
    constructor()
    {
        super();//Calling Constructor of LightningElement
        console.log('Constructor called from child');
    }
   
    connectedCallback()
    {
        console.log('ConnectedCallback called from child');
    }
 
    renderedCallback()
    {
        console.log('renderedCallback called => from child');
    }
 
    disconnectedCallback()
    {
        console.log('Disconnected Callback =>from child');
    }
 
    errorCallback(error, stack){
        console.log('Error callBack called => from child');
       
    }
}