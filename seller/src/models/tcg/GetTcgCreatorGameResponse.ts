import { exists, mapValues } from '../../runtime.ts';
import {
  GetTcgCreatorGameResponseData,
  GetTcgCreatorGameResponseDataFromJSON,
  GetTcgCreatorGameResponseDataFromJSONTyped,
  GetTcgCreatorGameResponseDataToJSON,
} from './GetTcgCreatorGameResponseData.ts';

export interface GetTcgCreatorGameResponse {
  data: GetTcgCreatorGameResponseData;
}

export function GetTcgCreatorGameResponseFromJSON(json: any): GetTcgCreatorGameResponse {
  return GetTcgCreatorGameResponseFromJSONTyped(json, false);
}

export function GetTcgCreatorGameResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgCreatorGameResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetTcgCreatorGameResponseDataFromJSON(json['data']),
  };
}

export function GetTcgCreatorGameResponseToJSON(value?: GetTcgCreatorGameResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetTcgCreatorGameResponseDataToJSON(value.data),
  };
}

