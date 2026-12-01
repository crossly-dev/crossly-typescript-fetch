import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldContestEntrySettlePaymentResponseData {
  paymentState: string;
}

export function CreateWorldContestEntrySettlePaymentResponseDataFromJSON(json: any): CreateWorldContestEntrySettlePaymentResponseData {
  return CreateWorldContestEntrySettlePaymentResponseDataFromJSONTyped(json, false);
}

export function CreateWorldContestEntrySettlePaymentResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldContestEntrySettlePaymentResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'paymentState': json['paymentState'],
  };
}

export function CreateWorldContestEntrySettlePaymentResponseDataToJSON(value?: CreateWorldContestEntrySettlePaymentResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'paymentState': value.paymentState,
  };
}

