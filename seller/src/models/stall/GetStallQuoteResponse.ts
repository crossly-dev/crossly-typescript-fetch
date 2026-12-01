import { exists, mapValues } from '../../runtime.ts';
import {
  GetStallQuoteResponseQuote,
  GetStallQuoteResponseQuoteFromJSON,
  GetStallQuoteResponseQuoteFromJSONTyped,
  GetStallQuoteResponseQuoteToJSON,
} from './GetStallQuoteResponseQuote.ts';

export interface GetStallQuoteResponse {
  quote: GetStallQuoteResponseQuote;
}

export function GetStallQuoteResponseFromJSON(json: any): GetStallQuoteResponse {
  return GetStallQuoteResponseFromJSONTyped(json, false);
}

export function GetStallQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStallQuoteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'quote': GetStallQuoteResponseQuoteFromJSON(json['quote']),
  };
}

export function GetStallQuoteResponseToJSON(value?: GetStallQuoteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'quote': GetStallQuoteResponseQuoteToJSON(value.quote),
  };
}

