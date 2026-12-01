import { exists, mapValues } from '../../runtime.ts';
export interface UpdateLiveSettingRequestGiveaway {
  entryMethod?: UpdateLiveSettingRequestGiveawayEntryMethodEnum;
  entryKeyword?: string | null;
  winnersCount?: number;
}

export enum UpdateLiveSettingRequestGiveawayEntryMethodEnum {
  Follow = 'follow',
  Comment = 'comment',
  Tip = 'tip'
}

export function UpdateLiveSettingRequestGiveawayFromJSON(json: any): UpdateLiveSettingRequestGiveaway {
  return UpdateLiveSettingRequestGiveawayFromJSONTyped(json, false);
}

export function UpdateLiveSettingRequestGiveawayFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateLiveSettingRequestGiveaway {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'entryMethod': !exists(json, 'entryMethod') ? undefined : json['entryMethod'],
    'entryKeyword': !exists(json, 'entryKeyword') ? undefined : json['entryKeyword'],
    'winnersCount': !exists(json, 'winnersCount') ? undefined : json['winnersCount'],
  };
}

export function UpdateLiveSettingRequestGiveawayToJSON(value?: UpdateLiveSettingRequestGiveaway | null): any {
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

