import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldEmoteShowableResponseDataListingsRef,
  GetWorldEmoteShowableResponseDataListingsRefFromJSON,
  GetWorldEmoteShowableResponseDataListingsRefFromJSONTyped,
  GetWorldEmoteShowableResponseDataListingsRefToJSON,
} from './GetWorldEmoteShowableResponseDataListingsRef.ts';

export interface GetWorldEmoteShowableResponseDataListings {
  ref: GetWorldEmoteShowableResponseDataListingsRef;
  title: string;
  imageUrl?: string | null;
  priceCents?: number | null;
}

export function GetWorldEmoteShowableResponseDataListingsFromJSON(json: any): GetWorldEmoteShowableResponseDataListings {
  return GetWorldEmoteShowableResponseDataListingsFromJSONTyped(json, false);
}

export function GetWorldEmoteShowableResponseDataListingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldEmoteShowableResponseDataListings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ref': GetWorldEmoteShowableResponseDataListingsRefFromJSON(json['ref']),
    'title': json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
  };
}

export function GetWorldEmoteShowableResponseDataListingsToJSON(value?: GetWorldEmoteShowableResponseDataListings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ref': GetWorldEmoteShowableResponseDataListingsRefToJSON(value.ref),
    'title': value.title,
    'imageUrl': value.imageUrl,
    'priceCents': value.priceCents,
  };
}

