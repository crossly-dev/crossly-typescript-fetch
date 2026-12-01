import { exists, mapValues } from '../../runtime.ts';
export interface GetRentalSettingResponseDataDefaultsExtensions {
  allowed: boolean;
  perDayCents?: number | null;
  autoApprove: boolean;
}

export function GetRentalSettingResponseDataDefaultsExtensionsFromJSON(json: any): GetRentalSettingResponseDataDefaultsExtensions {
  return GetRentalSettingResponseDataDefaultsExtensionsFromJSONTyped(json, false);
}

export function GetRentalSettingResponseDataDefaultsExtensionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalSettingResponseDataDefaultsExtensions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'allowed': json['allowed'],
    'perDayCents': !exists(json, 'perDayCents') ? undefined : json['perDayCents'],
    'autoApprove': json['autoApprove'],
  };
}

export function GetRentalSettingResponseDataDefaultsExtensionsToJSON(value?: GetRentalSettingResponseDataDefaultsExtensions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'allowed': value.allowed,
    'perDayCents': value.perDayCents,
    'autoApprove': value.autoApprove,
  };
}

