import { CONTACT_CONFIG, isGoogleSheetsConfigured } from '../config/contactConfig';

export interface ContactSubmissionPayload {
  fullName: string;
  email: string;
  message: string;
}

export interface SubmissionResponse {
  success: boolean;
  message?: string;
  error?: string;
}

/**
 * Validates the contact form fields.
 */
export const validateContactForm = (
  values: ContactSubmissionPayload
): { isValid: boolean; errors: Partial<Record<keyof ContactSubmissionPayload, string>> } => {
  const errors: Partial<Record<keyof ContactSubmissionPayload, string>> = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Full Name is required.';
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Full Name must be at least 2 characters.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim()) {
    errors.email = 'Email Address is required.';
  } else if (!emailRegex.test(values.email.trim())) {
    errors.email = 'Please provide a valid email address.';
  }

  if (!values.message.trim()) {
    errors.message = 'Message is required.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Submits form data to the configured Google Apps Script Web App.
 *
 * NOTE: As required by safety guidelines, this function NEVER fakes success.
 * If the Google Apps Script URL has not been configured, or if the network request fails,
 * it throws an explicit error and preserves entered data.
 */
export async function submitToGoogleSheets(
  data: ContactSubmissionPayload
): Promise<SubmissionResponse> {
  // 1. Verify endpoint configuration
  if (!isGoogleSheetsConfigured()) {
    throw new Error(
      'Google Sheets integration endpoint is not configured yet. Please configure VITE_GOOGLE_SHEETS_SCRIPT_URL in your .env or src/config/contactConfig.ts with your deployed Google Apps Script Web App URL.'
    );
  }

  // 2. Client-side validation check
  const validation = validateContactForm(data);
  if (!validation.isValid) {
    const firstErrorMessage = Object.values(validation.errors)[0] || 'Please complete all required fields.';
    throw new Error(firstErrorMessage);
  }

  // 3. Prepare payload with submission timestamp
  const payload = {
    timestamp: new Date().toISOString(),
    fullName: data.fullName.trim(),
    email: data.email.trim(),
    message: data.message.trim(),
  };

  try {
    /**
     * Google Apps Script Web Apps:
     * Using 'text/plain;charset=utf-8' avoids CORS preflight OPTIONS rejection
     * while allowing Apps Script doPost(e) to parse e.postData.contents as JSON.
     */
    const response = await fetch(CONTACT_CONFIG.googleScriptUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Google Sheets endpoint responded with HTTP ${response.status} (${response.statusText || 'Error'})`);
    }

    const responseData = await response.json().catch(() => null);

    if (responseData && responseData.result === 'error') {
      throw new Error(responseData.error || 'Google Apps Script failed to save the entry.');
    }

    return {
      success: true,
      message: 'Submission recorded successfully in Google Sheets.',
    };
  } catch (err: unknown) {
    if (err instanceof Error) {
      // Re-throw with descriptive context
      throw err;
    }
    throw new Error('An unexpected network error occurred while transmitting your message.');
  }
}
