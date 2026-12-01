import { exists, mapValues } from '../../runtime.ts';
import {
  GetWeb3CrosslistQuoteResponseOpenseaFees,
  GetWeb3CrosslistQuoteResponseOpenseaFeesFromJSON,
  GetWeb3CrosslistQuoteResponseOpenseaFeesFromJSONTyped,
  GetWeb3CrosslistQuoteResponseOpenseaFeesToJSON,
} from './GetWeb3CrosslistQuoteResponseOpenseaFees.ts';

export interface GetWeb3CrosslistQuoteResponseOpensea {
  available: boolean;
  reason?: string | null;
  fees: Array<GetWeb3CrosslistQuoteResponseOpenseaFees>;
  zone?: string | null;
  conduitKey: string;
}

export function GetWeb3CrosslistQuoteResponseOpenseaFromJSON(json: any): GetWeb3CrosslistQuoteResponseOpensea {
  return GetWeb3CrosslistQuoteResponseOpenseaFromJSONTyped(json, false);
}

export function GetWeb3CrosslistQuoteResponseOpenseaFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CrosslistQuoteResponseOpensea {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'available': json['available'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'fees': ((json['fees'] as Array<any>).map(GetWeb3CrosslistQuoteResponseOpenseaFeesFromJSON)),
    'zone': !exists(json, 'zone') ? undefined : json['zone'],
    'conduitKey': json['conduitKey'],
  };
}

export function GetWeb3CrosslistQuoteResponseOpenseaToJSON(value?: GetWeb3CrosslistQuoteResponseOpensea | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'available': value.available,
    'reason': value.reason,
    'fees': ((value.fees as Array<any>).map(GetWeb3CrosslistQuoteResponseOpenseaFeesToJSON)),
    'zone': value.zone,
    'conduitKey': value.conduitKey,
  };
}

