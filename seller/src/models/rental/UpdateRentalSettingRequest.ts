import { exists, mapValues } from '../../runtime.ts';
export interface UpdateRentalSettingRequest {
  defaults?: { [key: string]: any; };
  payoutTiming?: UpdateRentalSettingRequestPayoutTimingEnum;
}

export enum UpdateRentalSettingRequestPayoutTimingEnum {
  Start = 'on_start',
  Return = 'on_return'
}

export function UpdateRentalSettingRequestFromJSON(json: any): UpdateRentalSettingRequest {
  return UpdateRentalSettingRequestFromJSONTyped(json, false);
}

export function UpdateRentalSettingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateRentalSettingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'defaults': !exists(json, 'defaults') ? undefined : json['defaults'],
    'payoutTiming': !exists(json, 'payoutTiming') ? undefined : json['payoutTiming'],
  };
}

export function UpdateRentalSettingRequestToJSON(value?: UpdateRentalSettingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'defaults': value.defaults,
    'payoutTiming': value.payoutTiming,
  };
}

