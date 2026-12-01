import { exists, mapValues } from '../../runtime.ts';
/**
 * Same-day local courier (api-orders services/courier.ts).
 */
export interface UpdateStorefrontShippingRequestShippingPolicyCourier {
  enabled: boolean;
  radiusMiles?: number | null;
  feeCents?: number | null;
  /**
   * Last order time for same-day, the seller's local clock.
   */
  cutoffLocal?: string | null;
}

export function UpdateStorefrontShippingRequestShippingPolicyCourierFromJSON(json: any): UpdateStorefrontShippingRequestShippingPolicyCourier {
  return UpdateStorefrontShippingRequestShippingPolicyCourierFromJSONTyped(json, false);
}

export function UpdateStorefrontShippingRequestShippingPolicyCourierFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontShippingRequestShippingPolicyCourier {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'enabled': json['enabled'],
    'radiusMiles': !exists(json, 'radiusMiles') ? undefined : json['radiusMiles'],
    'feeCents': !exists(json, 'feeCents') ? undefined : json['feeCents'],
    'cutoffLocal': !exists(json, 'cutoffLocal') ? undefined : json['cutoffLocal'],
  };
}

export function UpdateStorefrontShippingRequestShippingPolicyCourierToJSON(value?: UpdateStorefrontShippingRequestShippingPolicyCourier | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'enabled': value.enabled,
    'radiusMiles': value.radiusMiles,
    'feeCents': value.feeCents,
    'cutoffLocal': value.cutoffLocal,
  };
}

