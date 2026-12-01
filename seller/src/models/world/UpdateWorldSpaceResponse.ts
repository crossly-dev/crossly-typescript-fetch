import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldSpaceResponseData,
  UpdateWorldSpaceResponseDataFromJSON,
  UpdateWorldSpaceResponseDataFromJSONTyped,
  UpdateWorldSpaceResponseDataToJSON,
} from './UpdateWorldSpaceResponseData.ts';

export interface UpdateWorldSpaceResponse {
  data: UpdateWorldSpaceResponseData;
}

export function UpdateWorldSpaceResponseFromJSON(json: any): UpdateWorldSpaceResponse {
  return UpdateWorldSpaceResponseFromJSONTyped(json, false);
}

export function UpdateWorldSpaceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldSpaceResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateWorldSpaceResponseDataFromJSON(json['data']),
  };
}

export function UpdateWorldSpaceResponseToJSON(value?: UpdateWorldSpaceResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateWorldSpaceResponseDataToJSON(value.data),
  };
}

