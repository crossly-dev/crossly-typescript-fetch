import { exists, mapValues } from '../../runtime.ts';
/**
 * Where on the street the line stands, when the seller has a street address.
 */
export interface ListDropMineItemStreet {
  slug: string;
  plotIndex?: number | null;
  stallSpotIndex?: number | null;
}

export function ListDropMineItemStreetFromJSON(json: any): ListDropMineItemStreet {
  return ListDropMineItemStreetFromJSONTyped(json, false);
}

export function ListDropMineItemStreetFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDropMineItemStreet {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'plotIndex': !exists(json, 'plotIndex') ? undefined : json['plotIndex'],
    'stallSpotIndex': !exists(json, 'stallSpotIndex') ? undefined : json['stallSpotIndex'],
  };
}

export function ListDropMineItemStreetToJSON(value?: ListDropMineItemStreet | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'plotIndex': value.plotIndex,
    'stallSpotIndex': value.stallSpotIndex,
  };
}

