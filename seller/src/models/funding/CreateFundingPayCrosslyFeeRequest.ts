import { exists, mapValues } from '../../runtime.ts';
export interface CreateFundingPayCrosslyFeeRequest {
  invoiceId: string;
}

export function CreateFundingPayCrosslyFeeRequestFromJSON(json: any): CreateFundingPayCrosslyFeeRequest {
  return CreateFundingPayCrosslyFeeRequestFromJSONTyped(json, false);
}

export function CreateFundingPayCrosslyFeeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingPayCrosslyFeeRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'invoiceId': json['invoiceId'],
  };
}

export function CreateFundingPayCrosslyFeeRequestToJSON(value?: CreateFundingPayCrosslyFeeRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'invoiceId': value.invoiceId,
  };
}

