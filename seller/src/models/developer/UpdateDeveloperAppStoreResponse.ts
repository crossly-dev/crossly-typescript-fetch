import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateDeveloperAppStoreResponseData,
  UpdateDeveloperAppStoreResponseDataFromJSON,
  UpdateDeveloperAppStoreResponseDataFromJSONTyped,
  UpdateDeveloperAppStoreResponseDataToJSON,
} from './UpdateDeveloperAppStoreResponseData.ts';

export interface UpdateDeveloperAppStoreResponse {
  data: UpdateDeveloperAppStoreResponseData;
}

export function UpdateDeveloperAppStoreResponseFromJSON(json: any): UpdateDeveloperAppStoreResponse {
  return UpdateDeveloperAppStoreResponseFromJSONTyped(json, false);
}

export function UpdateDeveloperAppStoreResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDeveloperAppStoreResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateDeveloperAppStoreResponseDataFromJSON(json['data']),
  };
}

export function UpdateDeveloperAppStoreResponseToJSON(value?: UpdateDeveloperAppStoreResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateDeveloperAppStoreResponseDataToJSON(value.data),
  };
}

