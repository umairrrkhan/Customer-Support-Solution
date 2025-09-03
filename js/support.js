// Support system for handling issue reports and saving to localStorage (simulating JSON file storage)
class SupportSystem {
  constructor() {
    this.initializeDataStorage();
  }
  
  // Initialize the data storage if it doesn't exist
  initializeDataStorage() {
    try {
      // Check if support data exists in localStorage
      if (!localStorage.getItem('supportData')) {
        // Initialize with default data
        const defaultData = {
          tickets: [],
          nextTicketId: 1001
        };
        localStorage.setItem('supportData', JSON.stringify(defaultData));
      }
      console.log('Support system initialized');
    } catch (error) {
      console.error('Error initializing support system:', error);
    }
  }
  
  // Generate a new ticket ID
  generateTicketId() {
    try {
      const supportData = JSON.parse(localStorage.getItem('supportData')) || { nextTicketId: 1001 };
      const ticketId = `NT-${supportData.nextTicketId}`;
      supportData.nextTicketId++;
      localStorage.setItem('supportData', JSON.stringify(supportData));
      return ticketId;
    } catch (error) {
      console.error('Error generating ticket ID:', error);
      // Fallback to random ID
      return `NT-${Math.floor(1000 + Math.random() * 9000)}`;
    }
  }
  
  // Save issue report to localStorage (simulating JSON file storage)
  saveIssueReport(reportData) {
    try {
      // Get current data
      let supportData = JSON.parse(localStorage.getItem('supportData')) || { tickets: [], nextTicketId: 1001 };
      
      // Generate ticket ID
      const ticketId = this.generateTicketId();
      
      // Create ticket data
      const ticketData = {
        id: ticketId,
        timestamp: new Date().toISOString(),
        status: 'Open',
        ...reportData
      };
      
      // Add to tickets array
      supportData.tickets.push(ticketData);
      
      // Save back to localStorage
      localStorage.setItem('supportData', JSON.stringify(supportData));
      
      console.log('Issue report saved:', ticketData);
      
      // Return the ticket ID
      return {
        success: true,
        ticketId: ticketId
      };
    } catch (error) {
      console.error('Error saving issue report:', error);
      return {
        success: false,
        error: 'Failed to save issue report'
      };
    }
  }
  
  // Get ticket information by ID
  getTicketInfo(ticketId) {
    try {
      // Get current data
      const supportData = JSON.parse(localStorage.getItem('supportData')) || { tickets: [] };
      
      // Find the ticket with the matching ID
      const ticket = supportData.tickets.find(t => t.id === ticketId);
      
      if (ticket) {
        return {
          success: true,
          ticket: ticket
        };
      } else {
        return {
          success: false,
          error: 'Ticket not found'
        };
      }
    } catch (error) {
      console.error('Error retrieving ticket info:', error);
      return {
        success: false,
        error: 'Failed to retrieve ticket information'
      };
    }
  }
  
  // Get all tickets
  getAllTickets() {
    try {
      const supportData = JSON.parse(localStorage.getItem('supportData')) || { tickets: [] };
      return {
        success: true,
        tickets: supportData.tickets
      };
    } catch (error) {
      console.error('Error retrieving tickets:', error);
      return {
        success: false,
        error: 'Failed to retrieve tickets'
      };
    }
  }
  
  // Voice command handler for support functions
  handleVoiceCommand(command) {
    const lowerCommand = command.toLowerCase();
    
    if (lowerCommand.includes('check ticket') || lowerCommand.includes('ticket status')) {
      // Extract ticket ID from command
      const ticketIdMatch = command.match(/NT-\d+/i);
      if (ticketIdMatch) {
        const ticketId = ticketIdMatch[0].toUpperCase();
        return this.getTicketInfo(ticketId);
      } else {
        return { success: false, error: 'Please provide a ticket ID (e.g., NT-1001)' };
      }
    }
    
    if (lowerCommand.includes('list tickets') || lowerCommand.includes('my tickets')) {
      return this.getAllTickets();
    }
    
    return { success: false, error: 'Command not recognized' };
  }
}

// Initialize the support system when the page loads
document.addEventListener('DOMContentLoaded', function() {
  window.supportSystem = new SupportSystem();
  
  // Expose functions to global scope for use in HTML
  window.generateTicketId = function() {
    return window.supportSystem.generateTicketId();
  };
  
  window.saveIssueReport = function(reportData) {
    return window.supportSystem.saveIssueReport(reportData);
  };
  
  window.getTicketInfo = function(ticketId) {
    return window.supportSystem.getTicketInfo(ticketId);
  };
  
  window.getAllTickets = function() {
    return window.supportSystem.getAllTickets();
  };
  
  // Handle voice commands for support
  window.handleSupportVoiceCommand = function(command) {
    return window.supportSystem.handleVoiceCommand(command);
  };
});