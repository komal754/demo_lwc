import { LightningElement,track } from 'lwc';
import myModal from 'c/psTwoModal';
import LightningAlert from 'lightning/alert';
export default class PsTwo extends LightningElement {
  // Current selections (what the user is picking right now)
selectedCategory = 'All';
selectedPriceSort = 'All';
selectedRatingSort = 'All';

// Applied filters (what the screen is actually showing)
appliedCategory = 'All';
appliedPriceSort = 'All';
appliedRatingSort = 'All';
  
  @track categoryOptions = [];
    categories= [ 
{ 
"id": 1, 
"name": "Electronics", 
"products": [ 
{ 
"id": 101, 
"name": "Smartphone", 
"description": "Latest model smartphone with a 6.5-inch display.", 
"price": 699, 
"stockStatus": "In Stock", 
 
          "image": "https://images.unsplash.com/photo-1580910051074-3eb694886505?q=80&w=1965&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
          "rating": 5, 
          "reviews": [ 
            { 
              "user": "Rahul Sharma", 
              "rating": 5, 
              "comment": "Amazing phone, great value for money!" 
            } 
          ] 
        }, 
        { 
          "id": 102, 
          "name": "Laptop", 
          "description": "A high-performance laptop with Intel i7 processor.", 
          "price": 999, 
          "stockStatus": "Out of Stock", 
          "image": "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bGFwdG9wfGVufDB8fDB8fHww", 
          "rating": 3, 
          "reviews": [ 
            { 
              "user": "Priya Verma", 
              "rating": 3, 
              "comment": "Decent laptop but a bit overpriced." 
            } 
          ] 
        } 
      ] 
    }, 
    { 
      "id": 2, 
      "name": "Clothing", 
      "products": [ 
        { 
          "id": 201, 
          "name": "T-shirt", 
          "description": "Comfortable cotton t-shirt available in various colors.", 
          "price": 25, 
          "stockStatus": "In Stock", 
          "image": "https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
          "rating": 3, 
 
          "reviews": [ 
            { 
              "user": "Ankit Mehra", 
              "rating": 3, 
              "comment": "Good fit, but color faded after one wash." 
            } 
          ] 
        } 
      ] 
    }, 
    { 
      "id": 3, 
      "name": "Home Appliances", 
      "products": [ 
        { 
          "id": 301, 
          "name": "Air Conditioner", 
          "description": "Energy-efficient AC with smart controls.", 
          "price": 499, 
          "stockStatus": "In Stock", 
          "image":"https://images.unsplash.com/photo-1705444509014-fed54b6191bf?q=80&w=875&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
          "rating": 4, 
          "reviews": [ 
            { 
              "user": "Sneha Iyer", 
              "rating": 4, 
              "comment": "Cools the room quickly and operates quietly." 
            } 
          ] 
        } 
      ] 
    } 
  ] ;
connectedCallback() {

  console.log('i am from connected callback');
    // this.categoryOptions = [
    //     { label: 'All', value: 'All' },{ label: 'utensil', value: 'utensil' },
    //     ...this.categories.map(category => ({
    //         label: category.name,
    //         value: category.name
    //     }))
    // ];
     this.categoryOptions = [
        { label: 'All', value: 'All' },
        ...this.categories.map(category => ({
            label: category.name,
            value: category.name
        }))
    ];
}

priceOptions=[
{label:'All',value:'All'},
{label:'Low to High',value:'Low to High'},
{label:'High to Low',value:'High to Low'}]

ratingOptions=[
{label:'All',value:'All'},
{label:'Low to High',value:'Low to High'},
{label:'High to Low',value:'High to Low'}]

handleChange(event)
{
    const field=event.target.name;
 const val = event.detail.value;
  console.log("picklist option selected",field,val);
  console.log(field);
  if(field=='Category')
    {
      this.selectedCategory=val;
     console.log('selectedCategory->',val); 
    }
    if(field=='Price')
    {
      this.selectedPriceSort=val;
           console.log('selectedPriceSort->',val); 

    }  
    if(field=='Rating')
    {
      this.selectedRatingSort=val;
      console.log('selectedRatingSort->',val); 
    }      
}

handleClick(event){
// const label=event.target.label;
console.log('button clicked for product id:->',JSON.parse(JSON.stringify(event.target.dataset.id)));

let selectedProduct;
const ProductId=event.target.dataset.id;
try{
this.categories.forEach(category=>{
  const found=category.products.find(p=>p.id==ProductId);
  if(found){
    selectedProduct=found;
  }
});
myModal.open({
product:selectedProduct,  /// value passed fro the child component 
 size: 'medium',
  label: 'Product Details'
}).then(result=>{
  console.log((result));
});
}
catch(error){
  console.log(error.message);
}
console.log('shown the modal for product',selectedProduct.name);

 }
 
handleReset() {
    // Reset selection variables (the dropdowns)
    this.selectedCategory = 'All';
    this.selectedPriceSort = 'All';
    this.selectedRatingSort = 'All';

    // Reset applied variables (the UI view)
    this.appliedCategory = 'All';
    this.appliedPriceSort = 'All';
    this.appliedRatingSort = 'All';
    
    console.log('Filters have been cleared.');
}
get globalSortedProducts() {
    // 1. Create one single list of all products from the applied category
    let allProducts = [];
    this.categories.forEach(cat => {
        if (this.appliedCategory === 'All' || cat.name === this.appliedCategory) {
            allProducts = [...allProducts, ...cat.products];
        }
    });

    // 2. Clone the flat list to avoid changing original data
    let processedData = JSON.parse(JSON.stringify(allProducts));

    // 3. Sort the WHOLE list at once
    if (this.appliedPriceSort !== 'All') {
        processedData.sort((a, b) => {
            return this.appliedPriceSort === 'Low to High' ? a.price - b.price : b.price - a.price;
        });
    }

    if (this.appliedRatingSort !== 'All') {
        processedData.sort((a, b) => {
            return this.appliedRatingSort === 'Low to High' ? a.rating - b.rating : b.rating - a.rating;
        });
    }

    return processedData;
}
applyFilter() {
    // When clicked, move the selections into the 'applied' bucket
    this.appliedCategory = this.selectedCategory;
    this.appliedPriceSort = this.selectedPriceSort;
    this.appliedRatingSort = this.selectedRatingSort;
        const hasResults = this.globalSortedProducts.some(cat => cat.products.length > 0);

    if (!hasResults) {
        // Open the alert
        LightningAlert.open({
            message: `No results found for "${this.appliedCategory}"`,
            label: 'Alert',
            theme: 'warning'
        }).then(() => {
            // THIS CODE RUNS ONLY AFTER USER CLICKS "OK"
            console.log('User dismissed the alert. Resetting filters...');
            this.handleReset(); 
        });
    }
}
}

