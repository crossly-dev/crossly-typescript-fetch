import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceMemoryMapItem,
  GetWorldExperienceMemoryMapItemFromJSON,
  GetWorldExperienceMemoryMapItemFromJSONTyped,
  GetWorldExperienceMemoryMapItemToJSON,
} from './GetWorldExperienceMemoryMapItem.ts';

export interface GetWorldExperienceMemoryMapByKeyResponse {
  data: GetWorldExperienceMemoryMapItem;
}

export function GetWorldExperienceMemoryMapByKeyResponseFromJSON(json: any): GetWorldExperienceMemoryMapByKeyResponse {
  return GetWorldExperienceMemoryMapByKeyResponseFromJSONTyped(json, false);
}

export function GetWorldExperienceMemoryMapByKeyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceMemoryMapByKeyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperienceMemoryMapItemFromJSON(json['data']),
  };
}

export function GetWorldExperienceMemoryMapByKeyResponseToJSON(value?: GetWorldExperienceMemoryMapByKeyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperienceMemoryMapItemToJSON(value.data),
  };
}

