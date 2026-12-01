import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateDiscordAlertRequestMutedItem,
  UpdateDiscordAlertRequestMutedItemFromJSON,
  UpdateDiscordAlertRequestMutedItemFromJSONTyped,
  UpdateDiscordAlertRequestMutedItemToJSON,
} from './UpdateDiscordAlertRequestMutedItem.ts';

export interface UpdateDiscordAlertRequest {
  muted?: Array<UpdateDiscordAlertRequestMutedItem>;
  mode?: UpdateDiscordAlertRequestModeEnum;
  dailyHour?: number;
}

export enum UpdateDiscordAlertRequestModeEnum {
  Daily = 'daily',
  Instant = 'instant'
}

export function UpdateDiscordAlertRequestFromJSON(json: any): UpdateDiscordAlertRequest {
  return UpdateDiscordAlertRequestFromJSONTyped(json, false);
}

export function UpdateDiscordAlertRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDiscordAlertRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'muted': !exists(json, 'muted') ? undefined : ((json['muted'] as Array<any>).map(UpdateDiscordAlertRequestMutedItemFromJSON)),
    'mode': !exists(json, 'mode') ? undefined : json['mode'],
    'dailyHour': !exists(json, 'dailyHour') ? undefined : json['dailyHour'],
  };
}

export function UpdateDiscordAlertRequestToJSON(value?: UpdateDiscordAlertRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'muted': value.muted === undefined ? undefined : ((value.muted as Array<any>).map(UpdateDiscordAlertRequestMutedItemToJSON)),
    'mode': value.mode,
    'dailyHour': value.dailyHour,
  };
}

