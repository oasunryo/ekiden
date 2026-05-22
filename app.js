document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. STICKY HEADER SCROLL EFFECT
     ========================================================================== */
  const header = document.getElementById('main-header');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  /* ==========================================================================
     2. INTERACTIVE TIMELINE SWITCHER (DAY 1 / DAY 2)
     ========================================================================== */
  const switcherBtns = document.querySelectorAll('.switcher-btn');
  const tabContents = document.querySelectorAll('.timeline-tab-content');

  switcherBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // 1. Remove active class from all buttons
      switcherBtns.forEach(b => b.classList.remove('active'));
      // 2. Add active class to clicked button
      btn.classList.add('active');

      // 3. Hide all tab contents
      tabContents.forEach(content => content.classList.remove('active'));

      // 4. Show the selected tab content
      const targetTab = btn.getAttribute('data-tab');
      const selectedContent = document.getElementById(targetTab);
      if (selectedContent) {
        selectedContent.classList.add('active');
      }
    });
  });

  /* ==========================================================================
     3. INTERSECTION OBSERVER FOR SCROLL REVEAL ANIMATIONS
     ========================================================================== */
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Unobserve after revealing to prevent repeated triggers
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15, // trigger when 15% of the element is visible
    rootMargin: '0px 0px -50px 0px' // slightly offset triggering for better look
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  /* ==========================================================================
     4. FAQ ACCORDION SLIDE-TOGGLE
     ========================================================================== */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    questionBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all other FAQ items first for accordion effect
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
          otherItem.querySelector('.faq-answer').style.maxHeight = '0px';
        }
      });

      if (isActive) {
        item.classList.remove('active');
        answer.style.maxHeight = '0px';
      } else {
        item.classList.add('active');
        // Set max-height to the scrollHeight of answer-inner for smooth CSS transition
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  /* ==========================================================================
     5. BOOKING MODAL POPUP & FORM SUBMISSION
     ========================================================================== */
  const modal = document.getElementById('booking-modal');
  const openModalBtns = document.querySelectorAll('.open-modal-btn');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const modalOverlay = document.getElementById('modal-overlay-bg');
  const bookingForm = document.getElementById('booking-form');

  // Open Modal Functions
  const openModal = () => {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent page scroll when modal is open
  };

  // Close Modal Functions
  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = ''; // Re-enable page scroll
  };

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', openModal);
  });

  closeModalBtn.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', closeModal);

  // Close modal when pressing Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });

  // Form Submission Handling
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const userName = document.getElementById('user-name').value.trim();
    const userPhone = document.getElementById('user-phone').value.trim();
    const userEmail = document.getElementById('user-email').value.trim();
    const userMessage = document.getElementById('user-message').value.trim();

    // In a real application, you would send this data to a backend API.
    // Here we simulate a premium success state with a beautiful styling transition.
    
    const modalContent = modal.querySelector('.modal-content');
    
    // Animate content out, replace with success card, and animate in
    modalContent.style.opacity = '0';
    modalContent.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
      modalContent.innerHTML = `
        <button class="modal-close" id="success-close-btn" style="position: absolute; top: 1.25rem; right: 1.25rem; background: transparent; border: none; cursor: pointer;">
          <svg viewBox="0 0 24 24" style="width: 24px; height: 24px; fill: var(--text-muted);"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
        </button>
        <div style="text-align: center; padding: 1.5rem 0;">
          <div style="width: 72px; height: 72px; background: rgba(16, 185, 129, 0.1); border: 2px solid var(--color-emerald); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem; box-shadow: 0 0 20px rgba(16, 185, 129, 0.3);">
            <svg viewBox="0 0 24 24" style="width: 40px; height: 40px; fill: var(--color-emerald);"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
          </div>
          <h3 class="modal-title" style="margin-bottom: 0.75rem;">신청이 완료되었습니다!</h3>
          <p class="modal-desc" style="line-height: 1.6; margin-bottom: 2rem;">
            <strong>${userName}</strong> 대원님, 하코네원정대에 관심을 가져주셔서 감사합니다.<br>
            입력하신 연락처(<strong>${userPhone}</strong>)와 이메일로 24시간 이내에 담당 크루가 연락하여 숙소 예약 연계 등 상세 안내 사항을 전달드리겠습니다.
          </p>
          <button class="btn btn-primary" id="success-done-btn" style="padding: 0.85rem 3rem;">확인</button>
        </div>
      `;
      
      modalContent.style.opacity = '1';
      modalContent.style.transform = 'translateY(0)';

      // Re-bind close events to new success screen buttons
      document.getElementById('success-close-btn').addEventListener('click', closeModal);
      document.getElementById('success-done-btn').addEventListener('click', closeModal);
    }, 400);
  });

});
