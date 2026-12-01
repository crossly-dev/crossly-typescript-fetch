import { exists, mapValues } from '../../runtime.ts';
import {
  GetTcgCreatorGamePrintResponseData,
  GetTcgCreatorGamePrintResponseDataFromJSON,
  GetTcgCreatorGamePrintResponseDataFromJSONTyped,
  GetTcgCreatorGamePrintResponseDataToJSON,
} from './GetTcgCreatorGamePrintResponseData.ts';

export interface GetTcgCreatorGamePrintResponse {
  data: GetTcgCreatorGamePrintResponseData;
}

export function GetTcgCreatorGamePrintResponseFromJSON(json: any): GetTcgCreatorGamePrintResponse {
  return GetTcgCreatorGamePrintResponseFromJSONTyped(json, false);
}

export function GetTcgCreatorGamePrintResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgCreatorGamePrintResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetTcgCreatorGamePrintResponseDataFromJSON(json['data']),
  };
}

export function GetTcgCreatorGamePrintResponseToJSON(value?: GetTcgCreatorGamePrintResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetTcgCreatorGamePrintResponseDataToJSON(value.data),
  };
}

