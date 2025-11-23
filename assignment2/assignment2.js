const form = document.getElementById('userForm');
const responseDiv = document.getElementById('response');

form.addEventListener('submit', async (event) => {
    event.preventDefault();
    
    // form values
    const name = document.getElementById('name').value;
    const job = document.getElementById('job').value;
    
    // Prepare the payload
    const payload = {
        name: name,
        job: job
    };
    
    try {
        // Make POST request
        const response = await fetch('https://reqres.in/api/users', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': 'reqres-free-v1'
            },
            body: JSON.stringify(payload)
        });
        
        // Check if response is ok
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        // Response data
        const data = await response.json();
        
        // Log to console
        console.log('POST Request Successful!');
        console.log('Request Payload:', payload);
        console.log('Response Data:', data);
        
        // Display response on page
        displayResponse(data);
        
        // Reset form
        form.reset();
        
    } catch (error) {
        console.error('Error posting data:', error);
        responseDiv.textContent = `Error: ${error.message}`;
        responseDiv.classList.add('show');
    }
});

// Function to display response on the page
function displayResponse(data) {
    responseDiv.innerHTML = `
        <h3>Response from Server:</h3>
        <p><strong>ID:</strong> ${data.id}</p>
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Job:</strong> ${data.job}</p>
        <p><strong>Created At:</strong> ${data.createdAt}</p>
    `;
    responseDiv.classList.add('show');
}
