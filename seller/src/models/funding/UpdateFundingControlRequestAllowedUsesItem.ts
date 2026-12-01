export enum UpdateFundingControlRequestAllowedUsesItem {
  Ads = 'ads',
  WholesaleOnCrossly = 'wholesale_on_crossly',
  VerifiedWholesaler = 'verified_wholesaler',
  ShippingLabels = 'shipping_labels',
  CrosslyFees = 'crossly_fees',
  VaultFees = 'vault_fees'
}

export function UpdateFundingControlRequestAllowedUsesItemFromJSON(json: any): UpdateFundingControlRequestAllowedUsesItem {
  return UpdateFundingControlRequestAllowedUsesItemFromJSONTyped(json, false);
}

export function UpdateFundingControlRequestAllowedUsesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateFundingControlRequestAllowedUsesItem {
  return json as UpdateFundingControlRequestAllowedUsesItem;
}

export function UpdateFundingControlRequestAllowedUsesItemToJSON(value?: UpdateFundingControlRequestAllowedUsesItem | null): any {
  return value as any;
}

