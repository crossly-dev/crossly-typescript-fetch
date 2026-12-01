import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketShareSeryPerkResponseViewingDaysMyBooking {
  id: string;
  guests: number;
}

export function GetVaultMarketShareSeryPerkResponseViewingDaysMyBookingFromJSON(json: any): GetVaultMarketShareSeryPerkResponseViewingDaysMyBooking {
  return GetVaultMarketShareSeryPerkResponseViewingDaysMyBookingFromJSONTyped(json, false);
}

export function GetVaultMarketShareSeryPerkResponseViewingDaysMyBookingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareSeryPerkResponseViewingDaysMyBooking {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'guests': json['guests'],
  };
}

export function GetVaultMarketShareSeryPerkResponseViewingDaysMyBookingToJSON(value?: GetVaultMarketShareSeryPerkResponseViewingDaysMyBooking | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'guests': value.guests,
  };
}

