// fetch function that handles errors
async function fetchData(url, options) {
  try {
    const response = await fetch(url, options);
    
    if (!response.ok) {
      throw new Error(`Error: ${response.status} - ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    throw error;
  }
}

// Test function
document.getElementById('fetchButton').addEventListener('click', async () => {
  const resultDiv = document.getElementById('result');
  const loadingDiv = document.getElementById('loading');
  
  try {
    loadingDiv.textContent = 'Loading...';
    resultDiv.textContent = '';
    
    const user = {
      name: "John Doe",
      job: "Developer",
    };
    
    const url = "https://reqres.in/api/users";
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "reqres-free-v1"
      },
      body: JSON.stringify(user),
    };
    
    const userData = await fetchData(url, options);
    
    loadingDiv.textContent = '';
    resultDiv.textContent = JSON.stringify(userData, null, 2);
    console.log(userData);
  } catch (error) {
    loadingDiv.textContent = '';
    resultDiv.textContent = `An error occurred: ${error.message}`;
    console.error("An error occurred:", error);
  }
});
