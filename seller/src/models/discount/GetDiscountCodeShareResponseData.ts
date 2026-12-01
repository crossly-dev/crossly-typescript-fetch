import { exists, mapValues } from '../../runtime.ts';
export interface GetDiscountCodeShareResponseData {
  code: string;
  url: string;
  storeSlug?: string | null;
  qrDataUrl: string;
}

export function GetDiscountCodeShareResponseDataFromJSON(json: any): GetDiscountCodeShareResponseData {
  return GetDiscountCodeShareResponseDataFromJSONTyped(json, false);
}

export function GetDiscountCodeShareResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDiscountCodeShareResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'code': json['code'],
    'url': json['url'],
    'storeSlug': !exists(json, 'storeSlug') ? undefined : json['storeSlug'],
    'qrDataUrl': json['qrDataUrl'],
  };
}

export function GetDiscountCodeShareResponseDataToJSON(value?: GetDiscountCodeShareResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'code': value.code,
    'url': value.url,
    'storeSlug': value.storeSlug,
    'qrDataUrl': value.qrDataUrl,
  };
}

