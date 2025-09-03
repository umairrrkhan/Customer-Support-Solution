// Simple Voice Recognition System for the TV Website
(function() {
  let recognition;
  let isListening = false;
  
  // Check if browser supports speech recognition
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  
  if (!SpeechRecognition) {
    console.warn('Speech recognition not supported in this browser');
    return;
  }
  
  // Create recognition instance
  recognition = new SpeechRecognition();
  recognition.continuous = true;
  recognition.interimResults = false;
  recognition.lang = 'en-US';
  
  // Set up event handlers
  recognition.onresult = function(event) {
    const transcript = event.results[event.results.length - 1][0].transcript;
    console.log('Voice command received:', transcript);
    processVoiceCommand(transcript);
  };
  
  recognition.onerror = function(event) {
    console.error('Voice recognition error:', event.error);
    stopListening();
    updateVoiceIndicator();
  };
  
  recognition.onend = function() {
    isListening = false;
    updateVoiceIndicator();
    // Automatically restart listening
    if (isListening) {
      startListening();
    }
  };
  
  recognition.onstart = function() {
    isListening = true;
    updateVoiceIndicator();
  };
  
  // Start listening function
  function startListening() {
    if (!recognition) return;
    
    try {
      recognition.start();
      isListening = true;
      console.log('Voice recognition started');
    } catch (error) {
      console.error('Error starting voice recognition:', error);
    }
  }
  
  // Stop listening function
  function stopListening() {
    if (!recognition) return;
    
    try {
      recognition.stop();
      isListening = false;
      updateVoiceIndicator();
      console.log('Voice recognition stopped');
    } catch (error) {
      console.error('Error stopping voice recognition:', error);
    }
  }
  
  // Update voice indicator
  function updateVoiceIndicator() {
    // Remove any existing indicator
    const existingIndicator = document.getElementById('voice-indicator');
    if (existingIndicator) {
      existingIndicator.remove();
    }
    
    if (isListening) {
      // Create voice indicator
      const indicator = document.createElement('div');
      indicator.id = 'voice-indicator';
      indicator.innerHTML = `
        <div style="position: fixed; top: 10px; right: 10px; background: #ff0000; color: white; padding: 5px 10px; border-radius: 5px; z-index: 9999; font-size: 12px;">
          Listening...
        </div>
      `;
      document.body.appendChild(indicator);
    }
  }
  
  // Process voice commands
  function processVoiceCommand(transcript) {
    const lowerTranscript = transcript.toLowerCase().trim();
    
    // Handle navigation commands
    if (lowerTranscript.includes('go to home') || lowerTranscript.includes('go home')) {
      window.location.href = 'index.html';
      return;
    }
    
    if (lowerTranscript.includes('go to support') || lowerTranscript.includes('support page')) {
      window.location.href = 'support.html';
      return;
    }
    
    if (lowerTranscript.includes('report issue') || lowerTranscript.includes('report a problem') || 
        lowerTranscript.includes('report problem') || lowerTranscript.includes('issue with my tv')) {
      window.location.href = 'report.html';
      return;
    }
    
    // Handle specific actions
    if (lowerTranscript.includes('start free trial') || lowerTranscript.includes('free trial')) {
      // Find and click the free trial button
      const trialButton = document.querySelector('.btn-primary');
      if (trialButton) {
        trialButton.click();
      }
      return;
    }
    
    
    
    // If we're on the AI assistant page and it's open, send the message directly
    const aiAssistantModal = document.getElementById('aiAssistantModal');
    if (aiAssistantModal && !aiAssistantModal.classList.contains('hidden')) {
      const aiMessageInput = document.getElementById('aiMessageInput');
      const sendAiMessage = document.getElementById('sendAiMessage');
      
      if (aiMessageInput && sendAiMessage) {
        aiMessageInput.value = transcript;
        // Directly call the sendAiMessageHandler function
        if (typeof window.sendAiMessageHandler === 'function') {
          window.sendAiMessageHandler();
        }
        return;
      }
    }
    
    // Default action - open AI assistant with the message
    const aiAssistantBtn = document.getElementById('aiAssistantBtn');
    if (aiAssistantBtn) {
      aiAssistantBtn.click();
      
      // Wait a bit for the modal to open, then send the message
      setTimeout(() => {
        const aiMessageInput = document.getElementById('aiMessageInput');
        const sendAiMessage = document.getElementById('sendAiMessage');
        
        if (aiMessageInput && sendAiMessage) {
          aiMessageInput.value = transcript;
          // Directly call the sendAiMessageHandler function
          if (typeof window.sendAiMessageHandler === 'function') {
            window.sendAiMessageHandler();
          }
        }
      }, 500);
    }
  }
  
  // Start listening automatically when the page loads
  document.addEventListener('DOMContentLoaded', function() {
    // Don't start listening automatically, wait for user activation
    
    // Add keyboard shortcut to toggle voice recognition (Ctrl+Shift+V)
    document.addEventListener('keydown', function(e) {
      if (e.ctrlKey && e.shiftKey && e.key === 'V') {
        e.preventDefault();
        if (isListening) {
          stopListening();
          console.log('Voice recognition disabled');
        } else {
          startListening();
          console.log('Voice recognition enabled');
        }
      }
    });
    
    console.log('Voice recognition ready. Press Ctrl+Shift+V to toggle.');
  });
  
  // Expose functions to global scope
  window.startVoiceRecognition = startListening;
  window.stopVoiceRecognition = stopListening;
})();