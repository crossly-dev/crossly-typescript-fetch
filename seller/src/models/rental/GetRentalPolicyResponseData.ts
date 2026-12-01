import { exists, mapValues } from '../../runtime.ts';
import {
  GetRentalPolicyResponseDataPayment,
  GetRentalPolicyResponseDataPaymentFromJSON,
  GetRentalPolicyResponseDataPaymentFromJSONTyped,
  GetRentalPolicyResponseDataPaymentToJSON,
} from './GetRentalPolicyResponseDataPayment.ts';
import {
  GetRentalPolicyResponseDataReturn,
  GetRentalPolicyResponseDataReturnFromJSON,
  GetRentalPolicyResponseDataReturnFromJSONTyped,
  GetRentalPolicyResponseDataReturnToJSON,
} from './GetRentalPolicyResponseDataReturn.ts';

export interface GetRentalPolicyResponseData {
  _return: GetRentalPolicyResponseDataReturn;
  payment: GetRentalPolicyResponseDataPayment;
  /**
   * The offer's own return text, when the seller wrote one: it overrides the policy's return line.
   */
  returnPolicyOverride?: string | null;
  /**
   * What the renter reads as the return policy: the override, else the policy's line.
   */
  returnPolicyText?: string | null;
}

export function GetRentalPolicyResponseDataFromJSON(json: any): GetRentalPolicyResponseData {
  return GetRentalPolicyResponseDataFromJSONTyped(json, false);
}

export function GetRentalPolicyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalPolicyResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    '_return': GetRentalPolicyResponseDataReturnFromJSON(json['return']),
    'payment': GetRentalPolicyResponseDataPaymentFromJSON(json['payment']),
    'returnPolicyOverride': !exists(json, 'returnPolicyOverride') ? undefined : json['returnPolicyOverride'],
    'returnPolicyText': !exists(json, 'returnPolicyText') ? undefined : json['returnPolicyText'],
  };
}

export function GetRentalPolicyResponseDataToJSON(value?: GetRentalPolicyResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'return': GetRentalPolicyResponseDataReturnToJSON(value._return),
    'payment': GetRentalPolicyResponseDataPaymentToJSON(value.payment),
    'returnPolicyOverride': value.returnPolicyOverride,
    'returnPolicyText': value.returnPolicyText,
  };
}

