import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldLauncherResponseData,
  GetWorldLauncherResponseDataFromJSON,
  GetWorldLauncherResponseDataFromJSONTyped,
  GetWorldLauncherResponseDataToJSON,
} from './GetWorldLauncherResponseData.ts';

export interface GetWorldLauncherResponse {
  data: GetWorldLauncherResponseData;
}

export function GetWorldLauncherResponseFromJSON(json: any): GetWorldLauncherResponse {
  return GetWorldLauncherResponseFromJSONTyped(json, false);
}

export function GetWorldLauncherResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldLauncherResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldLauncherResponseDataFromJSON(json['data']),
  };
}

export function GetWorldLauncherResponseToJSON(value?: GetWorldLauncherResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldLauncherResponseDataToJSON(value.data),
  };
}

