import { exists, mapValues } from '../../runtime.ts';
import {
  GetLiveSettingResponseDataSettingsGiveaway,
  GetLiveSettingResponseDataSettingsGiveawayFromJSON,
  GetLiveSettingResponseDataSettingsGiveawayFromJSONTyped,
  GetLiveSettingResponseDataSettingsGiveawayToJSON,
} from './GetLiveSettingResponseDataSettingsGiveaway.ts';

export interface GetLiveSettingResponseDataSettings {
  chatBannedKeywords: Array<string>;
  giveaway: GetLiveSettingResponseDataSettingsGiveaway;
}

export function GetLiveSettingResponseDataSettingsFromJSON(json: any): GetLiveSettingResponseDataSettings {
  return GetLiveSettingResponseDataSettingsFromJSONTyped(json, false);
}

export function GetLiveSettingResponseDataSettingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveSettingResponseDataSettings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chatBannedKeywords': json['chatBannedKeywords'],
    'giveaway': GetLiveSettingResponseDataSettingsGiveawayFromJSON(json['giveaway']),
  };
}

export function GetLiveSettingResponseDataSettingsToJSON(value?: GetLiveSettingResponseDataSettings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'chatBannedKeywords': value.chatBannedKeywords,
    'giveaway': GetLiveSettingResponseDataSettingsGiveawayToJSON(value.giveaway),
  };
}

