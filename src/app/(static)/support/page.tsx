import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Support | TrendMC Store',
};

export default function SupportPage() {
  return (
    <>
      <h1>Support</h1>
      <p>
        Welcome to the TrendMC support center. We're here to help with any questions or issues you may have.
      </p>

      <h2>Frequently Asked Questions</h2>
      <h3>How long does it take to receive my purchase?</h3>
      <p>
        Most purchases are processed automatically and should appear in-game within 5-15 minutes. If you have not received your items after this time, please contact support.
      </p>
      <h3>What is your refund policy?</h3>
      <p>
        All purchases are final and non-refundable. Please see our full <a href="/refund-policy">Refund Policy</a> for details. Attempting a chargeback will result in a permanent ban from the server.
      </p>
      <h3>I didn't receive what I purchased.</h3>
      <p>
        Please contact us with your Minecraft username, the package you purchased, and proof of purchase (transaction ID). We will investigate the issue and ensure you receive your items.
      </p>

      <h2>Contact Us</h2>
      <p>
        If you can't find the answer you're looking for, please don't hesitate to reach out.
      </p>
      <ul>
        <li><strong>Email:</strong> <a href="mailto:support@trendmc.fun">support@trendmc.fun</a></li>
        <li><strong>Discord:</strong> <a href="https://discord.gg/ZzzBTJy8sK" target="_blank" rel="noopener noreferrer">Join our Discord</a> for faster support.</li>
        <li><strong>Hours:</strong> Monday - Friday, 9:00 AM - 5:00 PM (EST)</li>
      </ul>
      <p>
        We aim to respond to all inquiries within 24-48 business hours.
      </p>
    </>
  );
}
