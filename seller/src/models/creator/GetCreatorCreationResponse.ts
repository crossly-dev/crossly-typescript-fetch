import { exists, mapValues } from '../../runtime.ts';
import {
  GetCreatorCreationResponseData,
  GetCreatorCreationResponseDataFromJSON,
  GetCreatorCreationResponseDataFromJSONTyped,
  GetCreatorCreationResponseDataToJSON,
} from './GetCreatorCreationResponseData.ts';

export interface GetCreatorCreationResponse {
  data: GetCreatorCreationResponseData;
}

export function GetCreatorCreationResponseFromJSON(json: any): GetCreatorCreationResponse {
  return GetCreatorCreationResponseFromJSONTyped(json, false);
}

export function GetCreatorCreationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCreationResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetCreatorCreationResponseDataFromJSON(json['data']),
  };
}

export function GetCreatorCreationResponseToJSON(value?: GetCreatorCreationResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetCreatorCreationResponseDataToJSON(value.data),
  };
}

