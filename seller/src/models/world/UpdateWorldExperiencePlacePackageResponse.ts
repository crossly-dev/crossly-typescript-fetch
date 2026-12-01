import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldExperiencePlacePackageResponseData,
  UpdateWorldExperiencePlacePackageResponseDataFromJSON,
  UpdateWorldExperiencePlacePackageResponseDataFromJSONTyped,
  UpdateWorldExperiencePlacePackageResponseDataToJSON,
} from './UpdateWorldExperiencePlacePackageResponseData.ts';

export interface UpdateWorldExperiencePlacePackageResponse {
  data: UpdateWorldExperiencePlacePackageResponseData;
}

export function UpdateWorldExperiencePlacePackageResponseFromJSON(json: any): UpdateWorldExperiencePlacePackageResponse {
  return UpdateWorldExperiencePlacePackageResponseFromJSONTyped(json, false);
}

export function UpdateWorldExperiencePlacePackageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperiencePlacePackageResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateWorldExperiencePlacePackageResponseDataFromJSON(json['data']),
  };
}

export function UpdateWorldExperiencePlacePackageResponseToJSON(value?: UpdateWorldExperiencePlacePackageResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateWorldExperiencePlacePackageResponseDataToJSON(value.data),
  };
}

