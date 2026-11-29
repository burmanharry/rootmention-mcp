export type RoiInputs = { visits: number; conversion: number; orderValue: number; margin: number; cost: number };
export function calculateSeoRoi(input: RoiInputs) {
  const { visits, conversion, orderValue, margin, cost } = input;
  if (Object.values(input).some(value => !Number.isFinite(value) || value < 0) || conversion > 100 || margin > 100) return null;
  const orders = visits * conversion / 100;
  const revenue = orders * orderValue;
  const contribution = revenue * margin / 100;
  const contributionPerOrder = orderValue * margin / 100;
  return {
    orders, revenue, contribution, net: contribution - cost,
    roi: cost > 0 ? (contribution - cost) / cost * 100 : null,
    breakEvenOrders: cost === 0 ? 0 : contributionPerOrder > 0 ? Math.ceil(cost / contributionPerOrder) : null,
    breakEvenVisits: cost === 0 ? 0 : contributionPerOrder > 0 && conversion > 0 ? Math.ceil(cost / contributionPerOrder / (conversion / 100)) : null,
  };
}
