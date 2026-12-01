import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldCapabilityDeclarationsItem,
  ListWorldCapabilityDeclarationsItemFromJSON,
  ListWorldCapabilityDeclarationsItemFromJSONTyped,
  ListWorldCapabilityDeclarationsItemToJSON,
} from './ListWorldCapabilityDeclarationsItem.ts';

export interface GetWorldCollectionCapabilityResponse {
  data: ListWorldCapabilityDeclarationsItem;
}

export function GetWorldCollectionCapabilityResponseFromJSON(json: any): GetWorldCollectionCapabilityResponse {
  return GetWorldCollectionCapabilityResponseFromJSONTyped(json, false);
}

export function GetWorldCollectionCapabilityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldCollectionCapabilityResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListWorldCapabilityDeclarationsItemFromJSON(json['data']),
  };
}

export function GetWorldCollectionCapabilityResponseToJSON(value?: GetWorldCollectionCapabilityResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListWorldCapabilityDeclarationsItemToJSON(value.data),
  };
}

