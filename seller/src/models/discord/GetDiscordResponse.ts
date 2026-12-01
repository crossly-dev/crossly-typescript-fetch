import { exists, mapValues } from '../../runtime.ts';
import {
  GetDiscordResponseData,
  GetDiscordResponseDataFromJSON,
  GetDiscordResponseDataFromJSONTyped,
  GetDiscordResponseDataToJSON,
} from './GetDiscordResponseData.ts';

export interface GetDiscordResponse {
  data: GetDiscordResponseData;
}

export function GetDiscordResponseFromJSON(json: any): GetDiscordResponse {
  return GetDiscordResponseFromJSONTyped(json, false);
}

export function GetDiscordResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDiscordResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetDiscordResponseDataFromJSON(json['data']),
  };
}

export function GetDiscordResponseToJSON(value?: GetDiscordResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetDiscordResponseDataToJSON(value.data),
  };
}

