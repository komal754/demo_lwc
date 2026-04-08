import { LightningElement } from 'lwc';
import { createMessageContext, releaseMessageContext, publish } from 'lightning/messageService';
import MESSAGE_CHANNEL from "@salesforce/messageChannel/lmsMessage__c";
export default class PsSix extends LightningElement {
    options = [
        { label: 'Item 1', value: 'Item1' },
        { label: 'Item 2', value: 'Item2' },
        { label: 'Item 3', value: 'Item3' },
    ];
    context = createMessageContext();


    selectedOption;

    handleChange(event) {
        this.selectedOption = event.detail.value;
    }
    orderId;
    counter = 0;
    selectedCustomerName;
    selectedItem;
    selectedQuantity;
    orderInfo = [];
    //making order detail object           

    currentOrderDetail = {};

    handleClick() {
        console.log('Button Clicked');

        this.selectedCustomerName = this.template.querySelector('.customerName').value;
        this.selectedItem = this.template.querySelector('.item').value;
        this.selectedQuantity = this.template.querySelector('.quantity').value;

        // if any field is empty then show alert message       
        if (this.selectedCustomerName != '' && this.selectedItem != undefined && this.selectedQuantity != '') {

            const orderDetail = { 'OrderId': '', 'CustomerName': '', 'Item': '', 'Quantity': '', 'Status': '' };

            //assigning order id
            this.orderId = 'abc' + this.counter;
            this.counter++;
            console.log('order id for this order', this.orderId);


            orderDetail.OrderId = this.orderId;
            orderDetail.CustomerName = this.selectedCustomerName;
            orderDetail.Item = this.selectedItem;
            orderDetail.Quantity = this.selectedQuantity;
            orderDetail.Status = 'Order Placed';

            this.currentOrderDetail = orderDetail;
            this.orderInfo.push(orderDetail);

            console.log('Order Info', this.orderInfo);
            console.log('Placed Order Details: ', orderDetail);
            console.log('Current Order detail', this.currentOrderDetail);

            //THROUGH LMS SENDING MESSGAE TO COMPONENT TWO
            const SAMPLEMC = MESSAGE_CHANNEL;
            const message =
            {
                singleOrder: orderDetail,
                allOrders: this.orderInfo
            }

            publish(this.context, SAMPLEMC, message);
        }

        else {
            alert('Please fill all the fields');
        }

    }

    disconnectedCallback() {
        releaseMessageContext(this.context);
    }
}