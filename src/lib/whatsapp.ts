import type { CartItem } from "@/context/CartContext";
import { formatPrice } from "@/data/menu";

export function buildWhatsAppOrderUrl(
  items: CartItem[],
  phoneNumber: string
): string {
  if (items.length === 0) return `https://wa.me/${phoneNumber}`;

  const lines = [
    "☕ *New Tappino Order*",
    "",
    ...items.map(
      (item) =>
        `• ${item.product.name} × ${item.quantity} — ${formatPrice(item.product.price * item.quantity)}`
    ),
    "",
    `*Total: ${formatPrice(items.reduce((sum, i) => sum + i.product.price * i.quantity, 0))}*`,
    "",
    "Sent from tappino.com",
  ];

  const text = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${phoneNumber}?text=${text}`;
}
