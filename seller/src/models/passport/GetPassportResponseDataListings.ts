import { exists, mapValues } from '../../runtime.ts';
export interface GetPassportResponseDataListings {
  id: string;
  listingId: string;
  platform: string;
  status: string;
  slug?: string | null;
}

export function GetPassportResponseDataListingsFromJSON(json: any): GetPassportResponseDataListings {
  return GetPassportResponseDataListingsFromJSONTyped(json, false);
}

export function GetPassportResponseDataListingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPassportResponseDataListings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'listingId': json['listingId'],
    'platform': json['platform'],
    'status': json['status'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
  };
}

export function GetPassportResponseDataListingsToJSON(value?: GetPassportResponseDataListings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'listingId': value.listingId,
    'platform': value.platform,
    'status': value.status,
    'slug': value.slug,
  };
}

