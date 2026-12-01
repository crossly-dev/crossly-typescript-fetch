import { exists, mapValues } from '../../runtime.ts';
import {
  GetDiscordResponseDataAlertsMutedItem,
  GetDiscordResponseDataAlertsMutedItemFromJSON,
  GetDiscordResponseDataAlertsMutedItemFromJSONTyped,
  GetDiscordResponseDataAlertsMutedItemToJSON,
} from './GetDiscordResponseDataAlertsMutedItem.ts';

export interface GetDiscordResponseDataAlerts {
  /**
   * Alert keys turned off for Discord (the phone's own switches apply first).
   */
  muted: Array<GetDiscordResponseDataAlertsMutedItem>;
  /**
   * instant: each alert as it happens; daily: one summary a day at `dailyHour`.
   */
  mode: GetDiscordResponseDataAlertsModeEnum;
  /**
   * 0-23, in the account's notification time zone.
   */
  dailyHour: number;
}

export enum GetDiscordResponseDataAlertsModeEnum {
  Daily = 'daily',
  Instant = 'instant'
}

export function GetDiscordResponseDataAlertsFromJSON(json: any): GetDiscordResponseDataAlerts {
  return GetDiscordResponseDataAlertsFromJSONTyped(json, false);
}

export function GetDiscordResponseDataAlertsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDiscordResponseDataAlerts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'muted': ((json['muted'] as Array<any>).map(GetDiscordResponseDataAlertsMutedItemFromJSON)),
    'mode': json['mode'],
    'dailyHour': json['dailyHour'],
  };
}

export function GetDiscordResponseDataAlertsToJSON(value?: GetDiscordResponseDataAlerts | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'muted': ((value.muted as Array<any>).map(GetDiscordResponseDataAlertsMutedItemToJSON)),
    'mode': value.mode,
    'dailyHour': value.dailyHour,
  };
}

