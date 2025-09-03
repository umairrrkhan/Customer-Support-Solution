document.addEventListener('DOMContentLoaded', function() {
  const issueForm = document.getElementById('issue-form');
  console.log('DOMContentLoaded event fired. issueForm element:', issueForm);
  if (!issueForm) {
    console.error('Issue form element not found');
    return;
  }
  
  const autoFillConfirmation = document.getElementById('auto-fill-confirmation');
  const autoFillName = document.getElementById('auto-fill-name');
  const confirmAutoFill = document.getElementById('confirm-auto-fill');
  const cancelAutoFill = document.getElementById('cancel-auto-fill');
  
  let autoFillData = null;
  
  // Function to read URL parameters and auto-fill form
  function autoFillFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    const formData = {};
    for (const [key, value] of urlParams) {
      formData[key] = value;
    }
    
    // Map URL parameter names to form field IDs
    const fieldMapping = {
      'name': 'full-name',
      'phone': 'phone-number',
      'pin': 'pin-code',
      'state': 'state',
      'model': 'tv-model',
      'purchaseDate': 'purchase-date',
      'father': 'father-name',
      'description': 'issue-description',
      'category': 'issue-category'
    };
    
    for (const [param, value] of Object.entries(formData)) {
      const fieldId = fieldMapping[param];
      if (fieldId) {
        const field = document.getElementById(fieldId);
        if (field) {
          // Special handling for select fields
          if (field.tagName === 'SELECT') {
            const option = Array.from(field.options).find(opt => opt.text === value || opt.value === value);
            if (option) {
              field.value = option.value;
            }
          } else {
            field.value = value;
          }
        }
      }
    }
  }
  
  // Call the auto-fill function on page load
  autoFillFromURL();
  
  // Add event listeners for quick issue selection buttons
  document.querySelectorAll('[data-issue]').forEach(button => {
    button.addEventListener('click', function() {
      const issueDescription = this.getAttribute('data-issue');
      const issueDescriptionField = document.getElementById('issue-description');
      if (issueDescriptionField) {
        issueDescriptionField.value = issueDescription;
      }
      
      // Auto-select a relevant category if not already selected
      const issueCategoryField = document.getElementById('issue-category');
      if (issueCategoryField && !issueCategoryField.value) {
        let categoryToSelect = 'Other'; // Default
        if (issueDescription.includes('turning on')) {
          categoryToSelect = 'Other';
        } else if (issueDescription.includes('sound')) {
          categoryToSelect = 'Audio Problems';
        } else if (issueDescription.includes('remote')) {
          categoryToSelect = 'Remote Control';
        } else if (issueDescription.includes('buffering')) {
          categoryToSelect = 'Streaming Issues';
        } else if (issueDescription.includes('app')) {
          categoryToSelect = 'Software Bug';
        }
        
        issueCategoryField.value = categoryToSelect;
      }
    });
  });
  
  // Add event listener for purchase date to calculate warranty status
  document.getElementById('purchase-date').addEventListener('change', function() {
    const purchaseDate = this.value;
    const warrantyStatusDiv = document.getElementById('warranty-status');
    
    if (purchaseDate) {
      const purchaseDateTime = new Date(purchaseDate).getTime();
      const currentDateTime = new Date().getTime();
      const oneYearInMs = 365 * 24 * 60 * 60 * 1000; // 1 year in milliseconds
      
      // Check if purchaseDate is valid
      if (isNaN(new Date(purchaseDate).getTime())) {
        warrantyStatusDiv.innerHTML = '<span class="text-red-600 font-semibold">Invalid Date</span>';
      } else if (currentDateTime - purchaseDateTime > oneYearInMs) {
        warrantyStatusDiv.innerHTML = '<span class="text-red-600 font-semibold">Out of Warranty</span>';
      } else {
        warrantyStatusDiv.innerHTML = '<span class="text-green-600 font-semibold">In Warranty</span>';
      }
    } else {
      warrantyStatusDiv.innerHTML = '';
    }
  });
  
  // Check for existing user data when name or phone number is entered
  document.getElementById('full-name').addEventListener('blur', checkForExistingData);
  document.getElementById('phone-number').addEventListener('blur', checkForExistingData);
  
  // Handle auto-fill confirmation
  confirmAutoFill.addEventListener('click', function() {
    if (autoFillData) {
      fillFormWithExistingData(autoFillData);
      autoFillConfirmation.classList.add('hidden');
    }
  });
  
  // Handle cancel auto-fill
  cancelAutoFill.addEventListener('click', function() {
    autoFillConfirmation.classList.add('hidden');
  });
  
  // Function to check for existing data
  function checkForExistingData() {
    const fullName = document.getElementById('full-name').value.trim();
    const phoneNumber = document.getElementById('phone-number').value.trim();
    
    // Only check if both fields have values
    if (fullName && phoneNumber) {
      try {
        const supportData = JSON.parse(localStorage.getItem('supportData')) || { tickets: [] };
        const existingTicket = supportData.tickets.find(ticket => 
          ticket.fullName === fullName && ticket.phoneNumber === phoneNumber
        );
        
        if (existingTicket) {
          autoFillData = existingTicket;
          autoFillName.textContent = existingTicket.fullName;
          autoFillConfirmation.classList.remove('hidden');
        }
      } catch (error) {
        console.error('Error checking for existing data:', error);
      }
    }
  }
  
  // Function to fill form with existing data
  function fillFormWithExistingData(data) {
    document.getElementById('full-name').value = data.fullName || '';
    document.getElementById('phone-number').value = data.phoneNumber || '';
    document.getElementById('pin-code').value = data.pinCode || '';
    document.getElementById('state').value = data.state || '';
    document.getElementById('tv-model').value = data.tvModel || '';
    document.getElementById('purchase-date').value = data.purchaseDate || '';
    document.getElementById('father-name').value = data.fatherName || '';
    
    // Issue description and category are not auto-filled as they might be different for each report
  }
  
  // Function to save user data to localStorage for future auto-fill
  function saveUserDataForAutoFill(formData) {
    try {
      // Save user data with a key based on phone number for uniqueness
      const userKey = `userData_${formData.phoneNumber}`;
      const userData = {
        fullName: formData.fullName,
        phoneNumber: formData.phoneNumber,
        pinCode: formData.pinCode,
        state: formData.state,
        tvModel: formData.tvModel,
        purchaseDate: formData.purchaseDate,
        fatherName: formData.fatherName
      };
      localStorage.setItem(userKey, JSON.stringify(userData));
      console.log('User data saved for auto-fill:', userData);
    } catch (error) {
      console.error('Error saving user data for auto-fill:', error);
    }
  }
  
  // Form validation function
  function validateForm(formData) {
    const errors = [];
    
    // Validate required fields
    if (!formData.fullName || formData.fullName.trim() === '') {
      errors.push('Full Name is required');
    }
    
    if (!formData.phoneNumber || formData.phoneNumber.trim() === '') {
      errors.push('Phone Number is required');
    } else if (!/^[+]?[0-9\s\-\(\)]+$/.test(formData.phoneNumber)) {
      errors.push('Phone Number format is invalid');
    }
    
    if (!formData.pinCode || formData.pinCode.trim() === '') {
      errors.push('PIN Code is required');
    } else if (!/^[0-9]{6}$/.test(formData.pinCode)) {
      errors.push('PIN Code must be 6 digits');
    }
    
    if (!formData.state || formData.state.trim() === '') {
      errors.push('State is required');
    }
    
    if (!formData.tvModel || formData.tvModel.trim() === '') {
      errors.push('TV Model ID is required');
    }
    
    if (!formData.purchaseDate || formData.purchaseDate.trim() === '') {
      errors.push('Purchase Date is required');
    }
    
    if (!formData.fatherName || formData.fatherName.trim() === '') {
      errors.push('Father\'s Name is required');
    }
    
    if (!formData.issueDescription || formData.issueDescription.trim() === '') {
      errors.push('Issue Description is required');
    }
    
    if (!formData.issueCategory || formData.issueCategory === 'Select issue category') {
      errors.push('Issue Category is required');
    }
    
    return errors;
  }
  
  // Function to display error messages
  function displayErrors(errors) {
    // Remove any existing error messages
    const existingErrors = document.querySelectorAll('.error-message');
    existingErrors.forEach(error => error.remove());
    
    // Create error container
    const errorContainer = document.createElement('div');
    errorContainer.className = 'error-message bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4';
    errorContainer.innerHTML = '<strong>Please correct the following errors:</strong>';
    
    // Create error list
    const errorList = document.createElement('ul');
    errorList.className = 'list-disc pl-5 mt-2';
    
    errors.forEach(error => {
      const errorItem = document.createElement('li');
      errorItem.textContent = error;
      errorList.appendChild(errorItem);
    });
    
    errorContainer.appendChild(errorList);
    
    // Insert error container before the form
    issueForm.parentNode.insertBefore(errorContainer, issueForm);
    
    // Scroll to errors
    errorContainer.scrollIntoView({ behavior: 'smooth' });
  }
  
  // Function to assign a technician based on issue category
  function assignTechnician(issueCategory) {
    const technicians = {
      'Streaming Issues': { name: 'Alex Johnson', phone: '+91 98765 43211', eta: '2-4 hours' },
      'Audio Problems': { name: 'Sam Wilson', phone: '+91 98765 43212', eta: '4-6 hours' },
      'Display Issues': { name: 'Taylor Reed', phone: '+91 98765 43213', eta: '6-8 hours' },
      'Remote Control': { name: 'Jordan Lee', phone: '+91 98765 43214', eta: '1-2 hours' },
      'Connectivity': { name: 'Casey Smith', phone: '+91 98765 43215', eta: '3-5 hours' },
      'Software Bug': { name: 'Riley Brown', phone: '+91 98765 43216', eta: '8-12 hours' },
      'Other': { name: 'Morgan Davies', phone: '+91 98765 43217', eta: '12-24 hours' }
    };
    
    return technicians[issueCategory] || technicians['Other'];
  }
  
  issueForm.addEventListener('submit', function(e) {
    e.preventDefault();
    console.log('Issue form submitted');
    
    // Clear previous error messages
    const existingErrors = document.querySelectorAll('.error-message');
    existingErrors.forEach(error => error.remove());
    
    const formData = {
      fullName: document.getElementById('full-name').value,
      phoneNumber: document.getElementById('phone-number').value,
      pinCode: document.getElementById('pin-code').value,
      state: document.getElementById('state').value,
      tvModel: document.getElementById('tv-model').value,
      purchaseDate: document.getElementById('purchase-date').value,
      fatherName: document.getElementById('father-name').value,
      issueDescription: document.getElementById('issue-description').value,
      issueCategory: document.getElementById('issue-category').value
    };
    
    // Validate form data
    const errors = validateForm(formData);
    
    if (errors.length > 0) {
      displayErrors(errors);
      return;
    }
    
    let supportData = JSON.parse(localStorage.getItem('supportData')) || { tickets: [], nextTicketId: 1001 };
    const ticketId = 'NT-' + supportData.nextTicketId;
    supportData.nextTicketId++;
    
    // Assign technician based on issue category
    const assignedTechnician = assignTechnician(formData.issueCategory);
    
    const ticketData = {
      id: ticketId,
      timestamp: new Date().toISOString(),
      status: 'Open',
      technician: assignedTechnician,
      ...formData
    };
    
    supportData.tickets.push(ticketData);
    localStorage.setItem('supportData', JSON.stringify(supportData));
    
    // Save user data for future auto-fill
    saveUserDataForAutoFill(formData);
    
    console.log('Issue reported and saved:', ticketData);
    
    // Populate the ticket confirmation section
    document.getElementById('ticket-id').textContent = ticketId;
    // Set status in the confirmation section
    const statusElement = document.getElementById('ticket-status');
    statusElement.textContent = ticketData.status || 'Open';
    // Set status class based on status
    if (ticketData.status === 'Closed') {
        statusElement.classList.remove('status-open');
        statusElement.classList.add('status-closed');
    } else {
        statusElement.classList.remove('status-closed');
        statusElement.classList.add('status-open');
    }
    // Set name in the confirmation section
    document.getElementById('ticket-name').textContent = ticketData.fullName || '';
    // Set issue description in the confirmation section
    document.getElementById('ticket-issue').textContent = ticketData.issueDescription || '';
    
    // Set warranty status in the confirmation section
    const purchaseDate = new Date(ticketData.purchaseDate);
    const currentDate = new Date();
    const oneYearInMs = 365 * 24 * 60 * 60 * 1000; // 1 year in milliseconds
    const warrantyStatusElement = document.getElementById('ticket-warranty');
    
    // Check if purchaseDate is valid
    if (isNaN(purchaseDate.getTime())) {
        warrantyStatusElement.textContent = 'Invalid Date';
        warrantyStatusElement.classList.remove('warranty-in', 'warranty-out');
    } else if (currentDate - purchaseDate > oneYearInMs) {
        warrantyStatusElement.textContent = 'Out of Warranty';
        warrantyStatusElement.classList.remove('warranty-in');
        warrantyStatusElement.classList.add('warranty-out');
    } else {
        warrantyStatusElement.textContent = 'In Warranty';
        warrantyStatusElement.classList.remove('warranty-out');
        warrantyStatusElement.classList.add('warranty-in');
    }
    
    // Set technician details in the confirmation section
    document.getElementById('ticket-technician').textContent = `${assignedTechnician.name} - ${assignedTechnician.phone}`;
    document.getElementById('ticket-eta').textContent = assignedTechnician.eta;
    
    // Show the ticket confirmation section
    const ticketConfirmation = document.getElementById('ticket-confirmation');
    ticketConfirmation.classList.remove('hidden');
    
    // Scroll to the ticket confirmation section
    ticketConfirmation.scrollIntoView({ behavior: 'smooth' });
    
    // Reset form 
    issueForm.reset();
    autoFillData = null;
    autoFillConfirmation.classList.add('hidden');
    
    // Beyond just storing data - simulate additional processing
    processTicketBeyondStorage(ticketData);
  });
  
  // Function to simulate going beyond just storing data
  function processTicketBeyondStorage(ticketData) {
    // In a real application, this could:
    // - Send a notification to support staff
    // - Trigger an automated response email
    // - Update a CRM system
    // - Log the issue in an analytics system
    // - Queue for follow-up
    
    console.log('Processing ticket beyond storage:', ticketData);
    
    // Simulate sending to a support queue
    setTimeout(() => {
      console.log(`Ticket ${ticketData.id} has been added to the support queue and assigned priority level.`);
      
      // Simulate sending a confirmation to user (in a real app, this would be an email/SMS)
      console.log(`Confirmation message sent to ${ticketData.fullName} at ${ticketData.phoneNumber}`);
    }, 1000);
  }
});