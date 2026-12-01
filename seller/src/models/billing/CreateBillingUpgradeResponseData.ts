import { exists, mapValues } from '../../runtime.ts';
export interface CreateBillingUpgradeResponseData {
  checkoutUrl?: string | null;
  tier: CreateBillingUpgradeResponseDataTierEnum;
  interval: CreateBillingUpgradeResponseDataIntervalEnum;
  charged: boolean;
}

export enum CreateBillingUpgradeResponseDataTierEnum {
  Scale = 'scale',
  Business = 'business',
  Starter = 'starter',
  Pro = 'pro'
}/**
*/
export enum CreateBillingUpgradeResponseDataIntervalEnum {
  Monthly = 'monthly',
  Yearly = 'yearly'
}

export function CreateBillingUpgradeResponseDataFromJSON(json: any): CreateBillingUpgradeResponseData {
  return CreateBillingUpgradeResponseDataFromJSONTyped(json, false);
}

export function CreateBillingUpgradeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBillingUpgradeResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'checkoutUrl': !exists(json, 'checkoutUrl') ? undefined : json['checkoutUrl'],
    'tier': json['tier'],
    'interval': json['interval'],
    'charged': json['charged'],
  };
}

export function CreateBillingUpgradeResponseDataToJSON(value?: CreateBillingUpgradeResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'checkoutUrl': value.checkoutUrl,
    'tier': value.tier,
    'interval': value.interval,
    'charged': value.charged,
  };
}

