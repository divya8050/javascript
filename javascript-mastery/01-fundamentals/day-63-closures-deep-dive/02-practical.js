// Day 63 of JavaScript mastery: Practical Closures (Module Pattern)
// Date: 2026-11-29

// A simple module for managing a user's profile using an IIFE and closures
const userProfileModule = (function() {
  let _userName = 'Guest'; // Private variable
  let _userEmail = 'guest@example.com'; // Private variable

  function _displayPrivateInfo() { // Private helper function
    return `Username: ${_userName}, Email: ${_userEmail}`; // Accesses private variables
  }

  // Expose public methods through the returned object
  return {
    setProfile: function(name, email) {
      _userName = name;
      _userEmail = email;
      console.log('Profile updated to:', this.getProfileSummary());
    },
    getProfileSummary: function() {
      return `User: ${_userName} <${_userEmail}>`;
    },
    getFullDetails: function() {
      return `Full profile details: ${_displayPrivateInfo()}`; // Uses private helper
    }
  };
})(); // The IIFE executes immediately, creating the closure scope

// Another practical use: a simple logger module
const logger = (function() {
  const _logHistory = []; // Private array to store log entries

  function _timestamp() {
    return new Date().toISOString();
  }

  return {
    log: function(message) {
      const entry = `${_timestamp()} - ${message}`;
      _logHistory.push(entry);
      console.log('LOG:', entry);
    },
    getHistory: function() {
      return [..._logHistory]; // Return a copy to prevent external modification of private state
    },
    clearHistory: function() {
      _logHistory.length = 0;
      console.log('Log history cleared.');
    }
  };
})();

// Example usage:
// userProfileModule.setProfile('Jane Doe', 'jane.doe@example.com');
// console.log(userProfileModule.getProfileSummary());
// console.log(userProfileModule.getFullDetails());

// logger.log('Application started.');
// logger.log('User logged in.');
// console.log(logger.getHistory());
