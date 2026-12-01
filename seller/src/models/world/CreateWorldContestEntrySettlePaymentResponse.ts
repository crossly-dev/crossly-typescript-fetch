import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldContestEntrySettlePaymentResponseData,
  CreateWorldContestEntrySettlePaymentResponseDataFromJSON,
  CreateWorldContestEntrySettlePaymentResponseDataFromJSONTyped,
  CreateWorldContestEntrySettlePaymentResponseDataToJSON,
} from './CreateWorldContestEntrySettlePaymentResponseData.ts';

export interface CreateWorldContestEntrySettlePaymentResponse {
  data: CreateWorldContestEntrySettlePaymentResponseData;
}

export function CreateWorldContestEntrySettlePaymentResponseFromJSON(json: any): CreateWorldContestEntrySettlePaymentResponse {
  return CreateWorldContestEntrySettlePaymentResponseFromJSONTyped(json, false);
}

export function CreateWorldContestEntrySettlePaymentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldContestEntrySettlePaymentResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldContestEntrySettlePaymentResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldContestEntrySettlePaymentResponseToJSON(value?: CreateWorldContestEntrySettlePaymentResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldContestEntrySettlePaymentResponseDataToJSON(value.data),
  };
}

