import { exists, mapValues } from '../../runtime.ts';
/**
 * PLAN_LIMITS with Infinity as null (JSON has no Infinity).
 */
export interface ListBillingPlansItemLimits {
  itemsPerMonth?: number | null;
  crosspostsPerMonth?: number | null;
  automationRules?: number | null;
  emailSaleDetection: boolean;
  aiEnhancements?: number | null;
  bulkActions: boolean;
  teamMode: boolean;
  /**
   * Magic List photo identifications a month.
   */
  visionCallsPerMonth?: number | null;
  /**
   * Connection addresses (region slots) included before the extra-account add-on.
   */
  includedAccounts: number;
}

export function ListBillingPlansItemLimitsFromJSON(json: any): ListBillingPlansItemLimits {
  return ListBillingPlansItemLimitsFromJSONTyped(json, false);
}

export function ListBillingPlansItemLimitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBillingPlansItemLimits {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'itemsPerMonth': !exists(json, 'itemsPerMonth') ? undefined : json['itemsPerMonth'],
    'crosspostsPerMonth': !exists(json, 'crosspostsPerMonth') ? undefined : json['crosspostsPerMonth'],
    'automationRules': !exists(json, 'automationRules') ? undefined : json['automationRules'],
    'emailSaleDetection': json['emailSaleDetection'],
    'aiEnhancements': !exists(json, 'aiEnhancements') ? undefined : json['aiEnhancements'],
    'bulkActions': json['bulkActions'],
    'teamMode': json['teamMode'],
    'visionCallsPerMonth': !exists(json, 'visionCallsPerMonth') ? undefined : json['visionCallsPerMonth'],
    'includedAccounts': json['includedAccounts'],
  };
}

export function ListBillingPlansItemLimitsToJSON(value?: ListBillingPlansItemLimits | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'itemsPerMonth': value.itemsPerMonth,
    'crosspostsPerMonth': value.crosspostsPerMonth,
    'automationRules': value.automationRules,
    'emailSaleDetection': value.emailSaleDetection,
    'aiEnhancements': value.aiEnhancements,
    'bulkActions': value.bulkActions,
    'teamMode': value.teamMode,
    'visionCallsPerMonth': value.visionCallsPerMonth,
    'includedAccounts': value.includedAccounts,
  };
}

