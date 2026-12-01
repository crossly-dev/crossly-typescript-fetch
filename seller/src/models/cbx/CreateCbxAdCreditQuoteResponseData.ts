import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxAdCreditQuoteResponseData {
  baseUnits: string;
  creditCents: number;
  centsPerToken: number;
}

export function CreateCbxAdCreditQuoteResponseDataFromJSON(json: any): CreateCbxAdCreditQuoteResponseData {
  return CreateCbxAdCreditQuoteResponseDataFromJSONTyped(json, false);
}

export function CreateCbxAdCreditQuoteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxAdCreditQuoteResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'baseUnits': json['baseUnits'],
    'creditCents': json['creditCents'],
    'centsPerToken': json['centsPerToken'],
  };
}

export function CreateCbxAdCreditQuoteResponseDataToJSON(value?: CreateCbxAdCreditQuoteResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'baseUnits': value.baseUnits,
    'creditCents': value.creditCents,
    'centsPerToken': value.centsPerToken,
  };
}

