// Banking App JavaScript

// Mock User Data
const userData = {
  email: "patrick.bongo@americanheritage.com",
  phone: "+1-555-0123",
  password: "SecurePass123!",
  fullName: "Patrick Bongo",
  accounts: [
    {
      id: "inheritance999",
      name: "Inheritance Trust Account",
      balance: 50000000.00,
      accountNumber: "****9999",
      type: "inheritance"
    },
    {
      id: "checking123",
      name: "Checking Account",
      balance: 750543.87,
      accountNumber: "****4567",
      type: "checking"
    },
    {
      id: "savings456",
      name: "Savings Account",
      balance: 157500.52,
      accountNumber: "****7890",
      type: "savings"
    },
    {
      id: "credit789",
      name: "Credit Card",
      balance: -350.45,
      accountNumber: "****1234",
      limit: 5000,
      type: "credit"
    }
  ],
  transactions: [
    {
      id: "tx000",
      date: "2025-07-25",
      description: "Estate Settlement - Inheritance Deposit",
      amount: 50000000.00,
      account: "inheritance999",
      category: "Inheritance"
    },
    {
      id: "tx001",
      date: "2025-07-24",
      description: "Grocery Store",
      amount: -85.43,
      account: "checking123",
      category: "Shopping"
    },
    {
      id: "tx002",
      date: "2025-07-23",
      description: "Restaurant",
      amount: -32.50,
      account: "credit789",
      category: "Food"
    },
    {
      id: "tx003",
      date: "2025-07-20",
      description: "Salary Deposit",
      amount: 3250.00,
      account: "checking123",
      category: "Income"
    },
    {
      id: "tx004",
      date: "2025-07-15",
      description: "Transfer to Savings",
      amount: -500.00,
      account: "checking123",
      category: "Transfer"
    },
    {
      id: "tx005",
      date: "2025-07-15",
      description: "Transfer from Checking",
      amount: 500.00,
      account: "savings456",
      category: "Transfer"
    },
    {
      id: "tx006",
      date: "2025-07-01",
      description: "Rent Payment",
      amount: -1200.00,
      account: "checking123",
      category: "Housing"
    }
  ],
  beneficiaries: []
};

// App State
const appState = {
  currentScreen: "login-screen",
  isAuthenticated: false,
  currentUser: null,
  filteredTransactions: [],
  editingBeneficiary: null
};

