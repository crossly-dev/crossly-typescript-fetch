import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketShareSeryPerkResponseViewingDaysMyBooking {
  id: string;
  guests: number;
}

export function GetBuyerVaultMarketShareSeryPerkResponseViewingDaysMyBookingFromJSON(json: any): GetBuyerVaultMarketShareSeryPerkResponseViewingDaysMyBooking {
  return GetBuyerVaultMarketShareSeryPerkResponseViewingDaysMyBookingFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketShareSeryPerkResponseViewingDaysMyBookingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareSeryPerkResponseViewingDaysMyBooking {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'guests': json['guests'],
  };
}

export function GetBuyerVaultMarketShareSeryPerkResponseViewingDaysMyBookingToJSON(value?: GetBuyerVaultMarketShareSeryPerkResponseViewingDaysMyBooking | null): any {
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

