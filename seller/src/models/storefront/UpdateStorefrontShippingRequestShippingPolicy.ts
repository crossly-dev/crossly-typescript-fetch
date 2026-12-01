import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateStorefrontShippingRequestShippingPolicyCourier,
  UpdateStorefrontShippingRequestShippingPolicyCourierFromJSON,
  UpdateStorefrontShippingRequestShippingPolicyCourierFromJSONTyped,
  UpdateStorefrontShippingRequestShippingPolicyCourierToJSON,
} from './UpdateStorefrontShippingRequestShippingPolicyCourier.ts';
import {
  UpdateStorefrontShippingRequestShippingPolicyDomestic,
  UpdateStorefrontShippingRequestShippingPolicyDomesticFromJSON,
  UpdateStorefrontShippingRequestShippingPolicyDomesticFromJSONTyped,
  UpdateStorefrontShippingRequestShippingPolicyDomesticToJSON,
} from './UpdateStorefrontShippingRequestShippingPolicyDomestic.ts';
import {
  UpdateStorefrontShippingRequestShippingPolicyFreight,
  UpdateStorefrontShippingRequestShippingPolicyFreightFromJSON,
  UpdateStorefrontShippingRequestShippingPolicyFreightFromJSONTyped,
  UpdateStorefrontShippingRequestShippingPolicyFreightToJSON,
} from './UpdateStorefrontShippingRequestShippingPolicyFreight.ts';
import {
  UpdateStorefrontShippingRequestShippingPolicyInternational,
  UpdateStorefrontShippingRequestShippingPolicyInternationalFromJSON,
  UpdateStorefrontShippingRequestShippingPolicyInternationalFromJSONTyped,
  UpdateStorefrontShippingRequestShippingPolicyInternationalToJSON,
} from './UpdateStorefrontShippingRequestShippingPolicyInternational.ts';
import {
  UpdateStorefrontShippingRequestShippingPolicyLocationRules,
  UpdateStorefrontShippingRequestShippingPolicyLocationRulesFromJSON,
  UpdateStorefrontShippingRequestShippingPolicyLocationRulesFromJSONTyped,
  UpdateStorefrontShippingRequestShippingPolicyLocationRulesToJSON,
} from './UpdateStorefrontShippingRequestShippingPolicyLocationRules.ts';
import {
  UpdateStorefrontShippingRequestShippingPolicyOrigin,
  UpdateStorefrontShippingRequestShippingPolicyOriginFromJSON,
  UpdateStorefrontShippingRequestShippingPolicyOriginFromJSONTyped,
  UpdateStorefrontShippingRequestShippingPolicyOriginToJSON,
} from './UpdateStorefrontShippingRequestShippingPolicyOrigin.ts';
import {
  UpdateStorefrontShippingRequestShippingPolicyPackageInfo,
  UpdateStorefrontShippingRequestShippingPolicyPackageInfoFromJSON,
  UpdateStorefrontShippingRequestShippingPolicyPackageInfoFromJSONTyped,
  UpdateStorefrontShippingRequestShippingPolicyPackageInfoToJSON,
} from './UpdateStorefrontShippingRequestShippingPolicyPackageInfo.ts';

/**
 * Replaces the whole policy; null clears it.
 */
export interface UpdateStorefrontShippingRequestShippingPolicy {
  handlingTimeDays: number;
  domestic: UpdateStorefrontShippingRequestShippingPolicyDomestic;
  international: UpdateStorefrontShippingRequestShippingPolicyInternational;
  localPickup: boolean;
  /**
   * Shown to a buyer who picks local pickup (§0.1).
   */
  pickupInstructions?: string | null;
  courier?: UpdateStorefrontShippingRequestShippingPolicyCourier;
  freight?: UpdateStorefrontShippingRequestShippingPolicyFreight;
  origin?: UpdateStorefrontShippingRequestShippingPolicyOrigin;
  packageInfo?: UpdateStorefrontShippingRequestShippingPolicyPackageInfo | null;
  locationRules?: UpdateStorefrontShippingRequestShippingPolicyLocationRules;
}

export function UpdateStorefrontShippingRequestShippingPolicyFromJSON(json: any): UpdateStorefrontShippingRequestShippingPolicy {
  return UpdateStorefrontShippingRequestShippingPolicyFromJSONTyped(json, false);
}

export function UpdateStorefrontShippingRequestShippingPolicyFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontShippingRequestShippingPolicy {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'handlingTimeDays': json['handlingTimeDays'],
    'domestic': UpdateStorefrontShippingRequestShippingPolicyDomesticFromJSON(json['domestic']),
    'international': UpdateStorefrontShippingRequestShippingPolicyInternationalFromJSON(json['international']),
    'localPickup': json['localPickup'],
    'pickupInstructions': !exists(json, 'pickupInstructions') ? undefined : json['pickupInstructions'],
    'courier': !exists(json, 'courier') ? undefined : UpdateStorefrontShippingRequestShippingPolicyCourierFromJSON(json['courier']),
    'freight': !exists(json, 'freight') ? undefined : UpdateStorefrontShippingRequestShippingPolicyFreightFromJSON(json['freight']),
    'origin': !exists(json, 'origin') ? undefined : UpdateStorefrontShippingRequestShippingPolicyOriginFromJSON(json['origin']),
    'packageInfo': !exists(json, 'packageInfo') ? undefined : UpdateStorefrontShippingRequestShippingPolicyPackageInfoFromJSON(json['packageInfo']),
    'locationRules': !exists(json, 'locationRules') ? undefined : UpdateStorefrontShippingRequestShippingPolicyLocationRulesFromJSON(json['locationRules']),
  };
}

export function UpdateStorefrontShippingRequestShippingPolicyToJSON(value?: UpdateStorefrontShippingRequestShippingPolicy | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'handlingTimeDays': value.handlingTimeDays,
    'domestic': UpdateStorefrontShippingRequestShippingPolicyDomesticToJSON(value.domestic),
    'international': UpdateStorefrontShippingRequestShippingPolicyInternationalToJSON(value.international),
    'localPickup': value.localPickup,
    'pickupInstructions': value.pickupInstructions,
    'courier': UpdateStorefrontShippingRequestShippingPolicyCourierToJSON(value.courier),
    'freight': UpdateStorefrontShippingRequestShippingPolicyFreightToJSON(value.freight),
    'origin': UpdateStorefrontShippingRequestShippingPolicyOriginToJSON(value.origin),
    'packageInfo': UpdateStorefrontShippingRequestShippingPolicyPackageInfoToJSON(value.packageInfo),
    'locationRules': UpdateStorefrontShippingRequestShippingPolicyLocationRulesToJSON(value.locationRules),
  };
}

