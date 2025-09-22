import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Refund Policy | TrendMC Store',
};

export default function RefundPolicyPage() {
  return (
    <>
      <h1>Refund Policy</h1>
      <p>Last updated: {new Date().toLocaleDateString()}</p>

      <h2>1. General Policy</h2>
      <p>
        We want you to be happy with your purchase. If you are not completely satisfied, you may be eligible for a refund or exchange subject to the terms and conditions of this policy. We offer a 30-day refund guarantee on most items.
      </p>

      <h2>2. Eligible Items</h2>
      <p>
        To be eligible for a return, your item must be unused, in the same condition that you received it, and in its original packaging. Digital products, including AR experiences and software, are generally not eligible for refunds once downloaded or accessed.
      </p>

      <h2>3. Process for Returns</h2>
      <p>
        To initiate a return, please contact our support team at support@trendmc.com with your order number and reason for the return. We will provide you with instructions on how to send back your item. You will be responsible for paying for your own shipping costs for returning your item.
      </p>

      <h2>4. Refunds</h2>
      <p>
        Once we receive and inspect your return, we will send you an email to notify you that we have received your returned item. If your return is approved, your refund will be processed, and a credit will automatically be applied to your original method of payment within a certain number of days.
      </p>

      <h2>5. Exchanges</h2>
      <p>
        We only replace items if they are defective or damaged. If you need to exchange it for the same item, send us an email at support@trendmc.com.
      </p>
    </>
  );
}
