import { LightningElement,track } from 'lwc';
import myModal from './modal';
import { NavigationMixin } from 'lightning/navigation';

export default class  PsOne extends NavigationMixin(LightningElement)  {
        @track result;

     handleClick(event) {
     const objectName = event.target.name;
    
     console.log("button clicked for object :",objectName);
     
     myModal.open({
        objectApiName: objectName,
        size: 'medium',
        header: 'Are you sure?',
        options: [
            { id: 1, label: 'Cancel' },
            { id: 2, label: 'Proceed' },  
        ],

     }).then((modalResult) => {
        
        // This runs only AFTER the modal is closed
        console.log('Modal closed with result:', modalResult);
        
        if (modalResult) {
            this.result = modalResult;
        }
     }).catch((error) => {
        // Handles any unexpected errors
        console.error('Error opening modal:', error);
     });

 // NOTE: Any code here runs IMMEDIATELY after the modal opens 
    // (it does NOT wait for the modal to close).
   console.log('Modal is now opening...'); //just after clicking
    }
}