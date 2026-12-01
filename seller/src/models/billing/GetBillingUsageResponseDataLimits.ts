import { exists, mapValues } from '../../runtime.ts';
export interface GetBillingUsageResponseDataLimits {
  key?: GetBillingUsageResponseDataLimitsKeyEnum;
  label?: string;
  used?: number;
  limit?: number | null;
  atLimit?: boolean;
  overLimit?: boolean;
  upgradeTier?: string | null;
  resetsAt?: Date | null;
}

export enum GetBillingUsageResponseDataLimitsKeyEnum {
  ItemsPerMonth = 'itemsPerMonth',
  CrosspostsPerMonth = 'crosspostsPerMonth',
  AutomationRules = 'automationRules',
  AiEnhancements = 'aiEnhancements',
  VisionCallsPerMonth = 'visionCallsPerMonth',
  Accounts = 'accounts'
}

export function GetBillingUsageResponseDataLimitsFromJSON(json: any): GetBillingUsageResponseDataLimits {
  return GetBillingUsageResponseDataLimitsFromJSONTyped(json, false);
}

export function GetBillingUsageResponseDataLimitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBillingUsageResponseDataLimits {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': !exists(json, 'key') ? undefined : json['key'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'used': !exists(json, 'used') ? undefined : json['used'],
    'limit': !exists(json, 'limit') ? undefined : json['limit'],
    'atLimit': !exists(json, 'atLimit') ? undefined : json['atLimit'],
    'overLimit': !exists(json, 'overLimit') ? undefined : json['overLimit'],
    'upgradeTier': !exists(json, 'upgradeTier') ? undefined : json['upgradeTier'],
    'resetsAt': !exists(json, 'resetsAt') ? undefined : (json['resetsAt'] === null ? null : new Date(json['resetsAt'])),
  };
}

export function GetBillingUsageResponseDataLimitsToJSON(value?: GetBillingUsageResponseDataLimits | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'label': value.label,
    'used': value.used,
    'limit': value.limit,
    'atLimit': value.atLimit,
    'overLimit': value.overLimit,
    'upgradeTier': value.upgradeTier,
    'resetsAt': value.resetsAt === undefined ? undefined : (value.resetsAt === null ? null : value.resetsAt.toISOString()),
  };
}

