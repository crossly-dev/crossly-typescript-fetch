import { exists, mapValues } from '../../runtime.ts';
/**
 * Wholesale LTL freight.
 */
export interface UpdateStorefrontShippingRequestShippingPolicyFreight {
  enabled: boolean;
  palletThresholdLbs?: number | null;
  quoteOnly?: boolean;
}

export function UpdateStorefrontShippingRequestShippingPolicyFreightFromJSON(json: any): UpdateStorefrontShippingRequestShippingPolicyFreight {
  return UpdateStorefrontShippingRequestShippingPolicyFreightFromJSONTyped(json, false);
}

export function UpdateStorefrontShippingRequestShippingPolicyFreightFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontShippingRequestShippingPolicyFreight {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'enabled': json['enabled'],
    'palletThresholdLbs': !exists(json, 'palletThresholdLbs') ? undefined : json['palletThresholdLbs'],
    'quoteOnly': !exists(json, 'quoteOnly') ? undefined : json['quoteOnly'],
  };
}

export function UpdateStorefrontShippingRequestShippingPolicyFreightToJSON(value?: UpdateStorefrontShippingRequestShippingPolicyFreight | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'enabled': value.enabled,
    'palletThresholdLbs': value.palletThresholdLbs,
    'quoteOnly': value.quoteOnly,
  };
}

