import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldMeReceiptRefundResponseData {
  refundedCents: number;
}

export function CreateWorldMeReceiptRefundResponseDataFromJSON(json: any): CreateWorldMeReceiptRefundResponseData {
  return CreateWorldMeReceiptRefundResponseDataFromJSONTyped(json, false);
}

export function CreateWorldMeReceiptRefundResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldMeReceiptRefundResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'refundedCents': json['refundedCents'],
  };
}

export function CreateWorldMeReceiptRefundResponseDataToJSON(value?: CreateWorldMeReceiptRefundResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'refundedCents': value.refundedCents,
  };
}

