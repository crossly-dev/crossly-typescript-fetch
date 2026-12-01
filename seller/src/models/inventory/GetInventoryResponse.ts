import { exists, mapValues } from '../../runtime.ts';
import {
  GetInventoryResponsePlatformListings,
  GetInventoryResponsePlatformListingsFromJSON,
  GetInventoryResponsePlatformListingsFromJSONTyped,
  GetInventoryResponsePlatformListingsToJSON,
} from './GetInventoryResponsePlatformListings.ts';
import {
  MainSub,
  MainSubFromJSON,
  MainSubFromJSONTyped,
  MainSubToJSON,
} from '../common/MainSub.ts';

export interface GetInventoryResponse {
  platformListings: Array<GetInventoryResponsePlatformListings>;
  category?: MainSub | null;
}

export function GetInventoryResponseFromJSON(json: any): GetInventoryResponse {
  return GetInventoryResponseFromJSONTyped(json, false);
}

export function GetInventoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListings': ((json['platformListings'] as Array<any>).map(GetInventoryResponsePlatformListingsFromJSON)),
    'category': !exists(json, 'category') ? undefined : MainSubFromJSON(json['category']),
  };
}

export function GetInventoryResponseToJSON(value?: GetInventoryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformListings': ((value.platformListings as Array<any>).map(GetInventoryResponsePlatformListingsToJSON)),
    'category': MainSubToJSON(value.category),
  };
}

