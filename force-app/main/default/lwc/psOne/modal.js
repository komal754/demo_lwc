import { api, track } from 'lwc';
import LightningModal from 'lightning/modal';

export default class ModalDemo extends LightningModal {
    @api header = '';
    @api options = [];
    @api objectApiName = ''; 
    
    @track isConfirmationStep = true; // Start with buttons

    handleOptionClick(e) {
        const id = e.target.dataset.id; //data-id={option.id} getting from modal.html

  //not used === because  it would fail because '1' is not the same as 1.best practice!

        if (id == 1) {
          console.log("close modal button clicked from modal component");
          this.close(this.objectApiName); // Cancel clicked so just for Close modal
        } else {
            this.isConfirmationStep = false; // Proceed clicked now have to Show form
                      console.log("proceed modal button clicked from modal component now opening new record form for: ",this.objectApiName);

            this.header = `Create Record for ${this.objectApiName}`; // setting header for create record form
        }
    }

    handleSuccess(event) {
        // Record is saved Close and return ID to parent
        console.log("save button clicked from create record form component and record created with details",event.detail);
        this.close(event.detail.id);
    }

    handleCancel() {
              console.log("cancel button clicked from create record form component and record created with details");

        this.close(null); // Cancel on form then Close form
    }
}
