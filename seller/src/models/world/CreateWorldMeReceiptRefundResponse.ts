import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldMeReceiptRefundResponseData,
  CreateWorldMeReceiptRefundResponseDataFromJSON,
  CreateWorldMeReceiptRefundResponseDataFromJSONTyped,
  CreateWorldMeReceiptRefundResponseDataToJSON,
} from './CreateWorldMeReceiptRefundResponseData.ts';

export interface CreateWorldMeReceiptRefundResponse {
  data: CreateWorldMeReceiptRefundResponseData;
}

export function CreateWorldMeReceiptRefundResponseFromJSON(json: any): CreateWorldMeReceiptRefundResponse {
  return CreateWorldMeReceiptRefundResponseFromJSONTyped(json, false);
}

export function CreateWorldMeReceiptRefundResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldMeReceiptRefundResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldMeReceiptRefundResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldMeReceiptRefundResponseToJSON(value?: CreateWorldMeReceiptRefundResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldMeReceiptRefundResponseDataToJSON(value.data),
  };
}

