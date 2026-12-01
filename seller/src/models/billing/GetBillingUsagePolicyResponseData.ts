import { exists, mapValues } from '../../runtime.ts';
export interface GetBillingUsagePolicyResponseData {
  storefrontId?: string;
  atLimit?: GetBillingUsagePolicyResponseDataAtLimitEnum;
  pausedUntil?: Date | null;
  pausedBy?: GetBillingUsagePolicyResponseDataPausedByEnum;
}

export enum GetBillingUsagePolicyResponseDataAtLimitEnum {
  Notify = 'notify',
  PauseLowPriority = 'pause_low_priority'
}/**
*/
export enum GetBillingUsagePolicyResponseDataPausedByEnum {
  ItemsPerMonth = 'itemsPerMonth',
  CrosspostsPerMonth = 'crosspostsPerMonth',
  AutomationRules = 'automationRules',
  AiEnhancements = 'aiEnhancements',
  VisionCallsPerMonth = 'visionCallsPerMonth',
  Accounts = 'accounts'
}

export function GetBillingUsagePolicyResponseDataFromJSON(json: any): GetBillingUsagePolicyResponseData {
  return GetBillingUsagePolicyResponseDataFromJSONTyped(json, false);
}

export function GetBillingUsagePolicyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBillingUsagePolicyResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'atLimit': !exists(json, 'atLimit') ? undefined : json['atLimit'],
    'pausedUntil': !exists(json, 'pausedUntil') ? undefined : (json['pausedUntil'] === null ? null : new Date(json['pausedUntil'])),
    'pausedBy': !exists(json, 'pausedBy') ? undefined : json['pausedBy'],
  };
}

export function GetBillingUsagePolicyResponseDataToJSON(value?: GetBillingUsagePolicyResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'storefrontId': value.storefrontId,
    'atLimit': value.atLimit,
    'pausedUntil': value.pausedUntil === undefined ? undefined : (value.pausedUntil === null ? null : value.pausedUntil.toISOString()),
    'pausedBy': value.pausedBy,
  };
}

