import { exists, mapValues } from '../../runtime.ts';
import {
  GetPolicyResponseShipping,
  GetPolicyResponseShippingFromJSON,
  GetPolicyResponseShippingFromJSONTyped,
  GetPolicyResponseShippingToJSON,
} from './GetPolicyResponseShipping.ts';

export interface GetPolicyResponse {
  shipping: GetPolicyResponseShipping;
  _return: GetPolicyResponseShipping;
  payment: GetPolicyResponseShipping;
}

export function GetPolicyResponseFromJSON(json: any): GetPolicyResponse {
  return GetPolicyResponseFromJSONTyped(json, false);
}

export function GetPolicyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPolicyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shipping': GetPolicyResponseShippingFromJSON(json['shipping']),
    '_return': GetPolicyResponseShippingFromJSON(json['return']),
    'payment': GetPolicyResponseShippingFromJSON(json['payment']),
  };
}

export function GetPolicyResponseToJSON(value?: GetPolicyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'shipping': GetPolicyResponseShippingToJSON(value.shipping),
    'return': GetPolicyResponseShippingToJSON(value._return),
    'payment': GetPolicyResponseShippingToJSON(value.payment),
  };
}

