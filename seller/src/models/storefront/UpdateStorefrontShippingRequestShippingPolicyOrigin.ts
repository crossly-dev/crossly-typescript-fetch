import { exists, mapValues } from '../../runtime.ts';
export interface UpdateStorefrontShippingRequestShippingPolicyOrigin {
  postalCode: string;
  country?: string;
}

export function UpdateStorefrontShippingRequestShippingPolicyOriginFromJSON(json: any): UpdateStorefrontShippingRequestShippingPolicyOrigin {
  return UpdateStorefrontShippingRequestShippingPolicyOriginFromJSONTyped(json, false);
}

export function UpdateStorefrontShippingRequestShippingPolicyOriginFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontShippingRequestShippingPolicyOrigin {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'postalCode': json['postalCode'],
    'country': !exists(json, 'country') ? undefined : json['country'],
  };
}

export function UpdateStorefrontShippingRequestShippingPolicyOriginToJSON(value?: UpdateStorefrontShippingRequestShippingPolicyOrigin | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'postalCode': value.postalCode,
    'country': value.country,
  };
}

