// src/utils/api.ts

// export const API_URL = 'http://localhost:5000/api';  // Update for your backend URL
// export const API_URL = ''; // Replace with your machine IP
// export const API_URL = 'http://10.0.2.2:5000/api';
export const API_URL = 'http://192.168.xx.xxx:5000/api';


// Check if backend server is reachable (simple GET to root or ping endpoint)
export async function checkServerConnection(): Promise<boolean> {
    console.log(API_URL,"/api/login");
    
  try {
    const response = await fetch(API_URL, { method: 'GET' }); // Adjust endpoint if needed
    return response.ok;
  } catch (error) {
    console.error('Server connectivity check failed:', error);
    return false;
  }
}

export async function loginUser(email: string, password: string) {
    console.log(API_URL,"/api/login");
    
  const response = await fetch(`${API_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ mailid: email, password }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Login failed');
  }
  return response.json();
}

export async function registerUser(firstname: string, lastname: string, email: string, password: string) {
  const response = await fetch(`${API_URL}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ firstname, lastname, mailid: email, password }),
  });
  console.log("hy");
  

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Registration failed');
  }
  return response.json();
}
