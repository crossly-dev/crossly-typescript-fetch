import { exists, mapValues } from '../../runtime.ts';
export interface CreatePolicyReturnReceivedResponseData {
  refundCents: number;
  storeCreditCents?: number | null;
}

export function CreatePolicyReturnReceivedResponseDataFromJSON(json: any): CreatePolicyReturnReceivedResponseData {
  return CreatePolicyReturnReceivedResponseDataFromJSONTyped(json, false);
}

export function CreatePolicyReturnReceivedResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePolicyReturnReceivedResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'refundCents': json['refundCents'],
    'storeCreditCents': !exists(json, 'storeCreditCents') ? undefined : json['storeCreditCents'],
  };
}

export function CreatePolicyReturnReceivedResponseDataToJSON(value?: CreatePolicyReturnReceivedResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'refundCents': value.refundCents,
    'storeCreditCents': value.storeCreditCents,
  };
}

