import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldParentalChildrenItemControls {
  maxRating: ListWorldParentalChildrenItemControlsMaxRatingEnum;
  chat: ListWorldParentalChildrenItemControlsChatEnum;
  /**
   * Crossly Carnival purchases per calendar month (UTC), cents. null = no limit, 0 = purchases off.
   */
  monthlySpendLimitCents?: number | null;
}

export enum ListWorldParentalChildrenItemControlsMaxRatingEnum {
  Everyone = 'everyone',
  Teen = 'teen'
}/**
*/
export enum ListWorldParentalChildrenItemControlsChatEnum {
  Off = 'off',
  Friends = 'friends',
  On = 'on'
}

export function ListWorldParentalChildrenItemControlsFromJSON(json: any): ListWorldParentalChildrenItemControls {
  return ListWorldParentalChildrenItemControlsFromJSONTyped(json, false);
}

export function ListWorldParentalChildrenItemControlsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldParentalChildrenItemControls {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'maxRating': json['maxRating'],
    'chat': json['chat'],
    'monthlySpendLimitCents': !exists(json, 'monthlySpendLimitCents') ? undefined : json['monthlySpendLimitCents'],
  };
}

export function ListWorldParentalChildrenItemControlsToJSON(value?: ListWorldParentalChildrenItemControls | null): any {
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

