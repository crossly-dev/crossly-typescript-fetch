import { exists, mapValues } from '../../runtime.ts';
/**
 * The currency prices go out in, and when it had to fall back to USD, the one asked for.
 */
export interface GetProductFeedReportResponseCurrency {
  code: string;
  rate: number;
  asOf?: string | null;
  fallbackFrom?: string | null;
}

export function GetProductFeedReportResponseCurrencyFromJSON(json: any): GetProductFeedReportResponseCurrency {
  return GetProductFeedReportResponseCurrencyFromJSONTyped(json, false);
}

export function GetProductFeedReportResponseCurrencyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductFeedReportResponseCurrency {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'code': json['code'],
    'rate': json['rate'],
    'asOf': !exists(json, 'asOf') ? undefined : json['asOf'],
    'fallbackFrom': !exists(json, 'fallbackFrom') ? undefined : json['fallbackFrom'],
  };
}

export function GetProductFeedReportResponseCurrencyToJSON(value?: GetProductFeedReportResponseCurrency | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'code': value.code,
    'rate': value.rate,
    'asOf': value.asOf,
    'fallbackFrom': value.fallbackFrom,
  };
}

