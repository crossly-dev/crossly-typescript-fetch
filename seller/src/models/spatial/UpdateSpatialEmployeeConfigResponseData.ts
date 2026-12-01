import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateSpatialEmployeeConfigResponseDataConfig,
  UpdateSpatialEmployeeConfigResponseDataConfigFromJSON,
  UpdateSpatialEmployeeConfigResponseDataConfigFromJSONTyped,
  UpdateSpatialEmployeeConfigResponseDataConfigToJSON,
} from './UpdateSpatialEmployeeConfigResponseDataConfig.ts';

export interface UpdateSpatialEmployeeConfigResponseData {
  secret?: string | null;
  sceneId: string;
  config: UpdateSpatialEmployeeConfigResponseDataConfig;
}

export function UpdateSpatialEmployeeConfigResponseDataFromJSON(json: any): UpdateSpatialEmployeeConfigResponseData {
  return UpdateSpatialEmployeeConfigResponseDataFromJSONTyped(json, false);
}

export function UpdateSpatialEmployeeConfigResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSpatialEmployeeConfigResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'secret': !exists(json, 'secret') ? undefined : json['secret'],
    'sceneId': json['sceneId'],
    'config': UpdateSpatialEmployeeConfigResponseDataConfigFromJSON(json['config']),
  };
}

export function UpdateSpatialEmployeeConfigResponseDataToJSON(value?: UpdateSpatialEmployeeConfigResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'secret': value.secret,
    'sceneId': value.sceneId,
    'config': UpdateSpatialEmployeeConfigResponseDataConfigToJSON(value.config),
  };
}