// DOM Elements
document.addEventListener('DOMContentLoaded', () => {
  console.log("DOM fully loaded");
  
  // Login Elements
  const loginForm = document.getElementById('login-form');
  
  // Navigation Elements
  const navItems = document.querySelectorAll('.nav-item');
  const transferBtn = document.getElementById('transfer-btn');
  const historyBtn = document.getElementById('view-all-transactions');
  const transferBackBtn = document.getElementById('transfer-back');
  const historyBackBtn = document.getElementById('history-back');
  
  // Beneficiary Elements
  const beneficiariesBackBtn = document.getElementById('beneficiaries-back');
  const addBeneficiaryBtn = document.getElementById('add-beneficiary-btn');
  const addFirstBeneficiaryBtn = document.getElementById('add-first-beneficiary');
  const beneficiaryFormBackBtn = document.getElementById('beneficiary-form-back');
  const cancelBeneficiaryBtn = document.getElementById('cancel-beneficiary');
  const beneficiaryForm = document.getElementById('beneficiary-form');
  
  // Transfer Elements
  const transferForm = document.getElementById('transfer-form');
  
  // Initialize App
  initApp();
  
  // Event Listeners
  if (loginForm) {
    console.log("Login form found, adding event listener");
    loginForm.addEventListener('submit', function(e) {
      console.log("Login form submitted");
      handleLogin(e);
    });
  } else {
    console.log("Login form not found");
  }
  
  if (navItems) {
    navItems.forEach(item => {
      item.addEventListener('click', handleNavigation);
    });
  }
  
  if (transferBtn) {
    transferBtn.addEventListener('click', () => navigateToScreen('transfer-screen'));
  }
  
  if (historyBtn) {
    historyBtn.addEventListener('click', () => navigateToScreen('history-screen'));
  }
  
  if (transferBackBtn) {
    transferBackBtn.addEventListener('click', () => navigateToScreen('dashboard-screen'));
  }
  
  if (historyBackBtn) {
    historyBackBtn.addEventListener('click', () => navigateToScreen('dashboard-screen'));
  }
  
  // Beneficiary event listeners
  if (beneficiariesBackBtn) {
    beneficiariesBackBtn.addEventListener('click', () => navigateToScreen('dashboard-screen'));
  }
  
  if (addBeneficiaryBtn) {
    addBeneficiaryBtn.addEventListener('click', () => {
      appState.editingBeneficiary = null;
      navigateToScreen('beneficiary-form-screen');
    });
  }
  
  if (addFirstBeneficiaryBtn) {
    addFirstBeneficiaryBtn.addEventListener('click', () => {
      appState.editingBeneficiary = null;
      navigateToScreen('beneficiary-form-screen');
    });
  }
  
  if (beneficiaryFormBackBtn) {
    beneficiaryFormBackBtn.addEventListener('click', () => navigateToScreen('beneficiaries-screen'));
  }
  
  if (cancelBeneficiaryBtn) {
    cancelBeneficiaryBtn.addEventListener('click', () => navigateToScreen('beneficiaries-screen'));
  }
  
  if (beneficiaryForm) {
    beneficiaryForm.addEventListener('submit', handleBeneficiarySubmit);
  }
  
  if (transferForm) {
    console.log("Transfer form found, adding event listener");
    transferForm.addEventListener('submit', function(e) {
      console.log("Transfer form submitted");
      handleTransfer(e);
    });
    
    // Add a visible submit button to the transfer form
    const submitBtn = document.createElement('button');
    submitBtn.type = 'submit';
    submitBtn.className = 'btn btn-primary';
    submitBtn.style.width = '100%';
    submitBtn.style.marginTop = '1rem';
    submitBtn.style.padding = '1rem';
    submitBtn.style.fontSize = '1.1rem';
    submitBtn.style.fontWeight = 'bold';
    submitBtn.textContent = 'Transfer Money';
    transferForm.appendChild(submitBtn);
  }
  
  // Add event listeners for history filters
  const accountFilter = document.getElementById('account-filter');
  const dateFilter = document.getElementById('date-filter');
  const searchInput = document.getElementById('transaction-search');
  
  if (accountFilter) {
    accountFilter.addEventListener('change', filterTransactions);
  }
  
  if (dateFilter) {
    dateFilter.addEventListener('change', filterTransactions);
  }
  
  if (searchInput) {
    searchInput.addEventListener('input', filterTransactions);
  }
});

// Initialize App
function initApp() {
  console.log("Initializing app");
  // Check if user is already logged in (for demo purposes)
  const savedUser = localStorage.getItem('bankingAppUser');
  if (savedUser) {
    appState.isAuthenticated = true;
    appState.currentUser = JSON.parse(savedUser);
    navigateToScreen('dashboard-screen');
    updateUI();
  }
}

