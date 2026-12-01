import { exists, mapValues } from '../../runtime.ts';
export interface CreateBillingUpgradeRequest {
  tier: CreateBillingUpgradeRequestTierEnum;
  interval?: CreateBillingUpgradeRequestIntervalEnum;
  separate?: boolean;
}

export enum CreateBillingUpgradeRequestTierEnum {
  Starter = 'starter',
  Pro = 'pro',
  Business = 'business',
  Scale = 'scale'
}/**
*/
export enum CreateBillingUpgradeRequestIntervalEnum {
  Monthly = 'monthly',
  Yearly = 'yearly'
}

export function CreateBillingUpgradeRequestFromJSON(json: any): CreateBillingUpgradeRequest {
  return CreateBillingUpgradeRequestFromJSONTyped(json, false);
}

export function CreateBillingUpgradeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBillingUpgradeRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tier': json['tier'],
    'interval': !exists(json, 'interval') ? undefined : json['interval'],
    'separate': !exists(json, 'separate') ? undefined : json['separate'],
  };
}

export function CreateBillingUpgradeRequestToJSON(value?: CreateBillingUpgradeRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tier': value.tier,
    'interval': value.interval,
    'separate': value.separate,
  };
}

