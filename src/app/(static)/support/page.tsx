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
      <h3>How do I track my order?</h3>
      <p>
        Once your order has shipped, you will receive an email with a tracking number and a link to the carrier's website. You can use this to track the status of your delivery.
      </p>
      <h3>What is your return policy?</h3>
      <p>
        We offer a 30-day return policy for most items. Please see our full <a href="/refund-policy">Refund Policy</a> for details on eligibility and how to initiate a return.
      </p>
      <h3>Do you ship internationally?</h3>
      <p>
        Currently, we ship to a select number of countries. Shipping options and costs will be calculated at checkout based on your destination.
      </p>

      <h2>Contact Us</h2>
      <p>
        If you can't find the answer you're looking for, please don't hesitate to reach out.
      </p>
      <ul>
        <li><strong>Email:</strong> <a href="mailto:support@trendmc.com">support@trendmc.com</a></li>
        <li><strong>Hours:</strong> Monday - Friday, 9:00 AM - 5:00 PM (EST)</li>
      </ul>
      <p>
        We aim to respond to all inquiries within 24-48 business hours.
      </p>
    </>
  );
}
