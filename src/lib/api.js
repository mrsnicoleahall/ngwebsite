/**
 * API Utility Functions
 * Handles communication with the Cloudflare Worker backend
 */

const API_BASE = import.meta.env.VITE_LEAD_API_BASE;

/**
 * POST JSON data to an API endpoint
 * @param {string} path - The API path (e.g., '/api/leads/contact-message')
 * @param {object} payload - The data to send
 * @returns {Promise<object>} - The parsed JSON response
 * @throws {Error} - Throws with a readable message on failure
 */
export async function postJson(path, payload) {
  if (!API_BASE) {
    throw new Error('API base URL not configured. Please set VITE_LEAD_API_BASE in your environment.');
  }

  const url = `${API_BASE}${path}`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  let data;
  try {
    data = await response.json();
  } catch {
    // If response is not JSON, create a generic error
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    return { success: true };
  }

  if (!response.ok) {
    // Use error or detail fields from response if available
    const errorMessage = data?.error || data?.detail || data?.message || `Request failed with status ${response.status}`;
    throw new Error(errorMessage);
  }

  return data;
}

/**
 * Submit a contact form message
 * @param {object} formData - The contact form data
 * @returns {Promise<object>}
 */
export async function submitContactMessage(formData) {
  const { fullName, email, company, phone, message } = formData;

  // Build description as formatted multi-line string
  const description = [
    'Website Lead - Contact Message',
    '',
    `Name: ${fullName}`,
    `Email: ${email}`,
    company ? `Company: ${company}` : null,
    phone ? `Phone: ${phone}` : null,
    '',
    'Message:',
    message,
  ].filter(Boolean).join('\n');

  const payload = {
    fullName,
    email,
    company: company || '',
    phone: phone || '',
    message,
    leadSource: 'WebsiteLead',
    description,
  };

  return postJson('/api/leads/contact-message', payload);
}

/**
 * Submit a demo request
 * @param {object} formData - The demo request form data
 * @returns {Promise<object>}
 */
export async function submitDemoRequest(formData) {
  const {
    fullName,
    workEmail,
    phoneNumber,
    companyName,
    numberOfUsers,
    preferredDemoTime,
    additionalNotes
  } = formData;

  // Build description as formatted multi-line string
  const descriptionLines = [
    'Website Lead - Demo Request',
    '',
    `Name: ${fullName}`,
    `Work Email: ${workEmail}`,
    `Company: ${companyName}`,
    phoneNumber ? `Phone: ${phoneNumber}` : null,
    `Users: ${numberOfUsers}`,
    `Preferred Demo Time: ${preferredDemoTime.join(', ')}`,
  ].filter(Boolean);

  if (additionalNotes) {
    descriptionLines.push('', 'Additional Notes:', additionalNotes);
  }

  const description = descriptionLines.join('\n');

  const payload = {
    fullName,
    workEmail,
    phoneNumber: phoneNumber || '',
    companyName,
    numberOfUsers,
    preferredDemoTime,
    leadSource: 'WebsiteLead',
    description,
  };

  return postJson('/api/leads/demo-request', payload);
}
