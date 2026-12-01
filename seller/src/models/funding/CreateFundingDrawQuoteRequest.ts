import { exists, mapValues } from '../../runtime.ts';
export interface CreateFundingDrawQuoteRequest {
  amountCents: number;
}

export function CreateFundingDrawQuoteRequestFromJSON(json: any): CreateFundingDrawQuoteRequest {
  return CreateFundingDrawQuoteRequestFromJSONTyped(json, false);
}

export function CreateFundingDrawQuoteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingDrawQuoteRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'amountCents': json['amountCents'],
  };
}

export function CreateFundingDrawQuoteRequestToJSON(value?: CreateFundingDrawQuoteRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'amountCents': value.amountCents,
  };
}

