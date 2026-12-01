export enum GetFundingControlResponseDataPolicyAllowedUsesItem {
  Ads = 'ads',
  WholesaleOnCrossly = 'wholesale_on_crossly',
  VerifiedWholesaler = 'verified_wholesaler',
  ShippingLabels = 'shipping_labels',
  CrosslyFees = 'crossly_fees',
  VaultFees = 'vault_fees'
}

export function GetFundingControlResponseDataPolicyAllowedUsesItemFromJSON(json: any): GetFundingControlResponseDataPolicyAllowedUsesItem {
  return GetFundingControlResponseDataPolicyAllowedUsesItemFromJSONTyped(json, false);
}

export function GetFundingControlResponseDataPolicyAllowedUsesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingControlResponseDataPolicyAllowedUsesItem {
  return json as GetFundingControlResponseDataPolicyAllowedUsesItem;
}

export function GetFundingControlResponseDataPolicyAllowedUsesItemToJSON(value?: GetFundingControlResponseDataPolicyAllowedUsesItem | null): any {
  return value as any;
}

