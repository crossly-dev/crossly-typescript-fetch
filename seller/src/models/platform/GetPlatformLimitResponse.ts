import { exists, mapValues } from '../../runtime.ts';
import {
  GetPlatformLimitResponseEbay,
  GetPlatformLimitResponseEbayFromJSON,
  GetPlatformLimitResponseEbayFromJSONTyped,
  GetPlatformLimitResponseEbayToJSON,
} from './GetPlatformLimitResponseEbay.ts';
import {
  GetPlatformLimitResponseEtsy,
  GetPlatformLimitResponseEtsyFromJSON,
  GetPlatformLimitResponseEtsyFromJSONTyped,
  GetPlatformLimitResponseEtsyToJSON,
} from './GetPlatformLimitResponseEtsy.ts';

export interface GetPlatformLimitResponse {
  ebay?: GetPlatformLimitResponseEbay | null;
  etsy?: GetPlatformLimitResponseEtsy | null;
}

export function GetPlatformLimitResponseFromJSON(json: any): GetPlatformLimitResponse {
  return GetPlatformLimitResponseFromJSONTyped(json, false);
}

export function GetPlatformLimitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPlatformLimitResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ebay': !exists(json, 'ebay') ? undefined : GetPlatformLimitResponseEbayFromJSON(json['ebay']),
    'etsy': !exists(json, 'etsy') ? undefined : GetPlatformLimitResponseEtsyFromJSON(json['etsy']),
  };
}

export function GetPlatformLimitResponseToJSON(value?: GetPlatformLimitResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ebay': GetPlatformLimitResponseEbayToJSON(value.ebay),
    'etsy': GetPlatformLimitResponseEtsyToJSON(value.etsy),
  };
}

