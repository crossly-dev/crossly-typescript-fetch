import { exists, mapValues } from '../../runtime.ts';
export interface GetSpatialPropertyResponseDataDeedsListing {
  id: string;
  deedId: string;
  priceCents: number;
}

export function GetSpatialPropertyResponseDataDeedsListingFromJSON(json: any): GetSpatialPropertyResponseDataDeedsListing {
  return GetSpatialPropertyResponseDataDeedsListingFromJSONTyped(json, false);
}

export function GetSpatialPropertyResponseDataDeedsListingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialPropertyResponseDataDeedsListing {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'deedId': json['deedId'],
    'priceCents': json['priceCents'],
  };
}

export function GetSpatialPropertyResponseDataDeedsListingToJSON(value?: GetSpatialPropertyResponseDataDeedsListing | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'deedId': value.deedId,
    'priceCents': value.priceCents,
  };
}

