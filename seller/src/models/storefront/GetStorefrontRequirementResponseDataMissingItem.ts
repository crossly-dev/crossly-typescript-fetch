export enum GetStorefrontRequirementResponseDataMissingItem {
  Payouts = 'payouts',
  ReturnPolicy = 'return_policy',
  ShipFrom = 'ship_from',
  ShippingPolicy = 'shipping_policy'
}

export function GetStorefrontRequirementResponseDataMissingItemFromJSON(json: any): GetStorefrontRequirementResponseDataMissingItem {
  return GetStorefrontRequirementResponseDataMissingItemFromJSONTyped(json, false);
}

export function GetStorefrontRequirementResponseDataMissingItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontRequirementResponseDataMissingItem {
  return json as GetStorefrontRequirementResponseDataMissingItem;
}

export function GetStorefrontRequirementResponseDataMissingItemToJSON(value?: GetStorefrontRequirementResponseDataMissingItem | null): any {
  return value as any;
}

