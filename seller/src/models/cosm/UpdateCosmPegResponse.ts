import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateCosmPegResponseData,
  UpdateCosmPegResponseDataFromJSON,
  UpdateCosmPegResponseDataFromJSONTyped,
  UpdateCosmPegResponseDataToJSON,
} from './UpdateCosmPegResponseData.ts';

export interface UpdateCosmPegResponse {
  data: UpdateCosmPegResponseData;
}

export function UpdateCosmPegResponseFromJSON(json: any): UpdateCosmPegResponse {
  return UpdateCosmPegResponseFromJSONTyped(json, false);
}

export function UpdateCosmPegResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateCosmPegResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateCosmPegResponseDataFromJSON(json['data']),
  };
}

export function UpdateCosmPegResponseToJSON(value?: UpdateCosmPegResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateCosmPegResponseDataToJSON(value.data),
  };
}

