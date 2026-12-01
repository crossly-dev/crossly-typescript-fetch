import { exists, mapValues } from '../../runtime.ts';
export interface GetLiveSettingResponseDataSettingsGiveaway {
  entryMethod: GetLiveSettingResponseDataSettingsGiveawayEntryMethodEnum;
  /**
   * Only for `comment`: the word viewers type to enter.
   */
  entryKeyword?: string | null;
  winnersCount: number;
}

export enum GetLiveSettingResponseDataSettingsGiveawayEntryMethodEnum {
  Follow = 'follow',
  Comment = 'comment',
  Tip = 'tip'
}

export function GetLiveSettingResponseDataSettingsGiveawayFromJSON(json: any): GetLiveSettingResponseDataSettingsGiveaway {
  return GetLiveSettingResponseDataSettingsGiveawayFromJSONTyped(json, false);
}

export function GetLiveSettingResponseDataSettingsGiveawayFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveSettingResponseDataSettingsGiveaway {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'entryMethod': json['entryMethod'],
    'entryKeyword': !exists(json, 'entryKeyword') ? undefined : json['entryKeyword'],
    'winnersCount': json['winnersCount'],
  };
}

export function GetLiveSettingResponseDataSettingsGiveawayToJSON(value?: GetLiveSettingResponseDataSettingsGiveaway | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'entryMethod': value.entryMethod,
    'entryKeyword': value.entryKeyword,
    'winnersCount': value.winnersCount,
  };
}

