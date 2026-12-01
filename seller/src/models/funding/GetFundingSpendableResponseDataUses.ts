import { exists, mapValues } from '../../runtime.ts';
export interface GetFundingSpendableResponseDataUses {
  use: GetFundingSpendableResponseDataUsesUseEnum;
  label: string;
  spendableCents: number;
}

export enum GetFundingSpendableResponseDataUsesUseEnum {
  Ads = 'ads',
  WholesaleOnCrossly = 'wholesale_on_crossly',
  VerifiedWholesaler = 'verified_wholesaler',
  ShippingLabels = 'shipping_labels',
  CrosslyFees = 'crossly_fees',
  VaultFees = 'vault_fees'
}

export function GetFundingSpendableResponseDataUsesFromJSON(json: any): GetFundingSpendableResponseDataUses {
  return GetFundingSpendableResponseDataUsesFromJSONTyped(json, false);
}

export function GetFundingSpendableResponseDataUsesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingSpendableResponseDataUses {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'use': json['use'],
    'label': json['label'],
    'spendableCents': json['spendableCents'],
  };
}

export function GetFundingSpendableResponseDataUsesToJSON(value?: GetFundingSpendableResponseDataUses | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'use': value.use,
    'label': value.label,
    'spendableCents': value.spendableCents,
  };
}

