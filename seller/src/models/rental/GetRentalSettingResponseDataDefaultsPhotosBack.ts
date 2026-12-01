import { exists, mapValues } from '../../runtime.ts';
/**
 * Photos the seller takes at inspection when it comes back: at least 2, the same as on the way out.
 */
export interface GetRentalSettingResponseDataDefaultsPhotosBack {
  count: number;
}

export function GetRentalSettingResponseDataDefaultsPhotosBackFromJSON(json: any): GetRentalSettingResponseDataDefaultsPhotosBack {
  return GetRentalSettingResponseDataDefaultsPhotosBackFromJSONTyped(json, false);
}

export function GetRentalSettingResponseDataDefaultsPhotosBackFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalSettingResponseDataDefaultsPhotosBack {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'count': json['count'],
  };
}

export function GetRentalSettingResponseDataDefaultsPhotosBackToJSON(value?: GetRentalSettingResponseDataDefaultsPhotosBack | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'count': value.count,
  };
}

