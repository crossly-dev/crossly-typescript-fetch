import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateDiscordAlertResponseData,
  UpdateDiscordAlertResponseDataFromJSON,
  UpdateDiscordAlertResponseDataFromJSONTyped,
  UpdateDiscordAlertResponseDataToJSON,
} from './UpdateDiscordAlertResponseData.ts';

export interface UpdateDiscordAlertResponse {
  data: UpdateDiscordAlertResponseData;
}

export function UpdateDiscordAlertResponseFromJSON(json: any): UpdateDiscordAlertResponse {
  return UpdateDiscordAlertResponseFromJSONTyped(json, false);
}

export function UpdateDiscordAlertResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDiscordAlertResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateDiscordAlertResponseDataFromJSON(json['data']),
  };
}

export function UpdateDiscordAlertResponseToJSON(value?: UpdateDiscordAlertResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateDiscordAlertResponseDataToJSON(value.data),
  };
}

