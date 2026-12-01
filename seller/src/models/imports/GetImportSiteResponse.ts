import { exists, mapValues } from '../../runtime.ts';
import {
  GetImportSiteResponseData,
  GetImportSiteResponseDataFromJSON,
  GetImportSiteResponseDataFromJSONTyped,
  GetImportSiteResponseDataToJSON,
} from './GetImportSiteResponseData.ts';

export interface GetImportSiteResponse {
  data: GetImportSiteResponseData;
}

export function GetImportSiteResponseFromJSON(json: any): GetImportSiteResponse {
  return GetImportSiteResponseFromJSONTyped(json, false);
}

export function GetImportSiteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetImportSiteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetImportSiteResponseDataFromJSON(json['data']),
  };
}

export function GetImportSiteResponseToJSON(value?: GetImportSiteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetImportSiteResponseDataToJSON(value.data),
  };
}

