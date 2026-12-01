import { exists, mapValues } from '../../runtime.ts';
import {
  GetCreatorEntitlementResponseDataLimits,
  GetCreatorEntitlementResponseDataLimitsFromJSON,
  GetCreatorEntitlementResponseDataLimitsFromJSONTyped,
  GetCreatorEntitlementResponseDataLimitsToJSON,
} from './GetCreatorEntitlementResponseDataLimits.ts';

export interface GetCreatorEntitlementResponseData {
  tier?: string;
  requiredTier?: string;
  canAuthor?: boolean;
  grandfathered?: boolean;
  canReadAndGetPaid?: boolean;
  toolboxPaidAssets?: boolean;
  limits?: GetCreatorEntitlementResponseDataLimits;
  upgradeTier?: string | null;
  upgradeUrl?: string;
}

export function GetCreatorEntitlementResponseDataFromJSON(json: any): GetCreatorEntitlementResponseData {
  return GetCreatorEntitlementResponseDataFromJSONTyped(json, false);
}

export function GetCreatorEntitlementResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorEntitlementResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tier': !exists(json, 'tier') ? undefined : json['tier'],
    'requiredTier': !exists(json, 'requiredTier') ? undefined : json['requiredTier'],
    'canAuthor': !exists(json, 'canAuthor') ? undefined : json['canAuthor'],
    'grandfathered': !exists(json, 'grandfathered') ? undefined : json['grandfathered'],
    'canReadAndGetPaid': !exists(json, 'canReadAndGetPaid') ? undefined : json['canReadAndGetPaid'],
    'toolboxPaidAssets': !exists(json, 'toolboxPaidAssets') ? undefined : json['toolboxPaidAssets'],
    'limits': !exists(json, 'limits') ? undefined : GetCreatorEntitlementResponseDataLimitsFromJSON(json['limits']),
    'upgradeTier': !exists(json, 'upgradeTier') ? undefined : json['upgradeTier'],
    'upgradeUrl': !exists(json, 'upgradeUrl') ? undefined : json['upgradeUrl'],
  };
}

export function GetCreatorEntitlementResponseDataToJSON(value?: GetCreatorEntitlementResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tier': value.tier,
    'requiredTier': value.requiredTier,
    'canAuthor': value.canAuthor,
    'grandfathered': value.grandfathered,
    'canReadAndGetPaid': value.canReadAndGetPaid,
    'toolboxPaidAssets': value.toolboxPaidAssets,
    'limits': GetCreatorEntitlementResponseDataLimitsToJSON(value.limits),
    'upgradeTier': value.upgradeTier,
    'upgradeUrl': value.upgradeUrl,
  };
}

