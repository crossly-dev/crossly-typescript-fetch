export enum GetFundingControlResponseDataEffectiveUsesItem {
  Ads = 'ads',
  WholesaleOnCrossly = 'wholesale_on_crossly',
  VerifiedWholesaler = 'verified_wholesaler',
  ShippingLabels = 'shipping_labels',
  CrosslyFees = 'crossly_fees',
  VaultFees = 'vault_fees'
}

export function GetFundingControlResponseDataEffectiveUsesItemFromJSON(json: any): GetFundingControlResponseDataEffectiveUsesItem {
  return GetFundingControlResponseDataEffectiveUsesItemFromJSONTyped(json, false);
}

export function GetFundingControlResponseDataEffectiveUsesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingControlResponseDataEffectiveUsesItem {
  return json as GetFundingControlResponseDataEffectiveUsesItem;
}

export function GetFundingControlResponseDataEffectiveUsesItemToJSON(value?: GetFundingControlResponseDataEffectiveUsesItem | null): any {
  return value as any;
}

