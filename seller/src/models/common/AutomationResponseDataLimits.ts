import { exists, mapValues } from '../../runtime.ts';
export interface AutomationResponseDataLimits {
  platform: string;
  action: AutomationResponseDataLimitsActionEnum;
  cap: number;
  recommended?: number | null;
  custom: boolean;
}

export enum AutomationResponseDataLimitsActionEnum {
  Offers = 'offers',
  Shares = 'shares',
  Follows = 'follows',
  Relists = 'relists',
  PriceChanges = 'price_changes'
}

export function AutomationResponseDataLimitsFromJSON(json: any): AutomationResponseDataLimits {
  return AutomationResponseDataLimitsFromJSONTyped(json, false);
}

export function AutomationResponseDataLimitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): AutomationResponseDataLimits {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'action': json['action'],
    'cap': json['cap'],
    'recommended': !exists(json, 'recommended') ? undefined : json['recommended'],
    'custom': json['custom'],
  };
}

export function AutomationResponseDataLimitsToJSON(value?: AutomationResponseDataLimits | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'action': value.action,
    'cap': value.cap,
    'recommended': value.recommended,
    'custom': value.custom,
  };
}

