import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteConnectionOwnAppResponseData,
  DeleteConnectionOwnAppResponseDataFromJSON,
  DeleteConnectionOwnAppResponseDataFromJSONTyped,
  DeleteConnectionOwnAppResponseDataToJSON,
} from './DeleteConnectionOwnAppResponseData.ts';

export interface DeleteConnectionOwnAppResponse {
  data: DeleteConnectionOwnAppResponseData;
}

export function DeleteConnectionOwnAppResponseFromJSON(json: any): DeleteConnectionOwnAppResponse {
  return DeleteConnectionOwnAppResponseFromJSONTyped(json, false);
}

export function DeleteConnectionOwnAppResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteConnectionOwnAppResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteConnectionOwnAppResponseDataFromJSON(json['data']),
  };
}

export function DeleteConnectionOwnAppResponseToJSON(value?: DeleteConnectionOwnAppResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteConnectionOwnAppResponseDataToJSON(value.data),
  };
}

