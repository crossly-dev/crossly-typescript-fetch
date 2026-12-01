import { exists, mapValues } from '../../runtime.ts';
export interface CreateFundingApplyRequestUseBreakdown {
  use: CreateFundingApplyRequestUseBreakdownUseEnum;
  cents: number;
}

export enum CreateFundingApplyRequestUseBreakdownUseEnum {
  Ads = 'ads',
  WholesaleOnCrossly = 'wholesale_on_crossly',
  VerifiedWholesaler = 'verified_wholesaler',
  ShippingLabels = 'shipping_labels',
  CrosslyFees = 'crossly_fees',
  VaultFees = 'vault_fees'
}

export function CreateFundingApplyRequestUseBreakdownFromJSON(json: any): CreateFundingApplyRequestUseBreakdown {
  return CreateFundingApplyRequestUseBreakdownFromJSONTyped(json, false);
}

export function CreateFundingApplyRequestUseBreakdownFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingApplyRequestUseBreakdown {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'use': json['use'],
    'cents': json['cents'],
  };
}

export function CreateFundingApplyRequestUseBreakdownToJSON(value?: CreateFundingApplyRequestUseBreakdown | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'use': value.use,
    'cents': value.cents,
  };
}

