// for loading header and footer to maintain consistency.
fetch("header.html") 
.then(response => response.text())
.then(data =>{
    document.getElementById("header").innerHTML = data;
    updateNavQty();
});

// for loading footer
fetch("footer.html")
.then(function(response){
    return response.text();
})
.then(function(data){
    document.getElementById("footer").innerHTML = data;
});

var cart = JSON.parse(localStorage.getItem("cart")) || [];

document.addEventListener("DOMContentLoaded", () => {
   
    const addBtns = document.querySelectorAll(".add-to-cart");
    // Always confirm that the element() is selected.
    console.log(addBtns);

    // to listen for user interactions on them.
    addBtns.forEach((button) => {
        button.addEventListener("click", function(e){ //(e) represe
            const productCard = e.target.closest(".product-card"); // Using e to get the event information
             
            const itemName = productCard.querySelector("h3").innerText;
            const price = parseFloat(productCard.querySelector("p").innerText.replace("€", '')) ;
            
            // console.log(price);
            saveProduct(itemName, price);
        });
    });


    // If we are on the checkout page we will have different functionality than adding
    // items to the cart as above
    if(window.location.pathname.includes("checkout.html")){
        const clearBtn = document.querySelector("#clear-cart");
        console.log(clearBtn);

        if(clearBtn){
            clearBtn.addEventListener("click", function(){
            // if(confirm("Are you sure you want to remove all items from the cart?"))
            // {
                //Empty the cart
                cart = [];
                localStorage.removeItem("cart");
                populateCart();
            // }
            });
        }
        const processBtn = document.querySelector("#process-cart");
        console.log(processBtn);

        populateCart();


        if(processBtn){
            processBtn.addEventListener("click", function(){
                if(cart.length === 0){
                    alert("The cart is empty!!")
                }
                else
                {
                    alert("Thank you for your order, we will confirm by email!");
                    //Empty the cart
                    cart = [];
                    localStorage.removeItem("cart");
                    populateCart();
                }
            });
        }
    }

    updateNavQty();
});

// Step 2. Save the information to localStarage
function saveProduct(name, price){
    // Check if the item is already in the cart
    const existingItem = cart.find((item) => (item.name === name))

    if(existingItem){
        existingItem.quantity++;
    }
    else // Otherwise add a new product to localStorage/cart
    {
        cart.push({name, quantity:1, price})
    }

    // Translate the values to JSON and save the to localStorage
    localStorage.setItem("cart", JSON.stringify(cart))

    alert(name + " has been added to your cart.");
    updateNavQty();
}

function updateNavQty() {
    const navQty = document.querySelector("#cart-count");
    if (!navQty) return;

    let itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    navQty.innerText = `(${itemCount})`;
}


// Function to update the cart table on the checkout page
function populateCart(){
    const cartTable = document.querySelector("#cart-items");
    console.log(cartTable);

    const cartTotal = document.querySelector(".cart-total");
    console.log(cartTotal);

    // variable to store the running total as items are updated.
    let total = 0;

    cartTable.innerHTML = "";
    // loop through the products stored in locaStorage and add them to the table
    cart.forEach((item, index) => {
        const subTotal = item.price * item.quantity;
        total += subTotal;

        // Add a new row to the table to represent the item stored
        // in localStorage
        const row = document.createElement("tr"); // Create the row

        // Add the values to the new row.
        row.innerHTML = `
        <td>${item.name}</td>
        <td><input type="number" min="1" value="${item.quantity}" class="qty-input" data-index="${index}"></td>
        <td>€${item.price}</td>
        <td>€${subTotal.toFixed(2)}</td>
        <td><button class="remove-btn" data-index="${index}">Remove</button></td>
        `

        // Append the new row to the table body
        cartTable.appendChild(row)
    });

    // Update the Total Amount
    const totAmt = document.querySelector("#total-amt");
    totAmt.innerText = `€${total.toFixed(2)}`; 
    quantityUpdate();
}

function quantityUpdate(){
    const qtyInputs = document.querySelectorAll(".qty-input");

    // Add an event listenter to the input to listen for interactions
    qtyInputs.forEach((input) => {
        input.addEventListener("change", function(e){
            const rowIndex = e.target.dataset.index;
            const newQty = parseInt(e.target.value);

            if(newQty > 0){
                cart[rowIndex].quantity = newQty;
                localStorage.setItem("cart", JSON.stringify(cart));
                populateCart();
            }
        });
    });

    // Remove Items
    const removeBtns = document.querySelectorAll(".remove-btn");
    removeBtns.forEach((button) => {
        button.addEventListener("click", function(e){
            const rowIndex = e.target.dataset.index;
            cart.splice(rowIndex, 1);
            localStorage.setItem("cart", JSON.stringify(cart));
            populateCart();
        });
    });

    updateNavQty();
}

// output for contact us page
const form = document.getElementById("contactForm");
const thankYou = document.getElementById("thankYouMessage")

form.addEventListener("submit", function (e){
    e.preventDefault(); // this stops page fom refreshing

    // hide form
    form.style.display = "none";

    // shows message
    thankYou.style.display = "block";
});