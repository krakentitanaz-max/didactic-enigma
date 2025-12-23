  document.addEventListener('DOMContentLoaded', function() {
            const tabButtons = document.querySelectorAll('.category-tabs button');
            const productCards = document.querySelectorAll('.product-card');
            
            tabButtons.forEach(button => {
                button.addEventListener('click', function() {
                    
                    tabButtons.forEach(btn => btn.classList.remove('active'));
                    this.classList.add('active');
                    
                    const category = this.getAttribute('data-category');
                    
                    
                    productCards.forEach(card => {
                        if (category === 'all' || card.getAttribute('data-category') === category) {
                            card.style.display = 'block';
                        } else {
                            card.style.display = 'none';
                        }
                    });
                });
            });
            
            
            function updateCountdown() {
                const countdownElement = document.querySelector('.countdown div');
                let time = countdownElement.textContent;
                let parts = time.split(':');
                
                let hours = parseInt(parts[0]);
                let minutes = parseInt(parts[1]);
                let seconds = parseInt(parts[2]);
                let milliseconds = parseInt(parts[3]);
                
                milliseconds -= 1;
                
                if (milliseconds < 0) {
                    milliseconds = 99;
                    seconds -= 1;
                    
                    if (seconds < 0) {
                        seconds = 59;
                        minutes -= 1;
                        
                        if (minutes < 0) {
                            minutes = 59;
                            hours -= 1;
                            
                            if (hours < 0) {                              
                                hours = 0;
                                minutes = 0;
                                seconds = 0;
                                milliseconds = 0;
                            }
                        }
                    }
                }
                
                
                const format = (num) => num < 10 ? '0' + num : num;
                const formatMs = (num) => num < 10 ? '0' + num : num;
                
                countdownElement.textContent = 
                    `${format(hours)}:${format(minutes)}:${format(seconds)}:${formatMs(milliseconds)}`;
            }
            
            
            setInterval(updateCountdown, 10);
            
           
            const shopNowButtons = document.querySelectorAll('.hero-btn');
            shopNowButtons.forEach(button => {
                button.addEventListener('click', function() {
                    alert('Redirecting to Reebok shopping page!');
                });
            });
            
            
            const addToCartButtons = document.querySelectorAll('.notify-btn');
            addToCartButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const productName = this.closest('.product-card').querySelector('.product-name').textContent;
                    alert(`Added ${productName} to your cart!`);
                });
            });
        });