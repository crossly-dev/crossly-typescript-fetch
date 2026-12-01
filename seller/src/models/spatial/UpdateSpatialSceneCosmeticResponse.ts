import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateSpatialSceneCosmeticResponseData,
  UpdateSpatialSceneCosmeticResponseDataFromJSON,
  UpdateSpatialSceneCosmeticResponseDataFromJSONTyped,
  UpdateSpatialSceneCosmeticResponseDataToJSON,
} from './UpdateSpatialSceneCosmeticResponseData.ts';

export interface UpdateSpatialSceneCosmeticResponse {
  data: UpdateSpatialSceneCosmeticResponseData;
}

export function UpdateSpatialSceneCosmeticResponseFromJSON(json: any): UpdateSpatialSceneCosmeticResponse {
  return UpdateSpatialSceneCosmeticResponseFromJSONTyped(json, false);
}

export function UpdateSpatialSceneCosmeticResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSpatialSceneCosmeticResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateSpatialSceneCosmeticResponseDataFromJSON(json['data']),
  };
}

export function UpdateSpatialSceneCosmeticResponseToJSON(value?: UpdateSpatialSceneCosmeticResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateSpatialSceneCosmeticResponseDataToJSON(value.data),
  };
}

