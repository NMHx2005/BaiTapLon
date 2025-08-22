// ===== PROFILE PAGE FUNCTIONALITY =====

// Profile Page Functions
function initProfilePage() {
    const saveBtn = document.querySelector('.profile-form__save-btn');
    const inputs = document.querySelectorAll('.profile-form__input');
    const avatarEditBtn = document.querySelector('.profile-avatar__edit');
    
    // Track input changes
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            // Add visual feedback for changes
            this.style.borderColor = '#7bbcb0';
        });
    });
    
    // Save button functionality
    if (saveBtn) {
        saveBtn.addEventListener('click', function() {
            // Reset input borders
            inputs.forEach(input => {
                input.style.borderColor = '';
            });
            
            // Show success message
            alert('Profile updated successfully!');
        });
    }
    
    // Avatar edit functionality
    if (avatarEditBtn) {
        avatarEditBtn.addEventListener('click', function() {
            // Trigger file input
            const fileInput = document.createElement('input');
            fileInput.type = 'file';
            fileInput.accept = 'image/*';
            fileInput.click();
            
            fileInput.addEventListener('change', function(e) {
                if (e.target.files && e.target.files[0]) {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        const avatarImg = document.querySelector('.profile-avatar__img');
                        if (avatarImg) {
                            avatarImg.src = e.target.result;
                        }
                    };
                    reader.readAsDataURL(e.target.files[0]);
                }
            });
        });
    }
}

// City Tour Page Functions
function initCityTourPage() {
    // Gallery thumbnail click functionality
    const thumbnails = document.querySelectorAll('.city-tour__thumbnail');
    const mainImage = document.querySelector('.city-tour__main-img');
    
    thumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('click', function() {
            // Remove active class from all thumbnails
            thumbnails.forEach(thumb => thumb.classList.remove('active'));
            
            // Add active class to clicked thumbnail
            this.classList.add('active');
            
            // Update main image
            const thumbImg = this.querySelector('.city-tour__thumb-img');
            if (mainImage && thumbImg) {
                mainImage.src = thumbImg.src;
                mainImage.alt = thumbImg.alt;
            }
        });
    });
    
    // Set first thumbnail as active by default
    if (thumbnails.length > 0) {
        thumbnails[0].classList.add('active');
    }
    
    // FAQ Accordion functionality
    const faqItems = document.querySelectorAll('.city-tour__faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.city-tour__faq-question');
        
        question.addEventListener('click', () => {
            // Close other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });
    
    // Booking form interactions
    const formInputs = document.querySelectorAll('.city-tour__form-input');
    
    formInputs.forEach(input => {
        input.addEventListener('click', function() {
            // Add focus effect
            this.style.borderColor = '#7bbcb0';
            
            // Remove focus effect after animation
            setTimeout(() => {
                this.style.borderColor = '';
            }, 300);
        });
    });
    
    // Confirm booking button
    const confirmBtn = document.querySelector('.city-tour__confirm-btn');
    if (confirmBtn) {
        confirmBtn.addEventListener('click', function() {
            alert('Booking confirmed! You will receive a confirmation email shortly.');
        });
    }
    
    // Wishlist button
    const wishlistBtn = document.querySelector('.city-tour__wishlist-btn');
    if (wishlistBtn) {
        wishlistBtn.addEventListener('click', function() {
            this.classList.toggle('active');
            if (this.classList.contains('active')) {
                this.innerHTML = '<i class="fas fa-heart"></i><span>Saved to wishlist</span>';
                this.style.background = '#7bbcb0';
                this.style.color = '#fff';
                this.style.borderColor = '#7bbcb0';
            } else {
                this.innerHTML = '<i class="fas fa-heart"></i><span>Save to wishlist</span>';
                this.style.background = 'transparent';
                this.style.color = '#77818a';
                this.style.borderColor = '#77818a';
            }
        });
    }
    
    // Share button
    const shareBtn = document.querySelector('.city-tour__share-btn');
    if (shareBtn) {
        shareBtn.addEventListener('click', function() {
            if (navigator.share) {
                navigator.share({
                    title: 'City Tour - Vintage Double Decker Bus Tour',
                    text: 'Check out this amazing city tour!',
                    url: window.location.href
                });
            } else {
                // Fallback for browsers that don't support Web Share API
                const url = window.location.href;
                navigator.clipboard.writeText(url).then(() => {
                    alert('Link copied to clipboard!');
                });
            }
        });
    }
}

// Mobile Menu Toggle
function initMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (mobileMenuToggle && mobileMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            mobileMenu.classList.toggle('header__nav-list--open');
            
            // Toggle icon
            const icon = this.querySelector('i');
            if (icon) {
                if (mobileMenu.classList.contains('header__nav-list--open')) {
                    icon.className = 'fas fa-times';
                } else {
                    icon.className = 'fas fa-bars';
                }
            }
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!mobileMenuToggle.contains(e.target) && !mobileMenu.contains(e.target)) {
                mobileMenu.classList.remove('header__nav-list--open');
                const icon = mobileMenuToggle.querySelector('i');
                if (icon) {
                    icon.className = 'fas fa-bars';
                }
            }
        });
        
        // Close menu when clicking on a link
        const navLinks = mobileMenu.querySelectorAll('.header__nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.remove('header__nav-list--open');
                const icon = mobileMenuToggle.querySelector('i');
                if (icon) {
                    icon.className = 'fas fa-bars';
                }
            });
        });
    }
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.innerHTML = `
        <div class="notification__content">
            <span class="notification__message">${message}</span>
            <button class="notification__close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#7bbcb0' : type === 'error' ? '#e83f3a' : '#37b1e2'};
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1000;
        max-width: 300px;
        animation: slideIn 0.3s ease-out;
    `;
    
    // Add keyframe animation
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Add to page
    document.body.appendChild(notification);
    
    // Handle close button
    const closeBtn = notification.querySelector('.notification__close');
    closeBtn.addEventListener('click', () => {
        notification.remove();
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

// Initialize functions based on the current page
document.addEventListener('DOMContentLoaded', function() {
    if (document.body.classList.contains('profile-page')) {
        initProfilePage();
    }
    if (document.body.classList.contains('city-tour-page')) {
        initCityTourPage();
    }
    // Always initialize mobile menu toggle as it might be on other pages too
    initMobileMenu();
    
    // Initialize Load More functionality
    initLoadMore();
});

// ===== LOAD MORE FUNCTIONALITY =====
function initLoadMore() {
    const loadMoreBtn = document.querySelector('.load-more-btn');
    
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            // Show loading state
            const originalText = this.querySelector('.load-more-text').textContent;
            this.querySelector('.load-more-text').textContent = 'Loading...';
            this.disabled = true;
            
            // Simulate loading delay
            setTimeout(() => {
                // Add more tour cards (you can modify this to load from API)
                addMoreTourCards();
                
                // Reset button state
                this.querySelector('.load-more-text').textContent = originalText;
                this.disabled = false;
                
                // Show success notification
                showNotification('More tours loaded successfully!', 'success');
            }, 1500);
        });
    }
}

