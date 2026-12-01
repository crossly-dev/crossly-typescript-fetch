import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldParentalChildrenRequestSettings {
  maxRating?: UpdateWorldParentalChildrenRequestSettingsMaxRatingEnum;
  chat?: UpdateWorldParentalChildrenRequestSettingsChatEnum;
  monthlySpendLimitCents?: number | null;
}

export enum UpdateWorldParentalChildrenRequestSettingsMaxRatingEnum {
  Everyone = 'everyone',
  Teen = 'teen'
}/**
*/
export enum UpdateWorldParentalChildrenRequestSettingsChatEnum {
  Off = 'off',
  Friends = 'friends',
  On = 'on'
}

export function UpdateWorldParentalChildrenRequestSettingsFromJSON(json: any): UpdateWorldParentalChildrenRequestSettings {
  return UpdateWorldParentalChildrenRequestSettingsFromJSONTyped(json, false);
}

export function UpdateWorldParentalChildrenRequestSettingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldParentalChildrenRequestSettings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'maxRating': !exists(json, 'maxRating') ? undefined : json['maxRating'],
    'chat': !exists(json, 'chat') ? undefined : json['chat'],
    'monthlySpendLimitCents': !exists(json, 'monthlySpendLimitCents') ? undefined : json['monthlySpendLimitCents'],
  };
}

export function UpdateWorldParentalChildrenRequestSettingsToJSON(value?: UpdateWorldParentalChildrenRequestSettings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'maxRating': value.maxRating,
    'chat': value.chat,
    'monthlySpendLimitCents': value.monthlySpendLimitCents,
  };
}

