import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialEmployeeConfigResponseDataConfig,
  GetSpatialEmployeeConfigResponseDataConfigFromJSON,
  GetSpatialEmployeeConfigResponseDataConfigFromJSONTyped,
  GetSpatialEmployeeConfigResponseDataConfigToJSON,
} from './GetSpatialEmployeeConfigResponseDataConfig.ts';

export interface GetSpatialEmployeeConfigResponseData {
  sceneId: string;
  config?: GetSpatialEmployeeConfigResponseDataConfig | null;
}

export function GetSpatialEmployeeConfigResponseDataFromJSON(json: any): GetSpatialEmployeeConfigResponseData {
  return GetSpatialEmployeeConfigResponseDataFromJSONTyped(json, false);
}

export function GetSpatialEmployeeConfigResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialEmployeeConfigResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sceneId': json['sceneId'],
    'config': !exists(json, 'config') ? undefined : GetSpatialEmployeeConfigResponseDataConfigFromJSON(json['config']),
  };
}

export function GetSpatialEmployeeConfigResponseDataToJSON(value?: GetSpatialEmployeeConfigResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sceneId': value.sceneId,
    'config': GetSpatialEmployeeConfigResponseDataConfigToJSON(value.config),
  };
}

