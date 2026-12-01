import { exists, mapValues } from '../../runtime.ts';
import {
  GetTcgLadderResponseData,
  GetTcgLadderResponseDataFromJSON,
  GetTcgLadderResponseDataFromJSONTyped,
  GetTcgLadderResponseDataToJSON,
} from './GetTcgLadderResponseData.ts';

export interface GetTcgLadderResponse {
  data: GetTcgLadderResponseData;
}

export function GetTcgLadderResponseFromJSON(json: any): GetTcgLadderResponse {
  return GetTcgLadderResponseFromJSONTyped(json, false);
}

export function GetTcgLadderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgLadderResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetTcgLadderResponseDataFromJSON(json['data']),
  };
}

export function GetTcgLadderResponseToJSON(value?: GetTcgLadderResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetTcgLadderResponseDataToJSON(value.data),
  };
}

