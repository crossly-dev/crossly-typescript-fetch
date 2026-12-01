export enum GetStorefrontOnboardingResponseRequirementsMissingItem {
  Payouts = 'payouts',
  ReturnPolicy = 'return_policy',
  ShipFrom = 'ship_from',
  ShippingPolicy = 'shipping_policy'
}

export function GetStorefrontOnboardingResponseRequirementsMissingItemFromJSON(json: any): GetStorefrontOnboardingResponseRequirementsMissingItem {
  return GetStorefrontOnboardingResponseRequirementsMissingItemFromJSONTyped(json, false);
}

export function GetStorefrontOnboardingResponseRequirementsMissingItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontOnboardingResponseRequirementsMissingItem {
  return json as GetStorefrontOnboardingResponseRequirementsMissingItem;
}

export function GetStorefrontOnboardingResponseRequirementsMissingItemToJSON(value?: GetStorefrontOnboardingResponseRequirementsMissingItem | null): any {
  return value as any;
}

