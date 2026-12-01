import { exists, mapValues } from '../../runtime.ts';
import {
  SpatialSceneResponseData,
  SpatialSceneResponseDataFromJSON,
  SpatialSceneResponseDataFromJSONTyped,
  SpatialSceneResponseDataToJSON,
} from './SpatialSceneResponseData.ts';

export interface SpatialSceneResponse {
  data: SpatialSceneResponseData;
}

export function SpatialSceneResponseFromJSON(json: any): SpatialSceneResponse {
  return SpatialSceneResponseFromJSONTyped(json, false);
}

export function SpatialSceneResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): SpatialSceneResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': SpatialSceneResponseDataFromJSON(json['data']),
  };
}

export function SpatialSceneResponseToJSON(value?: SpatialSceneResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': SpatialSceneResponseDataToJSON(value.data),
  };
}

