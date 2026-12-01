import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldEmoteShowableResponseDataListings,
  GetWorldEmoteShowableResponseDataListingsFromJSON,
  GetWorldEmoteShowableResponseDataListingsFromJSONTyped,
  GetWorldEmoteShowableResponseDataListingsToJSON,
} from './GetWorldEmoteShowableResponseDataListings.ts';

export interface GetWorldEmoteShowableResponseData {
  listings: Array<GetWorldEmoteShowableResponseDataListings>;
  collection: Array<GetWorldEmoteShowableResponseDataListings>;
}

export function GetWorldEmoteShowableResponseDataFromJSON(json: any): GetWorldEmoteShowableResponseData {
  return GetWorldEmoteShowableResponseDataFromJSONTyped(json, false);
}

export function GetWorldEmoteShowableResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldEmoteShowableResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listings': ((json['listings'] as Array<any>).map(GetWorldEmoteShowableResponseDataListingsFromJSON)),
    'collection': ((json['collection'] as Array<any>).map(GetWorldEmoteShowableResponseDataListingsFromJSON)),
  };
}

export function GetWorldEmoteShowableResponseDataToJSON(value?: GetWorldEmoteShowableResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listings': ((value.listings as Array<any>).map(GetWorldEmoteShowableResponseDataListingsToJSON)),
    'collection': ((value.collection as Array<any>).map(GetWorldEmoteShowableResponseDataListingsToJSON)),
  };
}

