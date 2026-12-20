import { STORE_CONFIG } from '../config/storeConfig';
import type { CartItem } from '../context/CartContext';
import { formatPrice } from './pricing';

export interface CustomerDetails {
  name: string;
  contactNumber: string;
  address: string;
  pincode: string;
  instructions: string;
}

export function buildWhatsAppOrderMessage(
  items: CartItem[],
  customer: CustomerDetails
): string {
  const orderLines = items.map((item, idx) => {
    const itemSubtotal =
      item.unitPrice !== null ? item.unitPrice * item.quantity : null;

    const lines = [
      `${idx + 1}. ${item.productName}`,
      `Purchase Type: ${item.purchaseType}`,
    ];

    if (item.purchaseType === 'Subscription' && item.subscriptionLabel) {
      lines.push(`Subscription Duration: ${item.subscriptionLabel}`);
    }

    lines.push(
      `Quantity: ${item.quantity}`,
      `Unit Price: ${formatPrice(item.unitPrice)}`,
      `Subtotal: ${formatPrice(itemSubtotal)}`
    );

    return lines.join('\n');
  });

  const hasPendingPrice = items.some((item) => item.unitPrice === null);
  const numericTotal = items.reduce(
    (sum, item) => sum + (item.unitPrice !== null ? item.unitPrice * item.quantity : 0),
    0
  );

  const totalText = hasPendingPrice
    ? numericTotal > 0
      ? `₹${numericTotal.toLocaleString('en-IN')} + pending items (To be confirmed)`
      : 'To be confirmed'
    : `₹${numericTotal.toLocaleString('en-IN')}`;

  const instructionsText = customer.instructions.trim() || 'None';

  return [
    'PROTEINBOX — NEW ORDER',
    '',
    `Customer Name: ${customer.name.trim()}`,
    `Contact Number: ${customer.contactNumber.trim()}`,
    `Delivery Address: ${customer.address.trim()}`,
    `Pincode: ${customer.pincode.trim()}`,
    '',
    'ORDER DETAILS:',
    '',
    orderLines.join('\n\n'),
    '',
    `Total Amount: ${totalText}`,
    '',
    'Delivery Charges: To be confirmed separately.',
    '',
    `Customer Instructions: ${instructionsText}`,
    '',
    'Please confirm the delivery availability and final payable amount.',
  ].join('\n');
}

export function buildWhatsAppOrderUrl(
  items: CartItem[],
  customer: CustomerDetails
): string {
  const message = buildWhatsAppOrderMessage(items, customer);
  return `https://wa.me/${STORE_CONFIG.contact.whatsappOrderNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export function buildWhatsAppContactUrl(customMessage?: string): string {
  const base = `https://wa.me/${STORE_CONFIG.contact.whatsappOrderNumber}`;
  if (!customMessage) return base;
  return `${base}?text=${encodeURIComponent(customMessage)}`;
}
