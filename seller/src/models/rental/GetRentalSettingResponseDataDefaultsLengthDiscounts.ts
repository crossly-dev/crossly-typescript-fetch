import { exists, mapValues } from '../../runtime.ts';
export interface GetRentalSettingResponseDataDefaultsLengthDiscounts {
  minDays: number;
  bps: number;
}

export function GetRentalSettingResponseDataDefaultsLengthDiscountsFromJSON(json: any): GetRentalSettingResponseDataDefaultsLengthDiscounts {
  return GetRentalSettingResponseDataDefaultsLengthDiscountsFromJSONTyped(json, false);
}

export function GetRentalSettingResponseDataDefaultsLengthDiscountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalSettingResponseDataDefaultsLengthDiscounts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'minDays': json['minDays'],
    'bps': json['bps'],
  };
}

export function GetRentalSettingResponseDataDefaultsLengthDiscountsToJSON(value?: GetRentalSettingResponseDataDefaultsLengthDiscounts | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'minDays': value.minDays,
    'bps': value.bps,
  };
}

