import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteWorldBlockResponseData,
  DeleteWorldBlockResponseDataFromJSON,
  DeleteWorldBlockResponseDataFromJSONTyped,
  DeleteWorldBlockResponseDataToJSON,
} from './DeleteWorldBlockResponseData.ts';

export interface DeleteWorldBlockResponse {
  data: DeleteWorldBlockResponseData;
}

export function DeleteWorldBlockResponseFromJSON(json: any): DeleteWorldBlockResponse {
  return DeleteWorldBlockResponseFromJSONTyped(json, false);
}

export function DeleteWorldBlockResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldBlockResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteWorldBlockResponseDataFromJSON(json['data']),
  };
}

export function DeleteWorldBlockResponseToJSON(value?: DeleteWorldBlockResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteWorldBlockResponseDataToJSON(value.data),
  };
}

