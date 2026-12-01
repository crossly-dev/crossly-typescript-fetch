import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldParentalMeResponseDataControls {
  maxRating: GetWorldParentalMeResponseDataControlsMaxRatingEnum;
  chat: GetWorldParentalMeResponseDataControlsChatEnum;
  /**
   * Crossly Carnival purchases per calendar month (UTC), cents. null = no limit, 0 = purchases off.
   */
  monthlySpendLimitCents?: number | null;
}

export enum GetWorldParentalMeResponseDataControlsMaxRatingEnum {
  Everyone = 'everyone',
  Teen = 'teen'
}/**
*/
export enum GetWorldParentalMeResponseDataControlsChatEnum {
  Off = 'off',
  Friends = 'friends',
  On = 'on'
}

export function GetWorldParentalMeResponseDataControlsFromJSON(json: any): GetWorldParentalMeResponseDataControls {
  return GetWorldParentalMeResponseDataControlsFromJSONTyped(json, false);
}

export function GetWorldParentalMeResponseDataControlsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldParentalMeResponseDataControls {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'maxRating': json['maxRating'],
    'chat': json['chat'],
    'monthlySpendLimitCents': !exists(json, 'monthlySpendLimitCents') ? undefined : json['monthlySpendLimitCents'],
  };
}

export function GetWorldParentalMeResponseDataControlsToJSON(value?: GetWorldParentalMeResponseDataControls | null): any {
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

