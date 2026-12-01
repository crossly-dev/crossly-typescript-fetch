import { exists, mapValues } from '../../runtime.ts';
export interface GetRentalSettingResponseDataDefaultsPhotosOut {
  count: number;
  guidance?: string | null;
}

export function GetRentalSettingResponseDataDefaultsPhotosOutFromJSON(json: any): GetRentalSettingResponseDataDefaultsPhotosOut {
  return GetRentalSettingResponseDataDefaultsPhotosOutFromJSONTyped(json, false);
}

export function GetRentalSettingResponseDataDefaultsPhotosOutFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalSettingResponseDataDefaultsPhotosOut {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'count': json['count'],
    'guidance': !exists(json, 'guidance') ? undefined : json['guidance'],
  };
}

export function GetRentalSettingResponseDataDefaultsPhotosOutToJSON(value?: GetRentalSettingResponseDataDefaultsPhotosOut | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'count': value.count,
    'guidance': value.guidance,
  };
}

