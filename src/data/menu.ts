export type MenuCategory = "specials" | "iced" | "hot";

export interface MenuProduct {
  id: string;
  name: string;
  price: number;
  category: MenuCategory;
  description?: string;
}

export interface MenuCategoryGroup {
  id: MenuCategory;
  title: string;
  products: MenuProduct[];
}

export const menuCategories: MenuCategoryGroup[] = [
  {
    id: "specials",
    title: "Tappino Specials",
    products: [
      { id: "ccc", name: "CCC", price: 39, category: "specials", description: "Our signature cold coffee classic." },
      { id: "cc-crush", name: "C.C. Crush", price: 49, category: "specials", description: "Crushed ice, bold coffee, pure chill." },
      { id: "cc-special", name: "C.C. Special", price: 69, category: "specials", description: "The full Tappino experience in a cup." },
    ],
  },
  {
    id: "iced",
    title: "Iced Coffee",
    products: [
      { id: "iced-vanilla", name: "Iced Vanilla", price: 59, category: "iced", description: "Smooth vanilla over chilled espresso." },
      { id: "iced-caramel", name: "Iced Caramel", price: 69, category: "iced", description: "Rich caramel ribbons through cold brew." },
      { id: "iced-black", name: "Iced Black", price: 49, category: "iced", description: "Clean, crisp, no distractions." },
      { id: "iced-mocha", name: "Iced Mocha", price: 69, category: "iced", description: "Chocolate meets espresso on ice." },
    ],
  },
  {
    id: "hot",
    title: "Hot Coffee",
    products: [
      { id: "hot-black", name: "Hot Black Coffee", price: 29, category: "hot", description: "Pure, bold, straight up." },
      { id: "filter-coffee", name: "Filter Coffee", price: 29, category: "hot", description: "South Indian style, slow brewed." },
      { id: "hot-vanilla", name: "Hot Vanilla", price: 59, category: "hot", description: "Warm vanilla comfort in every sip." },
      { id: "hot-caramel", name: "Hot Caramel", price: 69, category: "hot", description: "Silky caramel warmth." },
    ],
  },
];

export const allProducts: MenuProduct[] = menuCategories.flatMap((c) => c.products);

export function getProductById(id: string): MenuProduct | undefined {
  return allProducts.find((p) => p.id === id);
}

export function formatPrice(price: number): string {
  return `₹${price}`;
}
