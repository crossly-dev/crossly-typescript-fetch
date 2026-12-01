import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerWholesaleQuoteAcceptResponseData {
  quote: { [key: string]: any; };
  lines: number;
}

export function CreateBuyerWholesaleQuoteAcceptResponseDataFromJSON(json: any): CreateBuyerWholesaleQuoteAcceptResponseData {
  return CreateBuyerWholesaleQuoteAcceptResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerWholesaleQuoteAcceptResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWholesaleQuoteAcceptResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'quote': json['quote'],
    'lines': json['lines'],
  };
}

export function CreateBuyerWholesaleQuoteAcceptResponseDataToJSON(value?: CreateBuyerWholesaleQuoteAcceptResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'quote': value.quote,
    'lines': value.lines,
  };
}

