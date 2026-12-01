import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateConnectionOwnAppResponseData,
  UpdateConnectionOwnAppResponseDataFromJSON,
  UpdateConnectionOwnAppResponseDataFromJSONTyped,
  UpdateConnectionOwnAppResponseDataToJSON,
} from './UpdateConnectionOwnAppResponseData.ts';

export interface UpdateConnectionOwnAppResponse {
  data: UpdateConnectionOwnAppResponseData;
}

export function UpdateConnectionOwnAppResponseFromJSON(json: any): UpdateConnectionOwnAppResponse {
  return UpdateConnectionOwnAppResponseFromJSONTyped(json, false);
}

export function UpdateConnectionOwnAppResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateConnectionOwnAppResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateConnectionOwnAppResponseDataFromJSON(json['data']),
  };
}

export function UpdateConnectionOwnAppResponseToJSON(value?: UpdateConnectionOwnAppResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateConnectionOwnAppResponseDataToJSON(value.data),
  };
}

