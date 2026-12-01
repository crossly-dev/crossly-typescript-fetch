import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingRequestPolicies {
  returnPresetId?: string | null;
  shippingPresetId?: string | null;
  paymentPresetId?: string | null;
}

export function CreateListingRequestPoliciesFromJSON(json: any): CreateListingRequestPolicies {
  return CreateListingRequestPoliciesFromJSONTyped(json, false);
}

export function CreateListingRequestPoliciesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingRequestPolicies {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'returnPresetId': !exists(json, 'returnPresetId') ? undefined : json['returnPresetId'],
    'shippingPresetId': !exists(json, 'shippingPresetId') ? undefined : json['shippingPresetId'],
    'paymentPresetId': !exists(json, 'paymentPresetId') ? undefined : json['paymentPresetId'],
  };
}

export function CreateListingRequestPoliciesToJSON(value?: CreateListingRequestPolicies | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'returnPresetId': value.returnPresetId,
    'shippingPresetId': value.shippingPresetId,
    'paymentPresetId': value.paymentPresetId,
  };
}

