import { exists, mapValues } from '../../runtime.ts';
export interface GetMarketProductRelatedResponseDataRails {
  key: GetMarketProductRelatedResponseDataRailsKeyEnum;
  heading: string;
  /**
   * The directory page the rail is a preview of, or null (co-views have none).
   */
  seeAllPath?: string | null;
  items: Array<{ [key: string]: any; }>;
}

export enum GetMarketProductRelatedResponseDataRailsKeyEnum {
  Brand = 'brand',
  Category = 'category',
  Similar = 'similar',
  AlsoViewed = 'also_viewed',
  LooksLike = 'looks_like'
}

export function GetMarketProductRelatedResponseDataRailsFromJSON(json: any): GetMarketProductRelatedResponseDataRails {
  return GetMarketProductRelatedResponseDataRailsFromJSONTyped(json, false);
}

export function GetMarketProductRelatedResponseDataRailsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketProductRelatedResponseDataRails {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'heading': json['heading'],
    'seeAllPath': !exists(json, 'seeAllPath') ? undefined : json['seeAllPath'],
    'items': json['items'],
  };
}

export function GetMarketProductRelatedResponseDataRailsToJSON(value?: GetMarketProductRelatedResponseDataRails | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'heading': value.heading,
    'seeAllPath': value.seeAllPath,
    'items': value.items,
  };
}

