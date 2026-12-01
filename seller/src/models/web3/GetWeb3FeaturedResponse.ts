import { exists, mapValues } from '../../runtime.ts';
import {
  GetWeb3FeaturedResponseBanners,
  GetWeb3FeaturedResponseBannersFromJSON,
  GetWeb3FeaturedResponseBannersFromJSONTyped,
  GetWeb3FeaturedResponseBannersToJSON,
} from './GetWeb3FeaturedResponseBanners.ts';

export interface GetWeb3FeaturedResponse {
  banners: Array<GetWeb3FeaturedResponseBanners>;
  source: GetWeb3FeaturedResponseSourceEnum;
}

export enum GetWeb3FeaturedResponseSourceEnum {
  Admin = 'admin',
  Hot = 'hot'
}

export function GetWeb3FeaturedResponseFromJSON(json: any): GetWeb3FeaturedResponse {
  return GetWeb3FeaturedResponseFromJSONTyped(json, false);
}

export function GetWeb3FeaturedResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3FeaturedResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'banners': ((json['banners'] as Array<any>).map(GetWeb3FeaturedResponseBannersFromJSON)),
    'source': json['source'],
  };
}

export function GetWeb3FeaturedResponseToJSON(value?: GetWeb3FeaturedResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'banners': ((value.banners as Array<any>).map(GetWeb3FeaturedResponseBannersToJSON)),
    'source': value.source,
  };
}

