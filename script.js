// Mobile Menu Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Elements
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const closeMenuBtn = document.getElementById('closeMenu');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileOverlay = document.getElementById('mobileOverlay');
    const body = document.body;

    // Toggle mobile menu
    function toggleMenu() {
        mobileMenu.classList.toggle('active');
        mobileOverlay.classList.toggle('active');
        body.classList.toggle('menu-open');
    }

    // Event Listeners for mobile menu
    if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', toggleMenu);
    if (closeMenuBtn) closeMenuBtn.addEventListener('click', toggleMenu);
    if (mobileOverlay) mobileOverlay.addEventListener('click', toggleMenu);

    // Close menu when clicking on a nav link
    document.querySelectorAll('.mobile-nav a').forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenu && mobileMenu.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    // Close menu on window resize if it's larger than mobile
    window.addEventListener('resize', () => {
        if (window.innerWidth >= 1024 && mobileMenu && mobileMenu.classList.contains('active')) {
            toggleMenu();
        }
    });

// Portfolio Filter Functionality
// Telegram Bot Configuration
const BOT_TOKEN = '8574561342:AAGKcNcwstDJxw-0BYDdEaxowjYfQVZqEGg'; // Replace with your Telegram bot token
const CHAT_ID = '5522089798';     // Replace with your Telegram chat ID

// Function to send message to Telegram
async function sendToTelegram(message) {
  const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;
  
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: message,
        parse_mode: 'HTML'
      })
    });
    
    const data = await response.json();
    return data.ok;
  } catch (error) {
    console.error('Error sending message to Telegram:', error);
    return false;
  }
}



    // Portfolio Filter Functionality
    const filterButtons = document.querySelectorAll('#portfolio button');
    const portfolioItems = document.querySelectorAll('#portfolio .grid > div');
    const portfolioImages = document.querySelectorAll('#portfolio .grid img');
    
    // Store original image sources
    const originalImages = {};
    portfolioImages.forEach((img, index) => {
        originalImages[`img${index}`] = img.src;
    });

    // Add hover effect to filter buttons
    filterButtons.forEach(button => {
        const filterValue = button.textContent.trim().toLowerCase();
        
        // Mouse enter - show preview images
        button.addEventListener('mouseenter', function() {
            if (filterValue === 'all') {
                // For 'All' button, show all images
                portfolioItems.forEach(item => {
                    item.style.opacity = '1';
                    item.style.transition = 'opacity 0.3s ease';
                });
            } else {
                // For other buttons, show only matching category
                portfolioItems.forEach((item, index) => {
                    const categories = item.querySelector('p:last-child').textContent.trim().toLowerCase();
                    if (categories.includes(filterValue)) {
                        item.style.opacity = '1';
                        item.style.transition = 'opacity 0.3s ease';
                    } else {
                        item.style.opacity = '0.3';
                        item.style.transition = 'opacity 0.3s ease';
                    }
                });
            }
        });

        // Mouse leave - reset to default state
        button.addEventListener('mouseleave', function() {
            if (!button.classList.contains('bg-orange-500')) {
                // If button is not active, reset all items to full opacity
                portfolioItems.forEach(item => {
                    item.style.opacity = '1';
                });
            }
        });

        // Click event for filtering
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => {
                btn.classList.remove('bg-orange-500');
                btn.classList.add('bg-[rgba(255,_255,_255,_0.08)]');
                btn.classList.add('hover:bg-gray-700');
            });
            
            // Add active class to clicked button
               this.classList.remove('bg-[rgba(255,_255,_255,_0.08)]');
            this.classList.remove('hover:bg-gray-700');
            this.classList.add('bg-orange-500');
            
            const filterValue = this.textContent.trim().toLowerCase();
            
            // Filter items
            portfolioItems.forEach(item => {
                if (filterValue === 'all') {
                    item.style.display = 'block';
                    item.style.opacity = '1';
                } else {
                    const categories = item.querySelector('p:last-child').textContent.trim().toLowerCase();
                    if (categories.includes(filterValue)) {
                        item.style.display = 'block';
                        item.style.opacity = '1';
                    } else {
                        item.style.display = 'none';
                    }
                }
            });
        });
    });

    // Add hover effect to portfolio items
    portfolioItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.transition = 'all 0.3s ease';
            this.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.2)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
    });

    // Contact Form Submission
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    if (contactForm) {
      contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.textContent;
        
        // Show loading state
        submitButton.disabled = true;
        submitButton.innerHTML = 'Yuborilmoqda...';
        formMessage.classList.add('hidden');
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');
        
        // Format message for Telegram
        const telegramMessage = `
<b>📨 Yangi xabar keldi!</b>

<b>👤 Ism:</b> ${name}
<b>📧 Email:</b> ${email}

<b>📝 Xabar:</b>
${message}
        `;
        
        try {
          const success = await sendToTelegram(telegramMessage);
          
          if (success) {
            // Show success message
            formMessage.textContent = 'Xabaringiz muvaffaqiyatli yuborildi! Tez orada siz bilan bog\'lanamiz.';
            formMessage.className = 'mt-4 text-center text-green-500';
            formMessage.classList.remove('hidden');
            
            // Reset form
            contactForm.reset();
          } else {
            throw new Error('Failed to send message');
          }
        } catch (error) {
          console.error('Error:', error);
          formMessage.textContent = 'Xatolik yuz berdi. Iltimos, keyinroq qayta urinib ko\'ring.';
          formMessage.className = 'mt-4 text-center text-red-500';
          formMessage.classList.remove('hidden');
        } finally {
          // Reset button state
          submitButton.disabled = false;
          submitButton.textContent = originalButtonText;
          
          // Hide message after 5 seconds
          setTimeout(() => {
            formMessage.classList.add('hidden');
          }, 5000);
        }
      });
    }
  });