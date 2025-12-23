
function showCategory(category) {
    
    document.getElementById('golf-section').style.display = 'none';
    document.getElementById('basketball-section').style.display = 'none';
    document.getElementById('gym-section').style.display = 'none';
    document.getElementById('classics-section').style.display = 'none';
    
   
    document.getElementById(category + '-section').style.display = 'grid';
    
    
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    
    document.getElementById('selected-category').textContent = 
        category.charAt(0).toUpperCase() + category.slice(1);
}


function selectShoe(name, price, image) {
    document.querySelectorAll('.selection-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    document.getElementById('selected-shoe-name').textContent = name;
    document.getElementById('selected-shoe-price').textContent = price;
    document.getElementById('cart-price').textContent = price;
    document.getElementById('selected-shoe-image').src = image;
}


function addToCart() {
    const name = document.getElementById('selected-shoe-name').textContent;
    const price = document.getElementById('selected-shoe-price').textContent;
    
    alert(`Added to cart: ${name} - ${price}`);
    
    const btn = event.target;
    const originalText = btn.innerHTML;
    btn.innerHTML = 'Added!';
    btn.style.background = '#28a745';
    
    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = '';
    }, 2000);
}


function subscribeNewsletter(e) {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    alert(`Thank you for subscribing! Email: ${email}`);
    e.target.reset();
}