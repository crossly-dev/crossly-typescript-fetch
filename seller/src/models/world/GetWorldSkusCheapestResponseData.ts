import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldSkusCheapestResponseData {
  listingSlug: string;
  priceCents: number;
  roomSlug?: string | null;
  itemId?: string | null;
}

export function GetWorldSkusCheapestResponseDataFromJSON(json: any): GetWorldSkusCheapestResponseData {
  return GetWorldSkusCheapestResponseDataFromJSONTyped(json, false);
}

export function GetWorldSkusCheapestResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldSkusCheapestResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingSlug': json['listingSlug'],
    'priceCents': json['priceCents'],
    'roomSlug': !exists(json, 'roomSlug') ? undefined : json['roomSlug'],
    'itemId': !exists(json, 'itemId') ? undefined : json['itemId'],
  };
}

export function GetWorldSkusCheapestResponseDataToJSON(value?: GetWorldSkusCheapestResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingSlug': value.listingSlug,
    'priceCents': value.priceCents,
    'roomSlug': value.roomSlug,
    'itemId': value.itemId,
  };
}

