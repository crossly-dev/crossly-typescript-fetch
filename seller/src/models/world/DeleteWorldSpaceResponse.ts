import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteWorldSpaceResponseData,
  DeleteWorldSpaceResponseDataFromJSON,
  DeleteWorldSpaceResponseDataFromJSONTyped,
  DeleteWorldSpaceResponseDataToJSON,
} from './DeleteWorldSpaceResponseData.ts';

export interface DeleteWorldSpaceResponse {
  data: DeleteWorldSpaceResponseData;
}

export function DeleteWorldSpaceResponseFromJSON(json: any): DeleteWorldSpaceResponse {
  return DeleteWorldSpaceResponseFromJSONTyped(json, false);
}

export function DeleteWorldSpaceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldSpaceResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteWorldSpaceResponseDataFromJSON(json['data']),
  };
}

export function DeleteWorldSpaceResponseToJSON(value?: DeleteWorldSpaceResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteWorldSpaceResponseDataToJSON(value.data),
  };
}

