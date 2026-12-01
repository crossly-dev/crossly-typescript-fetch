import { exists, mapValues } from '../../runtime.ts';
import {
  GetCreatorImportResponseData,
  GetCreatorImportResponseDataFromJSON,
  GetCreatorImportResponseDataFromJSONTyped,
  GetCreatorImportResponseDataToJSON,
} from './GetCreatorImportResponseData.ts';

export interface GetCreatorImportResponse {
  data: GetCreatorImportResponseData;
}

export function GetCreatorImportResponseFromJSON(json: any): GetCreatorImportResponse {
  return GetCreatorImportResponseFromJSONTyped(json, false);
}

export function GetCreatorImportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorImportResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetCreatorImportResponseDataFromJSON(json['data']),
  };
}

export function GetCreatorImportResponseToJSON(value?: GetCreatorImportResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetCreatorImportResponseDataToJSON(value.data),
  };
}

