export function formatPrice(price: number, type: string) {
  if (type === "Rent") return `₹${price.toLocaleString("en-IN")}/mo`;
  if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`;
  if (price >= 100000) return `₹${(price / 100000).toFixed(1)} L`;
  return `₹${price.toLocaleString("en-IN")}`;
}

export const TYPE_LABEL: Record<string, string> = {
  Sale: "For Sale",
  Rent: "For Rent",
  BankAuction: "Bank Auction",
};

export const FACING_LABEL: Record<string, string> = {
  N: "North",
  S: "South",
  E: "East",
  W: "West",
  NE: "North-East",
  NW: "North-West",
  SE: "South-East",
  SW: "South-West",
};

export const GRADIENTS = [
  "from-[#E8DFD0] via-[#D4C5A9] to-[#B8A07A]",
  "from-[#DDE4DD] via-[#B8C7B8] to-[#8FA68F]",
  "from-[#E8DFD8] via-[#C8B8A8] to-[#A89888]",
  "from-[#D9DDE3] via-[#B8C0CC] to-[#8B95A6]",
  "from-[#E8E0D5] via-[#D4C2A8] to-[#A88B6B]",
  "from-[#DCDDD8] via-[#B5B8AC] to-[#888B7E]",
];

export function gradientFor(id: number) {
  return GRADIENTS[id % GRADIENTS.length];
}
