/**
 * Contact Form & Social Configuration
 * Kept separate from React UI components.
 */

export interface ContactConfig {
  email: string;
  phone: string;
  location: string;
  timezone: string;
  github: string;
  linkedin: string;
  googleScriptUrl: string;
}

export const CONTACT_CONFIG: ContactConfig = {
  email: 'avijitdagur80@gmail.com',
  phone: '+91 8167-XXXX-48',
  location: 'Kolkata, West Bengal, India',
  timezone: 'IST (UTC+5:30)',
  github: 'https://github.com/AvijitDagur12',
  linkedin: 'https://www.linkedin.com/in/avijit-dagur-ab28b2362',
  // Injected via Vite environment variable (or configured here directly)
  googleScriptUrl: (import.meta.env.VITE_GOOGLE_SHEETS_SCRIPT_URL as string) || '',
};

/**
 * Checks whether the Google Apps Script Web App URL is configured
 */
export const isGoogleSheetsConfigured = (): boolean => {
  const url = CONTACT_CONFIG.googleScriptUrl?.trim();
  return Boolean(
    url &&
    url.length > 0 &&
    !url.includes('YOUR_DEPLOYMENT_ID') &&
    url.startsWith('https://script.google.com/macros/s/')
  );
};
