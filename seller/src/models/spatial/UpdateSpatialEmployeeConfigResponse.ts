import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateSpatialEmployeeConfigResponseData,
  UpdateSpatialEmployeeConfigResponseDataFromJSON,
  UpdateSpatialEmployeeConfigResponseDataFromJSONTyped,
  UpdateSpatialEmployeeConfigResponseDataToJSON,
} from './UpdateSpatialEmployeeConfigResponseData.ts';

export interface UpdateSpatialEmployeeConfigResponse {
  data: UpdateSpatialEmployeeConfigResponseData;
}

export function UpdateSpatialEmployeeConfigResponseFromJSON(json: any): UpdateSpatialEmployeeConfigResponse {
  return UpdateSpatialEmployeeConfigResponseFromJSONTyped(json, false);
}

export function UpdateSpatialEmployeeConfigResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSpatialEmployeeConfigResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateSpatialEmployeeConfigResponseDataFromJSON(json['data']),
  };
}

export function UpdateSpatialEmployeeConfigResponseToJSON(value?: UpdateSpatialEmployeeConfigResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateSpatialEmployeeConfigResponseDataToJSON(value.data),
  };
}

