import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteCosmPegResponseData,
  DeleteCosmPegResponseDataFromJSON,
  DeleteCosmPegResponseDataFromJSONTyped,
  DeleteCosmPegResponseDataToJSON,
} from './DeleteCosmPegResponseData.ts';

export interface DeleteCosmPegResponse {
  data: DeleteCosmPegResponseData;
}

export function DeleteCosmPegResponseFromJSON(json: any): DeleteCosmPegResponse {
  return DeleteCosmPegResponseFromJSONTyped(json, false);
}

export function DeleteCosmPegResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteCosmPegResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteCosmPegResponseDataFromJSON(json['data']),
  };
}

export function DeleteCosmPegResponseToJSON(value?: DeleteCosmPegResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteCosmPegResponseDataToJSON(value.data),
  };
}

