import { exists, mapValues } from '../../runtime.ts';
import {
  GetDiscordResponseDataAlerts,
  GetDiscordResponseDataAlertsFromJSON,
  GetDiscordResponseDataAlertsFromJSONTyped,
  GetDiscordResponseDataAlertsToJSON,
} from './GetDiscordResponseDataAlerts.ts';

export interface UpdateDiscordAlertResponseData {
  alerts: GetDiscordResponseDataAlerts;
}

export function UpdateDiscordAlertResponseDataFromJSON(json: any): UpdateDiscordAlertResponseData {
  return UpdateDiscordAlertResponseDataFromJSONTyped(json, false);
}

export function UpdateDiscordAlertResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDiscordAlertResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'alerts': GetDiscordResponseDataAlertsFromJSON(json['alerts']),
  };
}

export function UpdateDiscordAlertResponseDataToJSON(value?: UpdateDiscordAlertResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'alerts': GetDiscordResponseDataAlertsToJSON(value.alerts),
  };
}

