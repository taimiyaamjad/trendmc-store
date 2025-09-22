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
        By accessing or using our website and purchasing items, you agree to be bound by these Terms of Service. If you disagree with any part of the terms, then you may not access the service.
      </p>

      <h2>2. Products and Services</h2>
      <p>
        We reserve the right to modify or discontinue packages at any time without notice. Prices for our products are subject to change without notice. We shall not be liable to you or to any third-party for any modification, price change, suspension, or discontinuance of the service. All purchases are for virtual items for use on the TrendMC Minecraft server.
      </p>

      <h2>3. Accounts</h2>
      <p>
        You are responsible for maintaining the confidentiality of your Minecraft account and password. You agree to accept responsibility for all activities that occur under your account.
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
