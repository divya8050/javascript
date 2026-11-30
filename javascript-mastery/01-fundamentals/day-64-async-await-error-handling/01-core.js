// Simulating a network request that might succeed or fail
function mockApiCall(shouldSucceed = true, data = { id: 1, name: 'Alice' }) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldSucceed) {
        resolve(data);
      } else {
        reject(new Error('Failed to fetch data from API.'));
      }
    }, 500);
  });
}

// An async function demonstrating awaiting a promise and basic error handling
async function fetchDataAndProcess(successCondition) {
  try {
    console.log('Attempting to fetch data...');
    const result = await mockApiCall(successCondition);
    console.log('Data fetched successfully:', result);
    return `Processed: ${result.name}`;
  } catch (error) {
    console.error('Error during data fetch:', error.message);
    // Re-throw the error for external handling or logging
    throw new Error(`Processing failed: ${error.message}`); 
  }
}

// Another example with multiple sequential awaits
async function fetchMultipleData() {
  try {
    const user = await mockApiCall(true, { id: 1, name: 'Bob' });
    const post = await mockApiCall(true, { postId: 101, title: 'My First Post' });
    return { user, post };
  } catch (error) {
    console.error('Failed to fetch multiple data:', error.message);
    throw error;
  }
}

module.exports = {
  mockApiCall,
  fetchDataAndProcess,
  fetchMultipleData
};
