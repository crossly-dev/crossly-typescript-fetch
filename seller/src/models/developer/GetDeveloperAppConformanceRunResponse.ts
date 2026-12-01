import { exists, mapValues } from '../../runtime.ts';
import {
  ListDeveloperAppConformanceRunsItem,
  ListDeveloperAppConformanceRunsItemFromJSON,
  ListDeveloperAppConformanceRunsItemFromJSONTyped,
  ListDeveloperAppConformanceRunsItemToJSON,
} from './ListDeveloperAppConformanceRunsItem.ts';

export interface GetDeveloperAppConformanceRunResponse {
  data: ListDeveloperAppConformanceRunsItem;
}

export function GetDeveloperAppConformanceRunResponseFromJSON(json: any): GetDeveloperAppConformanceRunResponse {
  return GetDeveloperAppConformanceRunResponseFromJSONTyped(json, false);
}

export function GetDeveloperAppConformanceRunResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeveloperAppConformanceRunResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListDeveloperAppConformanceRunsItemFromJSON(json['data']),
  };
}

export function GetDeveloperAppConformanceRunResponseToJSON(value?: GetDeveloperAppConformanceRunResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListDeveloperAppConformanceRunsItemToJSON(value.data),
  };
}

