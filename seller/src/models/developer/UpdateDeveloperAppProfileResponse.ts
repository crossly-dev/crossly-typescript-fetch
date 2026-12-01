import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateDeveloperAppProfileResponseData,
  UpdateDeveloperAppProfileResponseDataFromJSON,
  UpdateDeveloperAppProfileResponseDataFromJSONTyped,
  UpdateDeveloperAppProfileResponseDataToJSON,
} from './UpdateDeveloperAppProfileResponseData.ts';

export interface UpdateDeveloperAppProfileResponse {
  data: UpdateDeveloperAppProfileResponseData;
}

export function UpdateDeveloperAppProfileResponseFromJSON(json: any): UpdateDeveloperAppProfileResponse {
  return UpdateDeveloperAppProfileResponseFromJSONTyped(json, false);
}

export function UpdateDeveloperAppProfileResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDeveloperAppProfileResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateDeveloperAppProfileResponseDataFromJSON(json['data']),
  };
}

export function UpdateDeveloperAppProfileResponseToJSON(value?: UpdateDeveloperAppProfileResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateDeveloperAppProfileResponseDataToJSON(value.data),
  };
}

