import { LightningElement,api } from 'lwc';

export default class SecondLWC extends LightningElement {
@api receivedData;

@api getValues()
{
    console.log('method of child called from parent');
}

}