import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketChannelResponseNudgesToday,
  GetVaultMarketChannelResponseNudgesTodayFromJSON,
  GetVaultMarketChannelResponseNudgesTodayFromJSONTyped,
  GetVaultMarketChannelResponseNudgesTodayToJSON,
} from './GetVaultMarketChannelResponseNudgesToday.ts';

export interface GetVaultMarketChannelResponse {
  telegramLinked: boolean;
  nudgesToday: GetVaultMarketChannelResponseNudgesToday;
  digestEvent: string;
  alertsEvent: string;
  telegramAlerts: boolean;
  telegramDigest: boolean;
  pushCapPerDay: number;
}

export function GetVaultMarketChannelResponseFromJSON(json: any): GetVaultMarketChannelResponse {
  return GetVaultMarketChannelResponseFromJSONTyped(json, false);
}

export function GetVaultMarketChannelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketChannelResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'telegramLinked': json['telegramLinked'],
    'nudgesToday': GetVaultMarketChannelResponseNudgesTodayFromJSON(json['nudgesToday']),
    'digestEvent': json['digestEvent'],
    'alertsEvent': json['alertsEvent'],
    'telegramAlerts': json['telegramAlerts'],
    'telegramDigest': json['telegramDigest'],
    'pushCapPerDay': json['pushCapPerDay'],
  };
}

export function GetVaultMarketChannelResponseToJSON(value?: GetVaultMarketChannelResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'telegramLinked': value.telegramLinked,
    'nudgesToday': GetVaultMarketChannelResponseNudgesTodayToJSON(value.nudgesToday),
    'digestEvent': value.digestEvent,
    'alertsEvent': value.alertsEvent,
    'telegramAlerts': value.telegramAlerts,
    'telegramDigest': value.telegramDigest,
    'pushCapPerDay': value.pushCapPerDay,
  };
}

