import type { deliveryPrices } from "../config";

export type Profession = keyof typeof deliveryPrices;
// 'courier' | 'warehouse'

export type ProductType<P extends Profession> =
  keyof (typeof deliveryPrices)[P];
// зависит от profession

export type Weight<
  P extends Profession,
  T extends ProductType<P>,
> = keyof (typeof deliveryPrices)[P][T];
// зависит от profession + type
