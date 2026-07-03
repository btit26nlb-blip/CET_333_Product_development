// Image upload helper
export const handleImageUpload = async (file: File): Promise<string> => {
  const formData = new FormData();
  formData.append('file', file);
  
  // Using a simple base64 encoding for now (for production, use cloud storage like AWS S3, Cloudinary, etc.)
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      resolve(reader.result as string);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const API_BASE_URL = 'http://localhost:4000/api';

// Get auth token
export const getAuthToken = () => localStorage.getItem('adera_admin_token');

// API calls
export const apiCall = async (method: string, endpoint: string, data?: any) => {
  const token = getAuthToken();
  const options: RequestInit = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: data ? JSON.stringify(data) : undefined,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
  if (!response.ok) {
    throw new Error(`API error: ${response.statusText}`);
  }
  return response.json();
};
