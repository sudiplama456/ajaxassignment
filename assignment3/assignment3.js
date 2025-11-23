// Get buttons
const getBtn = document.getElementById('getBtn');
const postBtn = document.getElementById('postBtn');
const putBtn = document.getElementById('putBtn');
const deleteBtn = document.getElementById('deleteBtn');
const resultDiv = document.getElementById('result');

// Add click events
getBtn.addEventListener('click', () => testAPI('GET', 'https://reqres.in/api/unknown/23'));
postBtn.addEventListener('click', () => testAPI('POST', 'https://reqres.in/api/users', { name: 'John', job: 'Engineer' }));
putBtn.addEventListener('click', () => testAPI('PUT', 'https://reqres.in/api/users/2', { name: 'Jane', job: 'Manager' }));
deleteBtn.addEventListener('click', () => testAPI('DELETE', 'https://reqres.in/api/users/2'));

// Main function to test all API methods
async function testAPI(method, url, body = null) {
    console.log(`--- Testing ${method} ---`);
    
    try {
        const options = {
            method: method,
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': 'reqres-free-v1'
            }
        };
        
        if (body) {
            options.body = JSON.stringify(body);
        }
        
        const response = await fetch(url, options);
        
        if (!response.ok) {
            throw new Error(`Status: ${response.status}`);
        }
        
        // Check if response has content (DELETE returns empty)
        let data;
        if (response.status === 204 || method === 'DELETE') {
            data = { message: 'Deleted successfully' };
        } else {
            data = await response.json();
        }
        
        console.log('Success:', data);
        showSuccess(method, data);
        
    } catch (error) {
        console.error(`${method} Error:`, error.message);
        showError(method, error.message);
    }
}

// Show success message
function showSuccess(method, data) {
    resultDiv.innerHTML = `
        <div class="result-box success-box">
            <h3>✅ ${method} Success</h3>
            <pre>${JSON.stringify(data, null, 2)}</pre>
        </div>
    `;
}

// Show error message
function showError(method, error) {
    resultDiv.innerHTML = `
        <div class="result-box error-box">
            <h3> ${method} Failed</h3>
            <p>Error: ${error}</p>
        </div>
    `;
}
