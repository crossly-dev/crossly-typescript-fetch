import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateDeveloperAppResponseData,
  UpdateDeveloperAppResponseDataFromJSON,
  UpdateDeveloperAppResponseDataFromJSONTyped,
  UpdateDeveloperAppResponseDataToJSON,
} from './UpdateDeveloperAppResponseData.ts';

export interface UpdateDeveloperAppResponse {
  data: UpdateDeveloperAppResponseData;
}

export function UpdateDeveloperAppResponseFromJSON(json: any): UpdateDeveloperAppResponse {
  return UpdateDeveloperAppResponseFromJSONTyped(json, false);
}

export function UpdateDeveloperAppResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDeveloperAppResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateDeveloperAppResponseDataFromJSON(json['data']),
  };
}

export function UpdateDeveloperAppResponseToJSON(value?: UpdateDeveloperAppResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateDeveloperAppResponseDataToJSON(value.data),
  };
}

