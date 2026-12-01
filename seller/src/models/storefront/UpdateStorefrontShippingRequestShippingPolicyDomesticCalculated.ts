import { exists, mapValues } from '../../runtime.ts';
export interface UpdateStorefrontShippingRequestShippingPolicyDomesticCalculated {
  enabled: boolean;
  services?: Array<string>;
  handlingFeeCents?: number;
  autoPurchaseLabel?: boolean;
}

export function UpdateStorefrontShippingRequestShippingPolicyDomesticCalculatedFromJSON(json: any): UpdateStorefrontShippingRequestShippingPolicyDomesticCalculated {
  return UpdateStorefrontShippingRequestShippingPolicyDomesticCalculatedFromJSONTyped(json, false);
}

export function UpdateStorefrontShippingRequestShippingPolicyDomesticCalculatedFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontShippingRequestShippingPolicyDomesticCalculated {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'enabled': json['enabled'],
    'services': !exists(json, 'services') ? undefined : json['services'],
    'handlingFeeCents': !exists(json, 'handlingFeeCents') ? undefined : json['handlingFeeCents'],
    'autoPurchaseLabel': !exists(json, 'autoPurchaseLabel') ? undefined : json['autoPurchaseLabel'],
  };
}

export function UpdateStorefrontShippingRequestShippingPolicyDomesticCalculatedToJSON(value?: UpdateStorefrontShippingRequestShippingPolicyDomesticCalculated | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'enabled': value.enabled,
    'services': value.services,
    'handlingFeeCents': value.handlingFeeCents,
    'autoPurchaseLabel': value.autoPurchaseLabel,
  };
}

