import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service | TrendMC Store',
};

export default function TermsOfServicePage() {
  return (
    <>
      <h1>Terms of Service</h1>
      <p>Last updated: {new Date().toLocaleDateString()}</p>

      <h2>1. Agreement to Terms</h2>
      <p>
        By accessing or using our website and services, you agree to be bound by these Terms of Service. If you disagree with any part of the terms, then you may not access the service.
      </p>

      <h2>2. Products and Services</h2>
      <p>
        We reserve the right to modify or discontinue products at any time without notice. Prices for our products are subject to change without notice. We shall not be liable to you or to any third-party for any modification, price change, suspension, or discontinuance of the service.
      </p>

      <h2>3. Accounts</h2>
      <p>
        When you create an account with us, you must provide us information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our service.
      </p>

      <h2>4. Intellectual Property</h2>
      <p>
        The service and its original content, features, and functionality are and will remain the exclusive property of TrendMC and its licensors. Our trademarks and trade dress may not be used in connection with any product or service without the prior written consent of TrendMC.
      </p>

      <h2>5. Limitation of Liability</h2>
      <p>
        In no event shall TrendMC, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses.
      </p>
    </>
  );
}
