import { exists, mapValues } from '../../runtime.ts';
import {
  GetCreatorCreationStatusResponseData,
  GetCreatorCreationStatusResponseDataFromJSON,
  GetCreatorCreationStatusResponseDataFromJSONTyped,
  GetCreatorCreationStatusResponseDataToJSON,
} from './GetCreatorCreationStatusResponseData.ts';

export interface GetCreatorCreationStatusResponse {
  data: GetCreatorCreationStatusResponseData;
}

export function GetCreatorCreationStatusResponseFromJSON(json: any): GetCreatorCreationStatusResponse {
  return GetCreatorCreationStatusResponseFromJSONTyped(json, false);
}

export function GetCreatorCreationStatusResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCreationStatusResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetCreatorCreationStatusResponseDataFromJSON(json['data']),
  };
}

export function GetCreatorCreationStatusResponseToJSON(value?: GetCreatorCreationStatusResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetCreatorCreationStatusResponseDataToJSON(value.data),
  };
}

