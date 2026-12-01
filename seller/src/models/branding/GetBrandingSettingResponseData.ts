import { exists, mapValues } from '../../runtime.ts';
export interface GetBrandingSettingResponseData {
  /**
   * IANA zone drops and events are scheduled in; null = the seller's browser zone.
   */
  timezone?: string | null;
  notifyFollowers: boolean;
  botQueue: boolean;
  botCaptcha: boolean;
  cartHoldMinutes: number;
  leftovers: GetBrandingSettingResponseDataLeftoversEnum;
}

export enum GetBrandingSettingResponseDataLeftoversEnum {
  Relist = 'relist',
  Close = 'close',
  WaitlistNext = 'waitlist_next'
}

export function GetBrandingSettingResponseDataFromJSON(json: any): GetBrandingSettingResponseData {
  return GetBrandingSettingResponseDataFromJSONTyped(json, false);
}

export function GetBrandingSettingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBrandingSettingResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'timezone': !exists(json, 'timezone') ? undefined : json['timezone'],
    'notifyFollowers': json['notifyFollowers'],
    'botQueue': json['botQueue'],
    'botCaptcha': json['botCaptcha'],
    'cartHoldMinutes': json['cartHoldMinutes'],
    'leftovers': json['leftovers'],
  };
}

export function GetBrandingSettingResponseDataToJSON(value?: GetBrandingSettingResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'timezone': value.timezone,
    'notifyFollowers': value.notifyFollowers,
    'botQueue': value.botQueue,
    'botCaptcha': value.botCaptcha,
    'cartHoldMinutes': value.cartHoldMinutes,
    'leftovers': value.leftovers,
  };
}

