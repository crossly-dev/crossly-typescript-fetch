import { exists, mapValues } from '../../runtime.ts';
export interface UpdateBillingUsagePolicyRequest {
  atLimit: UpdateBillingUsagePolicyRequestAtLimitEnum;
}

export enum UpdateBillingUsagePolicyRequestAtLimitEnum {
  Notify = 'notify',
  PauseLowPriority = 'pause_low_priority'
}

export function UpdateBillingUsagePolicyRequestFromJSON(json: any): UpdateBillingUsagePolicyRequest {
  return UpdateBillingUsagePolicyRequestFromJSONTyped(json, false);
}

export function UpdateBillingUsagePolicyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBillingUsagePolicyRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'atLimit': json['atLimit'],
  };
}

export function UpdateBillingUsagePolicyRequestToJSON(value?: UpdateBillingUsagePolicyRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'atLimit': value.atLimit,
  };
}

