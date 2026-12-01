export enum GetStorefrontProfileResponseDataProfileAllItemsProgramChipsItem {
  Live = 'live',
  Auction = 'auction',
  BuyItNow = 'buy_it_now',
  Rentable = 'rentable',
  InStock = 'in_stock',
  FreeShipping = 'free_shipping',
  OnSale = 'on_sale',
  DiscountEligible = 'discount_eligible',
  CodeEligible = 'code_eligible',
  GroupBuyActive = 'group_buy_active',
  WholesaleAvailable = 'wholesale_available',
  LoyaltyExclusive = 'loyalty_exclusive',
  LowStock = 'low_stock',
  LocalPickup = 'local_pickup',
  VaultHeld = 'vault_held'
}

export function GetStorefrontProfileResponseDataProfileAllItemsProgramChipsItemFromJSON(json: any): GetStorefrontProfileResponseDataProfileAllItemsProgramChipsItem {
  return GetStorefrontProfileResponseDataProfileAllItemsProgramChipsItemFromJSONTyped(json, false);
}

export function GetStorefrontProfileResponseDataProfileAllItemsProgramChipsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontProfileResponseDataProfileAllItemsProgramChipsItem {
  return json as GetStorefrontProfileResponseDataProfileAllItemsProgramChipsItem;
}

export function GetStorefrontProfileResponseDataProfileAllItemsProgramChipsItemToJSON(value?: GetStorefrontProfileResponseDataProfileAllItemsProgramChipsItem | null): any {
  return value as any;
}

