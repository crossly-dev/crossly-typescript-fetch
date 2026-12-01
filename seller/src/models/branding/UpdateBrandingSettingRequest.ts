import { exists, mapValues } from '../../runtime.ts';
export interface UpdateBrandingSettingRequest {
  /**
   * IANA zone drops and events are scheduled in; null = the seller's browser zone.
   */
  timezone?: string | null;
  notifyFollowers?: boolean;
  botQueue?: boolean;
  botCaptcha?: boolean;
  cartHoldMinutes?: number;
  leftovers?: UpdateBrandingSettingRequestLeftoversEnum;
}

export enum UpdateBrandingSettingRequestLeftoversEnum {
  Relist = 'relist',
  Close = 'close',
  WaitlistNext = 'waitlist_next'
}

export function UpdateBrandingSettingRequestFromJSON(json: any): UpdateBrandingSettingRequest {
  return UpdateBrandingSettingRequestFromJSONTyped(json, false);
}

export function UpdateBrandingSettingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBrandingSettingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'timezone': !exists(json, 'timezone') ? undefined : json['timezone'],
    'notifyFollowers': !exists(json, 'notifyFollowers') ? undefined : json['notifyFollowers'],
    'botQueue': !exists(json, 'botQueue') ? undefined : json['botQueue'],
    'botCaptcha': !exists(json, 'botCaptcha') ? undefined : json['botCaptcha'],
    'cartHoldMinutes': !exists(json, 'cartHoldMinutes') ? undefined : json['cartHoldMinutes'],
    'leftovers': !exists(json, 'leftovers') ? undefined : json['leftovers'],
  };
}

export function UpdateBrandingSettingRequestToJSON(value?: UpdateBrandingSettingRequest | null): any {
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

