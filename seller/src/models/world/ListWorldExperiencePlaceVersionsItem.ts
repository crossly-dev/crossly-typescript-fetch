import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldExperiencePlaceVersionsItem {
  id: string;
  placeId: string;
  number: number;
  bundleSha256: string;
  bundleBytes: number;
  notes: string;
  current: boolean;
  /**
   * 'release' | 'test' (cloud playtest, never current).
   */
  kind: string;
  /**
   * 'none' | 'optional' | 'required': whether a client must run LocalScripts to play it (03 §3.2).
   */
  clientScripts: string;
  createdAt: string;
}

export function ListWorldExperiencePlaceVersionsItemFromJSON(json: any): ListWorldExperiencePlaceVersionsItem {
  return ListWorldExperiencePlaceVersionsItemFromJSONTyped(json, false);
}

export function ListWorldExperiencePlaceVersionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperiencePlaceVersionsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'placeId': json['placeId'],
    'number': json['number'],
    'bundleSha256': json['bundleSha256'],
    'bundleBytes': json['bundleBytes'],
    'notes': json['notes'],
    'current': json['current'],
    'kind': json['kind'],
    'clientScripts': json['clientScripts'],
    'createdAt': json['createdAt'],
  };
}

export function ListWorldExperiencePlaceVersionsItemToJSON(value?: ListWorldExperiencePlaceVersionsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'placeId': value.placeId,
    'number': value.number,
    'bundleSha256': value.bundleSha256,
    'bundleBytes': value.bundleBytes,
    'notes': value.notes,
    'current': value.current,
    'kind': value.kind,
    'clientScripts': value.clientScripts,
    'createdAt': value.createdAt,
  };
}

