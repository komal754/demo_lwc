    import { LightningElement } from 'lwc';
    import creatingRecord from '@salesforce/apex/getRecords.createRecords';
    import { ShowToastEvent } from "lightning/platformShowToastEvent";
    import { NavigationMixin } from "lightning/navigation";
import { encodeDefaultFieldValues } from 'lightning/pageReferenceUtils';



    export default class CreateRecord extends NavigationMixin(LightningElement) {

    //for navigation
    recId=''
    create(){
        const defaultValues = encodeDefaultFieldValues({
            Name: 'John'
        });
    this[NavigationMixin.Navigate]({
        type: "standard__objectPage",
        attributes: {
            objectApiName:'Account',
            actionName: "new",
        },
        state:{
defaultFieldValues: defaultValues        }
        });
    }
    handle(){
    this[NavigationMixin.Navigate]({
        type: "standard__recordPage",
        attributes: {
            recordId: this.recId,
            actionName: "view",
        },
        });
    }


    handleClick(){
    let name=this.template.querySelector('.Name').value;
    let noe=this.template.querySelector('.NumberOfEmployee').value;
    console.log('fn',this.fn);

    creatingRecord({'name':name,'noe':noe}).then(result=>{
    console.log(result);
    this.recId=result;
    this.dispatchEvent(new ShowToastEvent({
    title: "Record Created Successully ",
    message: "Account Created {0}",
    variant: "success",
    mode: "sticky",
    messageData: [ {
            url: '/'+result,
            label: 'Name'
            }
        ]
    }));
    }).catch(error=>console.log(error));  


    }
    }