// Handle Login
function handleLogin(e) {
  e.preventDefault();
  console.log("Handling login");
  
  const email = document.getElementById('email').value;
  const phone = document.getElementById('phone').value;
  const password = document.getElementById('password').value;
  const rememberMe = document.getElementById('remember').checked;
  
  console.log(`Login attempt: ${email} / ${phone} / ${password}`);
  
  // Enhanced validation
  if (!email || !phone || !password) {
    showNotification('Please fill in all required fields', 'error');
    return;
  }
  
  if (!validateEmail(email)) {
    showNotification('Please enter a valid email address', 'error');
    return;
  }
  
  if (!validatePhone(phone)) {
    showNotification('Please enter a valid phone number', 'error');
    return;
  }
  
  // Simulate automated response system
  showNotification('Verifying credentials...', 'info');
  
  setTimeout(() => {
    // Check credentials (in a real app, this would be an API call)
    if (email === userData.email && phone === userData.phone && password === userData.password) {
      console.log("Login successful");
      appState.isAuthenticated = true;
      appState.currentUser = userData;
      
      // Save to localStorage if remember me is checked
      if (rememberMe) {
        localStorage.setItem('bankingAppUser', JSON.stringify(userData));
      }
      
      showNotification('Login successful! Welcome to American Heritage Bank', 'success');
      
      // Force display change for login screen
      document.getElementById('login-screen').style.display = 'none';
      
      setTimeout(() => {
        navigateToScreen('dashboard-screen');
        updateUI();
      }, 1500);
    } else {
      console.log("Login failed");
      showNotification('Invalid credentials. Please check your email, phone, and password.', 'error');
    }
  }, 2000);
}

// Email validation
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Phone validation
function validatePhone(phone) {
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
  return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
}

// Notification system for automated responses
function showNotification(message, type = 'info') {
  // Remove existing notification
  const existingNotification = document.querySelector('.notification-banner');
  if (existingNotification) {
    existingNotification.remove();
  }
  
  // Create new notification
  const notification = document.createElement('div');
  notification.className = `notification-banner ${type}`;
  notification.innerHTML = `
    <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-triangle' : 'fa-info-circle'}"></i>
    <span>${message}</span>
  `;
  
  document.body.appendChild(notification);
  
  // Show notification
  setTimeout(() => {
    notification.classList.add('show');
  }, 100);
  
  // Hide notification after 4 seconds
  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => {
      if (notification.parentNode) {
        notification.remove();
      }
    }, 300);
  }, 4000);
}

// Handle Navigation
function handleNavigation(e) {
  const targetScreen = e.currentTarget.dataset.screen;
  if (targetScreen) {
    navigateToScreen(targetScreen);
    
    // Update active nav item
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.remove('active');
    });
    e.currentTarget.classList.add('active');
  }
}

