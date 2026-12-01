import { exists, mapValues } from '../../runtime.ts';
import {
  GetProductFeedItemResponseOverrides,
  GetProductFeedItemResponseOverridesFromJSON,
  GetProductFeedItemResponseOverridesFromJSONTyped,
  GetProductFeedItemResponseOverridesToJSON,
} from './GetProductFeedItemResponseOverrides.ts';

export interface GetProductFeedItemResponse {
  overrides: Array<GetProductFeedItemResponseOverrides>;
}

export function GetProductFeedItemResponseFromJSON(json: any): GetProductFeedItemResponse {
  return GetProductFeedItemResponseFromJSONTyped(json, false);
}

export function GetProductFeedItemResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductFeedItemResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'overrides': ((json['overrides'] as Array<any>).map(GetProductFeedItemResponseOverridesFromJSON)),
  };
}

export function GetProductFeedItemResponseToJSON(value?: GetProductFeedItemResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'overrides': ((value.overrides as Array<any>).map(GetProductFeedItemResponseOverridesToJSON)),
  };
}

