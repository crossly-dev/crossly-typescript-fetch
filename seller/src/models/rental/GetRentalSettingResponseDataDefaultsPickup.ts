import { exists, mapValues } from '../../runtime.ts';
export interface GetRentalSettingResponseDataDefaultsPickup {
  enabled: boolean;
  address?: string | null;
  windows?: string | null;
}

export function GetRentalSettingResponseDataDefaultsPickupFromJSON(json: any): GetRentalSettingResponseDataDefaultsPickup {
  return GetRentalSettingResponseDataDefaultsPickupFromJSONTyped(json, false);
}

export function GetRentalSettingResponseDataDefaultsPickupFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalSettingResponseDataDefaultsPickup {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'enabled': json['enabled'],
    'address': !exists(json, 'address') ? undefined : json['address'],
    'windows': !exists(json, 'windows') ? undefined : json['windows'],
  };
}

export function GetRentalSettingResponseDataDefaultsPickupToJSON(value?: GetRentalSettingResponseDataDefaultsPickup | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'enabled': value.enabled,
    'address': value.address,
    'windows': value.windows,
  };
}

