const products = [
            { id: 1, name: "Club C 85 Vintage", price: 85, img: "f.webp" },
            { id: 2, name: "Floatride Energy 3", price: 120, img: "f2.webp" },
            { id: 3, name: "Nano X2 Training", price: 130, img: "f3.webp" },
            { id: 4, name: "Classic Leather", price: 75, img: "f4.webp" },
            { id: 5, name: "Zig Kinetica II", price: 110, img: "f5.webp" },
            { id: 6, name: "Princess 2.0", price: 65, img: "f6.webp" },
            { id: 7, name: "Fast Flexweave", price: 90, img: "f7.webp" },
            { id: 8, name: "Royal Glide", price: 95, img: "f8.webp" },
            { id: 9, name: "Speed TR Flex", price: 100, img: "f9.webp" },
            { id: 10, name: "Astro Run", price: 80, img: "f00.webp" }
        ];
        
       
        let cart = [];
        let selectedPayment = null;
        let orderCounter = 1; 
        let isProcessing = false; 
        
        
        function loadProducts() {
            const grid = document.getElementById('productsGrid');
            
            products.forEach(product => {
                const productDiv = document.createElement('div');
                productDiv.className = 'product';
                productDiv.innerHTML = `
                    <img src="${product.img}" alt="${product.name}">
                    <div class="product-info">
                        <div class="product-name">${product.name}</div>
                        <div class="product-price">$${product.price}</div>
                        
                        <div class="quantity-controls">
                            <button class="qty-btn" onclick="changeProductQuantity(${product.id}, -1)">-</button>
                            <span class="quantity" id="qty-${product.id}">1</span>
                            <button class="qty-btn" onclick="changeProductQuantity(${product.id}, 1)">+</button>
                        </div>
                        
                        <button class="add-btn" onclick="addToCart(${product.id})">
                            <i class="fas fa-cart-plus"></i> корзинага косу
                        </button>
                    </div>
                `;
                grid.appendChild(productDiv);
            });
        }
        
       
        function changeProductQuantity(productId, change) {
            const qtyElement = document.getElementById(`qty-${productId}`);
            let currentQty = parseInt(qtyElement.textContent);
            currentQty += change;
            
            if (currentQty < 1) currentQty = 1;
            if (currentQty > 10) currentQty = 10;
            
            qtyElement.textContent = currentQty;
        }
        
        function addToCart(productId) {
            const qtyElement = document.getElementById(`qty-${productId}`);
            const quantity = parseInt(qtyElement.textContent);
            const product = products.find(p => p.id === productId);
            
 
            const existingIndex = cart.findIndex(item => item.id === productId);
            
            if (existingIndex !== -1) {
               
                cart[existingIndex].quantity += quantity;
            } else {
                
                cart.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    img: product.img,
                    quantity: quantity
                });
            }
            
            updateCart();
            
         
            qtyElement.textContent = '1';
            
          
            showNotification(`Добавлено ${quantity} ${product.name}`);
        }
        
     
        function changeCartQuantity(productId, change) {
            const itemIndex = cart.findIndex(item => item.id === productId);
            
            if (itemIndex !== -1) {
                cart[itemIndex].quantity += change;
                
              
                if (cart[itemIndex].quantity <= 0) {
                    cart.splice(itemIndex, 1);
                }
                
                updateCart();
            }
        }
        
      
        function removeFromCart(productId) {
            cart = cart.filter(item => item.id !== productId);
            updateCart();
        }
        
   
        function updateCart() {
            const cartCount = document.getElementById('cartCount');
            const cartItems = document.getElementById('cartItems');
            const totalPrice = document.getElementById('totalPrice');
            const payAmount = document.getElementById('payAmount');
            const payBtn = document.getElementById('payBtn');
            
   
            let totalItems = 0;
            cart.forEach(item => {
                totalItems += item.quantity;
            });
            cartCount.textContent = totalItems;
            
           
            let total = 0;
            cart.forEach(item => {
                total += item.price * item.quantity;
            });
            totalPrice.textContent = total;
            payAmount.textContent = total;
            
            
            payBtn.disabled = total === 0 || isProcessing;
            
           
            if (cart.length === 0) {
                cartItems.innerHTML = `
                    <div style="padding: 40px; text-align: center; color: #777;">
                        <i class="fas fa-shopping-bag" style="font-size: 48px; margin-bottom: 20px; color: #ddd;"></i>
                        <p>корзина бос тауар танданыз</p>
                    </div>
                `;
            } else {
                let itemsHTML = '';
                
                cart.forEach(item => {
                    const itemTotal = item.price * item.quantity;
                    itemsHTML += `
                        <div class="cart-item">
                            <img src="${item.img}" alt="${item.name}">
                            <div class="item-details">
                                <div class="item-name">${item.name}</div>
                                <div class="item-price">$${item.price} × ${item.quantity} = $${itemTotal}</div>
                                
                                <div class="cart-quantity-controls">
                                    <button class="cart-qty-btn" onclick="changeCartQuantity(${item.id}, -1)">-</button>
                                    <span class="cart-quantity">${item.quantity}</span>
                                    <button class="cart-qty-btn" onclick="changeCartQuantity(${item.id}, 1)">+</button>
                                </div>
                            </div>
                            <button class="remove-btn" onclick="removeFromCart(${item.id})" title="Удалить">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    `;
                });
                
                cartItems.innerHTML = itemsHTML;
            }
        }
        
        
        function selectPayment(method) {
            if (isProcessing) return;
            
            selectedPayment = method;
            
            document.querySelectorAll('.payment-card').forEach(card => {
                card.classList.remove('selected');
            });
            
            
            event.currentTarget.classList.add('selected');
        }
        
      
        function startPaymentCycle() {
            if (cart.length === 0) {
                alert('Корзина бос');
                return;
            }
            
            if (!selectedPayment) {
                alert('тауарды толеу');
                return;
            }
            
            if (isProcessing) {
                alert('тауар толенып жатыр');
                return;
            }
            
            isProcessing = true;
            updateCart();
            
            const payBtn = document.getElementById('payBtn');
            const paymentSection = document.getElementById('paymentSection');
            const successSection = document.getElementById('successSection');
            
         
            payBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Обработка...';
            
         
            setTimeout(() => {
             
                const currentCart = [...cart];
                const currentTotal = document.getElementById('totalPrice').textContent;
                
               
                paymentSection.style.display = 'none';
                successSection.style.display = 'block';
                
                
                document.getElementById('orderNumber').textContent = orderCounter;
                document.getElementById('orderCount').textContent = orderCounter;
                document.getElementById('paidAmount').textContent = currentTotal;
                
               
                let paymentMethodName = 'Kaspi';
                if (selectedPayment === 'halyk') paymentMethodName = 'Halyk';
                if (selectedPayment === 'cash') paymentMethodName = 'Наличные';
                
                document.getElementById('paymentMethod').textContent = paymentMethodName;
                
               
                orderCounter++;
            
                console.log(`Заказ #${orderCounter-1} оплачен:`, {
                    items: currentCart,
                    total: currentTotal,
                    payment: selectedPayment,
                    date: new Date().toLocaleString()
                });
                
              
                isProcessing = false;
            }, 3000);
        }
        
        
        function continueShoppingCycle() {
            const paymentSection = document.getElementById('paymentSection');
            const successSection = document.getElementById('successSection');
            
          
            successSection.style.display = 'none';
            paymentSection.style.display = 'block';
            
   
            const payBtn = document.getElementById('payBtn');
            payBtn.innerHTML = '<i class="fas fa-lock"></i> тауарды толеу $<span id="payAmount">0</span>';
            
        
            document.querySelectorAll('.payment-card').forEach(card => {
                card.classList.remove('selected');
            });
            
        
            showNotification('жана тауар сатып алу');
        }
        

        function showNotification(message) {
    
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed;
                top: 100px;
                right: 20px;
                background: black;
                color: white;
                padding: 15px 25px;
                border-radius: 8px;
                font-weight: bold;
                z-index: 1000;
                animation: slideIn 0.3s ease;
                box-shadow: 0 5px 15px rgba(0,0,0,0.3);
            `;
            notification.innerHTML = `<i class="fas fa-check" style="margin-right: 10px;"></i> ${message}`;
            
            document.body.appendChild(notification);
            
      
            setTimeout(() => {
                notification.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 300);
            }, 3000);
        }
        
        document.getElementById('openCartBtn').addEventListener('click', openCart);
        document.getElementById('viewCartBtn').addEventListener('click', openCart);
        
        function openCart() {
            document.getElementById('cartModal').style.display = 'flex';
            updateCart();
        }
        
    
        document.getElementById('closeCartBtn').addEventListener('click', closeCart);
        
        function closeCart() {
            document.getElementById('cartModal').style.display = 'none';
        }
        
    
        document.getElementById('searchBtn').addEventListener('click', searchProducts);
        document.getElementById('searchInput').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') searchProducts();
        });
        
        function searchProducts() {
            const searchText = document.getElementById('searchInput').value.toLowerCase();
            const allProducts = document.querySelectorAll('.product');
            let found = false;
            
            allProducts.forEach(product => {
                const name = product.querySelector('.product-name').textContent.toLowerCase();
                if (name.includes(searchText)) {
                    product.style.display = 'block';
                    found = true;
                } else {
                    product.style.display = 'none';
                }
            });
            
            if (!found && searchText) {
                alert('Товары не найдены!');
            }
        }
        

        document.getElementById('moreBtn').addEventListener('click', function() {
            const login = prompt('Введите логин:');
            const password = prompt('Введите пароль:');
            
            if (login === 'reebok' && password === '123') {
                showNotification(' Новые товары загружены!');
            } else {
                showNotification(' Неверный логин или пароль!');
            }
        });
        
        document.getElementById('cartModal').addEventListener('click', function(e) {
            if (e.target === this) {
                closeCart();
            }
        });
        
   
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
        
      
        window.onload = function() {
            loadProducts();
            updateCart();
        };