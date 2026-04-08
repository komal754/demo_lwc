import { LightningElement,api } from 'lwc';
import LightningModal from 'lightning/modal';
export default class PsTwoModal extends LightningModal  {
    @api product;
}