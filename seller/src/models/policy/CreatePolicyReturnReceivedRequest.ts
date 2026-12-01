import { exists, mapValues } from '../../runtime.ts';
export interface CreatePolicyReturnReceivedRequest {
  refundAs?: CreatePolicyReturnReceivedRequestRefundAsEnum;
}

export enum CreatePolicyReturnReceivedRequestRefundAsEnum {
  Card = 'card',
  StoreCredit = 'store_credit'
}

export function CreatePolicyReturnReceivedRequestFromJSON(json: any): CreatePolicyReturnReceivedRequest {
  return CreatePolicyReturnReceivedRequestFromJSONTyped(json, false);
}

export function CreatePolicyReturnReceivedRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePolicyReturnReceivedRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'refundAs': !exists(json, 'refundAs') ? undefined : json['refundAs'],
  };
}

export function CreatePolicyReturnReceivedRequestToJSON(value?: CreatePolicyReturnReceivedRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'refundAs': value.refundAs,
  };
}

