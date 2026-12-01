import { exists, mapValues } from '../../runtime.ts';
import {
  GetTcgLadderMeResponseData,
  GetTcgLadderMeResponseDataFromJSON,
  GetTcgLadderMeResponseDataFromJSONTyped,
  GetTcgLadderMeResponseDataToJSON,
} from './GetTcgLadderMeResponseData.ts';

export interface GetTcgLadderMeResponse {
  data: GetTcgLadderMeResponseData;
}

export function GetTcgLadderMeResponseFromJSON(json: any): GetTcgLadderMeResponse {
  return GetTcgLadderMeResponseFromJSONTyped(json, false);
}

export function GetTcgLadderMeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgLadderMeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetTcgLadderMeResponseDataFromJSON(json['data']),
  };
}

export function GetTcgLadderMeResponseToJSON(value?: GetTcgLadderMeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetTcgLadderMeResponseDataToJSON(value.data),
  };
}

