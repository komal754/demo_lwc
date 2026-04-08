import { LightningElement,api,track } from 'lwc';

export default class Fristlwc extends LightningElement {
// a=10 //property
// b=20 
@api recordId;

fullname='';

@track objectJ={'FirstName':'','SecondName':''};  
//whenenver change in array th epage will re render and  shows renderedCallback()
// {
// console.log("record id :"+this.recordId);
// console.log('i am from firstlwc component');

handleClick(){
console.log('Button Clicked');
console.log(JSON.parse(JSON.stringify(this.objectJ)));
let fn=this.template.querySelector('.firstName').value;
let ln=this.template.querySelector('.lastName').value;

this.objectJ.FirstName=fn;
this.objectJ.SecondName=ln;
console.log(JSON.stringify(this.objectJ));

    
    
}
handle(){
// console.log(this.b); //for using console method need to be created
this.template.querySelector('c-second-l-w-c').getValues();
console.log('in Update');
let prop='firstName'
// let fn=this.template.querySelector(`[data-harshit="${prop}"]`).value;
let fn=this.template.querySelector('[data-id="firstName"]').value;

console.log("fn=>",fn);
let ln=this.template.querySelector('.lastName').value;
console.log("ln=>",ln);

this.fullname=fn+ln;
console.log(fn+' '+ln);
console.log(this.fullname);



}

renderedCallback()
{
console.log("record id :"+this.recordId);
console.log('i am from firstlwc component');
}
}