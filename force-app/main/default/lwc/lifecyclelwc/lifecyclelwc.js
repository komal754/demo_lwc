import { LightningElement, api } from 'lwc'
export default class LifecycleLwc extends LightningElement{

    arr=['mango','orange','banana','apple'];
    arrInfo=[
        {name:'mango',price:100},
        {name:'orange',price:200},
        {name:'banana',price:300},
        {name:'apple',price:400}
    ];
flag=true;
handleClick(){
    this.flag=false;
}

constructor()
{
    super();//Calling Constructor of LightningElement
    console.log('Constructor called from parent');
}

connectedCallback()
{
    console.log('ConnectedCallback called from parent');
}

renderedCallback()
{
    console.log('renderedCallback called => from parent');
}

disconnectedCallback()
{
    console.log('Disconnected Callback =>from parent');
}

errorCallback(error, stack){
    console.log('Error callBack called => from parent');
    
}
}