import { exists, mapValues } from '../../runtime.ts';
export interface UpdateListingRequestPolicies {
  returnPresetId?: string | null;
  shippingPresetId?: string | null;
  paymentPresetId?: string | null;
}

export function UpdateListingRequestPoliciesFromJSON(json: any): UpdateListingRequestPolicies {
  return UpdateListingRequestPoliciesFromJSONTyped(json, false);
}

export function UpdateListingRequestPoliciesFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingRequestPolicies {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'returnPresetId': !exists(json, 'returnPresetId') ? undefined : json['returnPresetId'],
    'shippingPresetId': !exists(json, 'shippingPresetId') ? undefined : json['shippingPresetId'],
    'paymentPresetId': !exists(json, 'paymentPresetId') ? undefined : json['paymentPresetId'],
  };
}

export function UpdateListingRequestPoliciesToJSON(value?: UpdateListingRequestPolicies | null): any {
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

