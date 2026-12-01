import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteCosmHandleResponseData,
  DeleteCosmHandleResponseDataFromJSON,
  DeleteCosmHandleResponseDataFromJSONTyped,
  DeleteCosmHandleResponseDataToJSON,
} from './DeleteCosmHandleResponseData.ts';

export interface DeleteCosmHandleResponse {
  data: DeleteCosmHandleResponseData;
}

export function DeleteCosmHandleResponseFromJSON(json: any): DeleteCosmHandleResponse {
  return DeleteCosmHandleResponseFromJSONTyped(json, false);
}

export function DeleteCosmHandleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteCosmHandleResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteCosmHandleResponseDataFromJSON(json['data']),
  };
}

export function DeleteCosmHandleResponseToJSON(value?: DeleteCosmHandleResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteCosmHandleResponseDataToJSON(value.data),
  };
}

