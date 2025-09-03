// JavaScript for the aesthetic TV website with Senis font style
document.addEventListener('DOMContentLoaded', function() {
  // Add floating animation to feature cards on hover
  const featureCards = document.querySelectorAll('.aesthetic-card');
  featureCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0)';
    });
  });
  
  // Add typing effect to header
  const headerText = document.querySelector('.text-aesthetic');
  if (headerText) {
    const text = headerText.textContent;
    headerText.textContent = '';
    
    let i = 0;
    const typing = setInterval(() => {
      if (i < text.length) {
        headerText.textContent += text.charAt(i);
        i++;
      } else {
        clearInterval(typing);
      }
    }, 100);
  }
  
  // Add scroll animation to elements
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-fade-in');
      }
    });
  }, observerOptions);
  
  // Add fade-in animation to feature cards
  featureCards.forEach(card => {
    card.classList.add('opacity-0', 'translate-y-10', 'transition-all', 'duration-700');
    observer.observe(card);
  });
  
  // Custom animation for fade-in effect
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    .animate-fade-in {
      animation: fadeIn 0.8s ease-out forwards;
    }
  `;
  document.head.appendChild(style);
  
  // Customer Support Functionality
  const supportIcon = document.querySelector('.dropdown');
  if (supportIcon) {
    supportIcon.addEventListener('click', function() {
      console.log('Customer support options opened');
      // In a real implementation, this would open a support chat or show contact options
    });
    
    // Add event listeners for support options
    const supportOptions = document.querySelectorAll('.dropdown-content li a');
    supportOptions.forEach(option => {
      option.addEventListener('click', function(e) {
        e.preventDefault();
        const supportType = this.textContent;
        handleSupportRequest(supportType);
      });
    });
  }
  
  
  
  // Open AI Assistant
  aiAssistantBtn.addEventListener('click', () => {
    aiAssistantModal.classList.remove('hidden');
    aiAssistantModal.classList.add('flex');
    aiMessageInput.focus();
  });
  
  // Close AI Assistant
  closeAiAssistant.addEventListener('click', () => {
    aiAssistantModal.classList.add('hidden');
    aiAssistantModal.classList.remove('flex');
  });
  
  // Close AI Assistant when clicking outside
  aiAssistantModal.addEventListener('click', (e) => {
    if (e.target === aiAssistantModal) {
      aiAssistantModal.classList.add('hidden');
      aiAssistantModal.classList.remove('flex');
    }
  });
  
  // Send message function
  function sendAiMessageHandler() {
    const message = aiMessageInput.value.trim();
    if (message) {
      // Add user message to chat
      addMessageToChat(message, 'user');
      aiMessageInput.value = '';
      
      // Simulate AI response after a short delay
      setTimeout(() => {
        const aiResponse = getAiResponse(message);
        addMessageToChat(aiResponse, 'ai');
      }, 1000);
    }
  }
  
  // Add message to chat
  function addMessageToChat(message, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('chat', sender === 'user' ? 'chat-end' : 'chat-start');
    
    const avatarDiv = document.createElement('div');
    avatarDiv.classList.add('chat-image', 'avatar');
    
    const avatarInnerDiv = document.createElement('div');
    avatarInnerDiv.classList.add('w-8', 'rounded-full');
    avatarInnerDiv.classList.add(sender === 'user' ? 'bg-gray-300' : 'bg-blue-600');
    
    const avatarContent = sender === 'user' ? 
      document.createTextNode('U') : 
      `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
        <path fill-rule="evenodd" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" clip-rule="evenodd" />
      </svg>`;
    
    if (sender === 'user') {
      avatarInnerDiv.appendChild(document.createTextNode('U'));
    } else {
      avatarInnerDiv.innerHTML = avatarContent;
    }
    
    avatarDiv.appendChild(avatarInnerDiv);
    
    const bubbleDiv = document.createElement('div');
    bubbleDiv.classList.add('chat-bubble');
    bubbleDiv.classList.add(sender === 'user' ? 'bg-blue-600 text-white' : 'bg-blue-100 text-black');
    bubbleDiv.textContent = message;
    
    messageDiv.appendChild(avatarDiv);
    messageDiv.appendChild(bubbleDiv);
    
    aiChatMessages.appendChild(messageDiv);
    aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
  }
  
  // Get AI response based on user message
  function getAiResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      return "Hello there! How can I assist you with our TV products today?";
    } else if (lowerMessage.includes('product') || lowerMessage.includes('tv') || lowerMessage.includes('television')) {
      return "We offer a range of premium TVs including the Quantum Series, Infinity Edge, Neural Interface, and Holographic Pro models. Each has unique features tailored to different needs. Would you like details about any specific model?";
    } else if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('buy')) {
      return "Our TVs range from $799 to $4999 depending on the model and size. You can start a free trial or contact our sales team for detailed pricing information.";
    } else if (lowerMessage.includes('feature') || lowerMessage.includes('spec')) {
      return "Our TVs feature cutting-edge technologies like quantum display, zero latency streaming, and interdimensional access. Each model has unique specs. Which specific features interest you most?";
    } else if (lowerMessage.includes('help') || lowerMessage.includes('support')) {
      return "I can help you with product information, pricing, features, and troubleshooting. For technical support, you can also use our live chat or contact our support team directly.";
    } else if (lowerMessage.includes('thank')) {
      return "You're welcome! Is there anything else I can assist you with today?";
    } else if (lowerMessage.includes('report') && (lowerMessage.includes('issue') || lowerMessage.includes('problem'))) {
      return "I understand you'd like to report an issue. I'll redirect you to our issue reporting page where you can fill out the details. Would you like me to do that for you?";
    } else if (lowerMessage.includes('support')) {
      return "I can help you with support. You can use our live chat, email support at support@nextv.com, or call us at 1-800-NEX-TV-24. Would you like me to connect you to our live chat?";
    } else {
      return "I'm here to help with any questions about our TV products. You can ask about features, pricing, or specific models. How else can I assist you?";
    }
  }
  
  // Event listeners for sending messages
  sendAiMessage.addEventListener('click', sendAiMessageHandler);
  
  aiMessageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      sendAiMessageHandler();
    }
  });
  
  // Expose the sendAiMessageHandler function globally for voice recognition
  window.sendAiMessageHandler = sendAiMessageHandler;
});

// Function to handle support requests
function handleSupportRequest(type) {
  switch(type) {
    case 'Live Chat':
      // In a real implementation, this would connect to a live chat service
      alert('Live chat support will be available in a few moments. Please hold...');
      break;
    case 'Email Support':
      // In a real implementation, this would open an email client or contact form
      alert('Please email us at support@nextv.com for assistance.');
      break;
    case 'Call Us':
      // In a real implementation, this would initiate a phone call or show phone number
      alert('Call our support team at 1-800-NEX-TV-24 for immediate assistance.');
      break;
    default:
      alert('Support option not recognized. Please try again.');
  }
}