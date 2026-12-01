export enum CreateFundingApplyRequestUsesItem {
  Ads = 'ads',
  WholesaleOnCrossly = 'wholesale_on_crossly',
  VerifiedWholesaler = 'verified_wholesaler',
  ShippingLabels = 'shipping_labels',
  CrosslyFees = 'crossly_fees',
  VaultFees = 'vault_fees'
}

export function CreateFundingApplyRequestUsesItemFromJSON(json: any): CreateFundingApplyRequestUsesItem {
  return CreateFundingApplyRequestUsesItemFromJSONTyped(json, false);
}

export function CreateFundingApplyRequestUsesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingApplyRequestUsesItem {
  return json as CreateFundingApplyRequestUsesItem;
}

export function CreateFundingApplyRequestUsesItemToJSON(value?: CreateFundingApplyRequestUsesItem | null): any {
  return value as any;
}