// Navigate to Screen
function navigateToScreen(screenId) {
  console.log(`Navigating to screen: ${screenId}`);
  
  // Hide all screens
  const screens = document.querySelectorAll('.screen');
  screens.forEach(screen => {
    screen.style.display = 'none';
    screen.classList.remove('active');
  });
  
  // Show target screen
  const targetScreen = document.getElementById(screenId);
  if (targetScreen) {
    console.log(`Found target screen: ${screenId}`);
    targetScreen.style.display = 'block';
    targetScreen.classList.add('active');
    appState.currentScreen = screenId;
    
    // Update UI based on screen
    if (screenId === 'dashboard-screen') {
      updateDashboard();
    } else if (screenId === 'transfer-screen') {
      updateTransferScreen();
    } else if (screenId === 'history-screen') {
      updateHistoryScreen();
    } else if (screenId === 'beneficiaries-screen') {
      updateBeneficiariesScreen();
    } else if (screenId === 'beneficiary-form-screen') {
      updateBeneficiaryFormScreen();
    }
    
    // Update active nav item
    document.querySelectorAll('.nav-item').forEach(item => {
      if (item.dataset.screen === screenId) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
  } else {
    console.error(`Screen not found: ${screenId}`);
  }
}

// Update UI
function updateUI() {
  if (appState.isAuthenticated) {
    console.log("Updating UI for authenticated user");
    
    // Update user info
    const userNameElement = document.querySelector('.user-name');
    if (userNameElement) {
      userNameElement.textContent = appState.currentUser.fullName;
    }
    
    // Update screens based on current screen
    if (appState.currentScreen === 'dashboard-screen') {
      updateDashboard();
    } else if (appState.currentScreen === 'transfer-screen') {
      updateTransferScreen();
    } else if (appState.currentScreen === 'history-screen') {
      updateHistoryScreen();
    }
  }
}

// Update Dashboard
function updateDashboard() {
  if (!appState.isAuthenticated) return;
  console.log("Updating dashboard");
  
  // Update account balances - simplified approach
  const accountCards = document.querySelectorAll('.account-card');
  
  accountCards.forEach((card, index) => {
    if (index < appState.currentUser.accounts.length) {
      const account = appState.currentUser.accounts[index];
      const balanceElement = card.querySelector('.balance-amount');
      if (balanceElement) {
        balanceElement.textContent = formatCurrency(account.balance);
      }
    }
  });
  
  // Update recent transactions
  const recentTransactions = appState.currentUser.transactions.slice(0, 3);
  const transactionsList = document.querySelector('.transactions-list');
  
  if (transactionsList) {
    transactionsList.innerHTML = '';
    
    recentTransactions.forEach(transaction => {
      const transactionItem = createTransactionElement(transaction);
      transactionsList.appendChild(transactionItem);
    });
  }
}

// Update Transfer Screen
function updateTransferScreen() {
  if (!appState.isAuthenticated) return;
  console.log("Updating transfer screen");
  
  // Update account options in dropdowns
  const fromAccountSelect = document.getElementById('from-account');
  const toAccountSelect = document.getElementById('to-account');
  
  if (fromAccountSelect && toAccountSelect) {
    // Clear existing options
    fromAccountSelect.innerHTML = '';
    toAccountSelect.innerHTML = '';
    
    // Add options for from account (all accounts can send money)
    appState.currentUser.accounts.forEach(account => {
      const option = document.createElement('option');
      option.value = account.id;
      option.textContent = `${account.name} (${account.accountNumber}) - ${formatCurrency(account.balance)}`;
      fromAccountSelect.appendChild(option);
    });
    
    // Add options for to account
    appState.currentUser.accounts.forEach(account => {
      const option = document.createElement('option');
      option.value = account.id;
      option.textContent = `${account.name} (${account.accountNumber})`;
      toAccountSelect.appendChild(option);
    });
    
    // Add "Other Account" option
    const otherOption = document.createElement('option');
    otherOption.value = 'other';
    otherOption.textContent = 'Other Account';
    toAccountSelect.appendChild(otherOption);
  }
}

// Update History Screen
function updateHistoryScreen() {
  if (!appState.isAuthenticated) return;
  console.log("Updating history screen");
  
  // Update account filter options
  const accountFilter = document.getElementById('account-filter');
  
  if (accountFilter) {
    // Clear existing options
    accountFilter.innerHTML = '';
    
    // Add "All Accounts" option
    const allOption = document.createElement('option');
    allOption.value = 'all';
    allOption.textContent = 'All Accounts';
    accountFilter.appendChild(allOption);
    
    // Add options for each account
    appState.currentUser.accounts.forEach(account => {
      const option = document.createElement('option');
      option.value = account.id;
      option.textContent = account.name;
      accountFilter.appendChild(option);
    });
  }
  
  // Filter transactions
  filterTransactions();
}

// Handle Transfer
function handleTransfer(e) {
  e.preventDefault();
  console.log("Handling transfer");
  
  const fromAccountId = document.getElementById('from-account').value;
  const toAccountId = document.getElementById('to-account').value;
  const amount = parseFloat(document.getElementById('transfer-amount').value);
  const description = document.getElementById('transfer-description').value || 'Transfer';
  
  // Enhanced validation with automated responses
  if (!fromAccountId || !toAccountId) {
    showNotification('Please select both source and destination accounts', 'error');
    return;
  }
  
  if (!amount || amount <= 0) {
    showNotification('Please enter a valid transfer amount', 'error');
    return;
  }
  
  if (fromAccountId === toAccountId) {
    showNotification('Cannot transfer to the same account', 'error');
    return;
  }
  
  // Daily transfer limit check
  if (amount > 100000) {
    showNotification('Transfer amount exceeds daily limit of $100,000', 'error');
    return;
  }
  
  // Find accounts
  const fromAccount = appState.currentUser.accounts.find(acc => acc.id === fromAccountId);
  
  // Check sufficient funds
  if (fromAccount.balance < amount) {
    showNotification(`Insufficient funds. Available balance: ${formatCurrency(fromAccount.balance)}`, 'error');
    return;
  }
  
  // Show processing notification
  showNotification('Processing secure transfer...', 'info');
  
  // Simulate processing time for security
  setTimeout(() => {
    // Process transfer
    // Deduct from source account
    fromAccount.balance -= amount;
    
    // Add to destination account if it's not external
    if (toAccountId !== 'other' && toAccountId !== 'wire') {
      const toAccount = appState.currentUser.accounts.find(acc => acc.id === toAccountId);
      if (toAccount) {
        toAccount.balance += amount;
        
        // Add transaction to history for destination account
        const toTransaction = {
          id: `tx${Date.now() + 1}`,
          date: new Date().toISOString().split('T')[0],
          description: `${description} from ${fromAccount.name}`,
          amount: amount,
          account: toAccountId,
          category: 'Transfer'
        };
        
        appState.currentUser.transactions.unshift(toTransaction);
      }
    }
    
    // Add transaction to history for source account
    let destinationName = 'External Account';
    if (toAccountId === 'wire') {
      destinationName = 'International Wire Transfer';
    } else if (toAccountId !== 'other') {
      const toAccount = appState.currentUser.accounts.find(acc => acc.id === toAccountId);
      if (toAccount) {
        destinationName = toAccount.name;
      }
    }
    
    const fromTransaction = {
      id: `tx${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      description: `${description} to ${destinationName}`,
      amount: -amount,
      account: fromAccountId,
      category: 'Transfer'
    };
    
    appState.currentUser.transactions.unshift(fromTransaction);
    
    // Update localStorage if needed
    if (localStorage.getItem('bankingAppUser')) {
      localStorage.setItem('bankingAppUser', JSON.stringify(appState.currentUser));
    }
    
    // Show success message with details
    showNotification(`Transfer successful! ${formatCurrency(amount)} sent to ${destinationName}`, 'success');
    
    // Reset form
    document.getElementById('transfer-form').reset();
    
    // Navigate back to dashboard after a delay
    setTimeout(() => {
      navigateToScreen('dashboard-screen');
    }, 2000);
    
  }, 2500); // 2.5 second processing simulation
}

// Filter Transactions
function filterTransactions() {
  if (!appState.isAuthenticated) return;
  
  const accountFilter = document.getElementById('account-filter');
  const dateFilter = document.getElementById('date-filter');
  const searchInput = document.getElementById('transaction-search');
  
  if (!accountFilter || !dateFilter || !searchInput) return;
  
  const accountId = accountFilter.value;
  const dateRange = parseInt(dateFilter.value) || 0;
  const searchTerm = searchInput.value.toLowerCase();
  
  console.log(`Filtering transactions: account=${accountId}, dateRange=${dateRange}, search=${searchTerm}`);
  
  // Filter by account
  let filtered = appState.currentUser.transactions;
  if (accountId !== 'all') {
    filtered = filtered.filter(tx => tx.account === accountId);
  }
  
  // Filter by date
  if (dateRange) {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - dateRange);
    filtered = filtered.filter(tx => new Date(tx.date) >= cutoffDate);
  }
  
  // Filter by search term
  if (searchTerm) {
    filtered = filtered.filter(tx => 
      tx.description.toLowerCase().includes(searchTerm) || 
      tx.category.toLowerCase().includes(searchTerm)
    );
  }
  
  // Update filtered transactions
  appState.filteredTransactions = filtered;
  
  // Update UI
  const transactionsContainer = document.querySelector('.transactions-container');
  
  if (transactionsContainer) {
    transactionsContainer.innerHTML = '';
    
    if (filtered.length === 0) {
      transactionsContainer.innerHTML = '<p class="no-transactions">No transactions found</p>';
    } else {
      filtered.forEach(transaction => {
        const transactionItem = createTransactionElement(transaction, true);
        transactionsContainer.appendChild(transactionItem);
      });
    }
  }
}

// Create Transaction Element
function createTransactionElement(transaction, showAccount = false) {
  const transactionItem = document.createElement('div');
  transactionItem.className = 'transaction-item';
  
  // Determine icon based on category
  let iconClass = 'fa-receipt';
  if (transaction.category === 'Shopping') iconClass = 'fa-shopping-cart';
  if (transaction.category === 'Food') iconClass = 'fa-hamburger';
  if (transaction.category === 'Income') iconClass = 'fa-building';
  if (transaction.category === 'Transfer') iconClass = 'fa-exchange-alt';
  if (transaction.category === 'Housing') iconClass = 'fa-home';
  if (transaction.category === 'Inheritance') iconClass = 'fa-crown';
  
  // Format date
  const date = new Date(transaction.date);
  const formattedDate = `${date.toLocaleString('default', { month: 'short' })} ${date.getDate()}, ${date.getFullYear()}`;
  
  // Get account name
  const account = appState.currentUser.accounts.find(acc => acc.id === transaction.account);
  const accountName = account ? account.name : 'Unknown Account';
  
  transactionItem.innerHTML = `
    <div class="transaction-icon">
      <i class="fas ${iconClass}"></i>
    </div>
    <div class="transaction-details">
      <p class="transaction-name">${transaction.description}</p>
      <p class="transaction-date">${formattedDate}</p>
      ${showAccount ? `<p class="transaction-account">${accountName}</p>` : ''}
    </div>
    <p class="transaction-amount ${transaction.amount < 0 ? 'expense' : 'income'}">
      ${formatCurrency(transaction.amount)}
    </p>
  `;
  
  return transactionItem;
}

// Format Currency
function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2
  }).format(amount);
}

// Beneficiary Management Functions

// Update Beneficiaries Screen
function updateBeneficiariesScreen() {
  if (!appState.isAuthenticated) return;
  console.log("Updating beneficiaries screen");
  
  const beneficiariesList = document.getElementById('beneficiaries-list');
  const emptyState = document.getElementById('empty-beneficiaries');
  
  if (!beneficiariesList || !emptyState) return;
  
  // Load beneficiaries from localStorage
  loadBeneficiaries();
  
  if (appState.currentUser.beneficiaries.length === 0) {
    beneficiariesList.style.display = 'none';
    emptyState.style.display = 'block';
  } else {
    beneficiariesList.style.display = 'block';
    emptyState.style.display = 'none';
    
    // Clear existing content
    beneficiariesList.innerHTML = '';
    
    // Add beneficiaries
    appState.currentUser.beneficiaries.forEach(beneficiary => {
      const beneficiaryCard = createBeneficiaryCard(beneficiary);
      beneficiariesList.appendChild(beneficiaryCard);
    });
  }
}

// Update Beneficiary Form Screen
function updateBeneficiaryFormScreen() {
  if (!appState.isAuthenticated) return;
  console.log("Updating beneficiary form screen");
  
  const formTitle = document.getElementById('beneficiary-form-title');
  const form = document.getElementById('beneficiary-form');
  
  if (!formTitle || !form) return;
  
  if (appState.editingBeneficiary) {
    formTitle.textContent = 'Edit Beneficiary';
    populateBeneficiaryForm(appState.editingBeneficiary);
  } else {
    formTitle.textContent = 'Add Beneficiary';
    form.reset();
  }
}

// Create Beneficiary Card
function createBeneficiaryCard(beneficiary) {
  const card = document.createElement('div');
  card.className = 'beneficiary-card';
  
  const relationshipIcon = getBeneficiaryIcon(beneficiary.relationship);
  const maskedAccount = maskAccountNumber(beneficiary.accountNumber);
  
  card.innerHTML = `
    <div class="beneficiary-info">
      <div class="beneficiary-icon">
        <i class="fas ${relationshipIcon}"></i>
      </div>
      <div class="beneficiary-details">
        <h4 class="beneficiary-name">${beneficiary.name}</h4>
        <p class="beneficiary-bank">${beneficiary.bankName}</p>
        <p class="beneficiary-account">${maskedAccount} • ${beneficiary.accountType}</p>
        ${beneficiary.relationship ? `<p class="beneficiary-relationship">${formatRelationship(beneficiary.relationship)}</p>` : ''}
      </div>
    </div>
    <div class="beneficiary-actions">
      <button class="btn-icon" onclick="editBeneficiary('${beneficiary.id}')" title="Edit">
        <i class="fas fa-edit"></i>
      </button>
      <button class="btn-icon" onclick="deleteBeneficiary('${beneficiary.id}')" title="Delete">
        <i class="fas fa-trash"></i>
      </button>
      <button class="btn-icon" onclick="transferToBeneficiary('${beneficiary.id}')" title="Transfer">
        <i class="fas fa-paper-plane"></i>
      </button>
    </div>
  `;
  
  return card;
}

// Get Beneficiary Icon
function getBeneficiaryIcon(relationship) {
  const icons = {
    family: 'fa-users',
    friend: 'fa-user-friends',
    business: 'fa-briefcase',
    vendor: 'fa-store',
    other: 'fa-user'
  };
  return icons[relationship] || 'fa-user';
}

// Format Relationship
function formatRelationship(relationship) {
  const relationships = {
    family: 'Family Member',
    friend: 'Friend',
    business: 'Business Partner',
    vendor: 'Vendor/Supplier',
    other: 'Other'
  };
  return relationships[relationship] || relationship;
}

// Mask Account Number
function maskAccountNumber(accountNumber) {
  if (!accountNumber || accountNumber.length < 4) return accountNumber;
  const lastFour = accountNumber.slice(-4);
  return `****${lastFour}`;
}

// Handle Beneficiary Form Submit
function handleBeneficiarySubmit(e) {
  e.preventDefault();
  console.log("Handling beneficiary form submit");
  
  // Get form data
  const formData = {
    name: document.getElementById('beneficiary-name').value.trim(),
    email: document.getElementById('beneficiary-email').value.trim(),
    phone: document.getElementById('beneficiary-phone').value.trim(),
    bankName: document.getElementById('bank-name').value.trim(),
    accountNumber: document.getElementById('account-number').value.trim(),
    routingNumber: document.getElementById('routing-number').value.trim(),
    accountType: document.getElementById('account-type').value,
    swiftCode: document.getElementById('swift-code').value.trim(),
    relationship: document.getElementById('beneficiary-relationship').value,
    notes: document.getElementById('beneficiary-notes').value.trim()
  };
  
  // Validate required fields
  if (!formData.name || !formData.bankName || !formData.accountNumber || !formData.accountType) {
    showNotification('Please fill in all required fields', 'error');
    return;
  }
  
  // Validate account number
  if (!validateAccountNumber(formData.accountNumber)) {
    showNotification('Please enter a valid account number', 'error');
    return;
  }
  
  // Validate email if provided
  if (formData.email && !validateEmail(formData.email)) {
    showNotification('Please enter a valid email address', 'error');
    return;
  }
  
  showNotification('Saving beneficiary...', 'info');
  
  setTimeout(() => {
    if (appState.editingBeneficiary) {
      // Update existing beneficiary
      const index = appState.currentUser.beneficiaries.findIndex(b => b.id === appState.editingBeneficiary.id);
      if (index !== -1) {
        appState.currentUser.beneficiaries[index] = {
          ...appState.editingBeneficiary,
          ...formData,
          updatedAt: new Date().toISOString()
        };
        showNotification('Beneficiary updated successfully!', 'success');
      }
    } else {
      // Add new beneficiary
      const newBeneficiary = {
        id: `ben_${Date.now()}`,
        ...formData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      appState.currentUser.beneficiaries.push(newBeneficiary);
      showNotification('Beneficiary added successfully!', 'success');
    }
    
    // Save to localStorage
    saveBeneficiaries();
    
    // Navigate back to beneficiaries screen
    setTimeout(() => {
      navigateToScreen('beneficiaries-screen');
    }, 1500);
    
  }, 1000);
}

// Validate Account Number
function validateAccountNumber(accountNumber) {
  // Basic validation - should be numeric and between 8-17 digits
  const cleaned = accountNumber.replace(/\D/g, '');
  return cleaned.length >= 8 && cleaned.length <= 17;
}

// Edit Beneficiary
function editBeneficiary(beneficiaryId) {
  const beneficiary = appState.currentUser.beneficiaries.find(b => b.id === beneficiaryId);
  if (beneficiary) {
    appState.editingBeneficiary = beneficiary;
    navigateToScreen('beneficiary-form-screen');
  }
}

// Delete Beneficiary
function deleteBeneficiary(beneficiaryId) {
  if (confirm('Are you sure you want to delete this beneficiary?')) {
    const index = appState.currentUser.beneficiaries.findIndex(b => b.id === beneficiaryId);
    if (index !== -1) {
      const beneficiary = appState.currentUser.beneficiaries[index];
      appState.currentUser.beneficiaries.splice(index, 1);
      saveBeneficiaries();
      showNotification(`${beneficiary.name} has been removed from your beneficiaries`, 'success');
      updateBeneficiariesScreen();
    }
  }
}

// Transfer to Beneficiary
function transferToBeneficiary(beneficiaryId) {
  const beneficiary = appState.currentUser.beneficiaries.find(b => b.id === beneficiaryId);
  if (beneficiary) {
    // Navigate to transfer screen and pre-populate with beneficiary info
    navigateToScreen('transfer-screen');
    // You could add logic here to pre-select the beneficiary in the transfer form
    showNotification(`Ready to transfer to ${beneficiary.name}`, 'info');
  }
}

// Populate Beneficiary Form
function populateBeneficiaryForm(beneficiary) {
  document.getElementById('beneficiary-name').value = beneficiary.name || '';
  document.getElementById('beneficiary-email').value = beneficiary.email || '';
  document.getElementById('beneficiary-phone').value = beneficiary.phone || '';
  document.getElementById('bank-name').value = beneficiary.bankName || '';
  document.getElementById('account-number').value = beneficiary.accountNumber || '';
  document.getElementById('routing-number').value = beneficiary.routingNumber || '';
  document.getElementById('account-type').value = beneficiary.accountType || '';
  document.getElementById('swift-code').value = beneficiary.swiftCode || '';
  document.getElementById('beneficiary-relationship').value = beneficiary.relationship || '';
  document.getElementById('beneficiary-notes').value = beneficiary.notes || '';
}

// Save Beneficiaries to localStorage
function saveBeneficiaries() {
  if (appState.currentUser) {
    const userData = JSON.parse(localStorage.getItem('bankingAppUser') || '{}');
    userData.beneficiaries = appState.currentUser.beneficiaries;
    localStorage.setItem('bankingAppUser', JSON.stringify(userData));
  }
}

// Load Beneficiaries from localStorage
function loadBeneficiaries() {
  if (appState.currentUser) {
    const userData = JSON.parse(localStorage.getItem('bankingAppUser') || '{}');
    appState.currentUser.beneficiaries = userData.beneficiaries || [];
  }
}

// Add console logs to help with debugging
console.log("Banking app script loaded");