/**
 * Contact service.
 *
 * Purpose:
 *   Encapsulates "submit the contact form" so the UI never knows how the
 *   request is made. Today it SIMULATES a network call; when the backend is
 *   ready, uncomment the `http.post` line and delete the mock — the component
 *   contract (`submitContactForm(values): Promise<void>`) stays identical.
 *
 * Developer notes:
 *   - Endpoint path comes from `VITE_CONTACT_ENDPOINT` (see .env.example).
 *   - The mock randomly succeeds/fails? No — it always succeeds so the happy
 *     path is demoable. Flip `SIMULATE_FAILURE` to exercise the error state.
 */
import type { ContactFormValues } from '@/features/contact/contactSchema';
// import { http } from './http';

const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT ?? '/v1/contact';
const MOCK_LATENCY_MS = 1200;
const SIMULATE_FAILURE = false;

/**
 * Sends the contact form. Resolves on success, rejects on failure.
 *
 * @param values - validated form values.
 */
export async function submitContactForm(
  values: ContactFormValues,
): Promise<void> {
  // --- Real implementation (enable when the API exists) ---
  // await http.post<void, ContactFormValues>(CONTACT_ENDPOINT, values);
  // return;

  // --- Mock implementation (development placeholder) ---
  void CONTACT_ENDPOINT;
  void values;
  await new Promise((resolve) => setTimeout(resolve, MOCK_LATENCY_MS));
  if (SIMULATE_FAILURE) {
    throw new Error('Failed to send message. Please try again.');
  }
}
