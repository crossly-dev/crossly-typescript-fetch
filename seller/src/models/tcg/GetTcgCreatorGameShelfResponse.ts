import { exists, mapValues } from '../../runtime.ts';
import {
  GetTcgCreatorGameShelfResponseData,
  GetTcgCreatorGameShelfResponseDataFromJSON,
  GetTcgCreatorGameShelfResponseDataFromJSONTyped,
  GetTcgCreatorGameShelfResponseDataToJSON,
} from './GetTcgCreatorGameShelfResponseData.ts';

export interface GetTcgCreatorGameShelfResponse {
  data: GetTcgCreatorGameShelfResponseData;
}

export function GetTcgCreatorGameShelfResponseFromJSON(json: any): GetTcgCreatorGameShelfResponse {
  return GetTcgCreatorGameShelfResponseFromJSONTyped(json, false);
}

export function GetTcgCreatorGameShelfResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgCreatorGameShelfResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetTcgCreatorGameShelfResponseDataFromJSON(json['data']),
  };
}

export function GetTcgCreatorGameShelfResponseToJSON(value?: GetTcgCreatorGameShelfResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetTcgCreatorGameShelfResponseDataToJSON(value.data),
  };
}

