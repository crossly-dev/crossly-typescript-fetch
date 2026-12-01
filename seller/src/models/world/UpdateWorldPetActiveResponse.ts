import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldPetActiveResponseData,
  UpdateWorldPetActiveResponseDataFromJSON,
  UpdateWorldPetActiveResponseDataFromJSONTyped,
  UpdateWorldPetActiveResponseDataToJSON,
} from './UpdateWorldPetActiveResponseData.ts';

export interface UpdateWorldPetActiveResponse {
  data: UpdateWorldPetActiveResponseData;
}

export function UpdateWorldPetActiveResponseFromJSON(json: any): UpdateWorldPetActiveResponse {
  return UpdateWorldPetActiveResponseFromJSONTyped(json, false);
}

export function UpdateWorldPetActiveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldPetActiveResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateWorldPetActiveResponseDataFromJSON(json['data']),
  };
}

export function UpdateWorldPetActiveResponseToJSON(value?: UpdateWorldPetActiveResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateWorldPetActiveResponseDataToJSON(value.data),
  };
}