function addMoreTourCards() {
    const cityListingContent = document.querySelector('.city-listing__content');
    const loadMoreContainer = document.querySelector('.load-more-container');
    
    if (cityListingContent && loadMoreContainer) {
        // Create new tour card
        const newTourCard = document.createElement('div');
        newTourCard.className = 'tour-card';
        newTourCard.innerHTML = `
            <div class="tour-card__image">
                <img src="../images/city-tour-main.png" alt="New Tour">
            </div>
            <div class="tour-card__content">
                <div class="tour-card__tags">
                    <span class="tour-card__tag">Adventure</span>
                    <div class="tour-card__divider"></div>
                    <div class="tour-card__rating">
                        <div class="tour-card__stars">
                            <span class="star star--filled">★</span>
                            <span class="star star--filled">★</span>
                            <span class="star star--filled">★</span>
                            <span class="star star--filled">★</span>
                            <span class="star star--filled">★</span>
                        </div>
                        <span class="tour-card__reviews">(127 reviews)</span>
                    </div>
                </div>
                <h3 class="tour-card__title">New Adventure Tour</h3>
                <div class="tour-card__features">
                    <div class="tour-card__feature">
                        <i class="fas fa-clock"></i>
                        <span>3 hours</span>
                    </div>
                    <div class="tour-card__divider"></div>
                    <div class="tour-card__feature">
                        <i class="fas fa-hiking"></i>
                        <span>Hiking</span>
                    </div>
                    <div class="tour-card__divider"></div>
                    <div class="tour-card__feature">
                        <i class="fas fa-users"></i>
                        <span>Group Tour</span>
                    </div>
                </div>
                <div class="tour-card__price">
                    <span class="tour-card__price-amount">$45.00</span>
                    <span class="tour-card__price-text">per person</span>
                </div>
            </div>
        `;
        
        // Insert before the load more container
        cityListingContent.insertBefore(newTourCard, loadMoreContainer);
        
        // Add smooth animation
        newTourCard.style.opacity = '0';
        newTourCard.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            newTourCard.style.transition = 'all 0.5s ease';
            newTourCard.style.opacity = '1';
            newTourCard.style.transform = 'translateY(0)';
        }, 100);
    }
}
