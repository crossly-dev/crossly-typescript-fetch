import { exists, mapValues } from '../../runtime.ts';
/**
 * The renter can buy the deposit down: pay `feeCents` (per day when perDay) and the deposit drops to `depositAfterCents`.
 */
export interface GetRentalSettingResponseDataDefaultsDamageWaiver {
  enabled: boolean;
  feeCents: number;
  perDay: boolean;
  depositAfterCents: number;
}

export function GetRentalSettingResponseDataDefaultsDamageWaiverFromJSON(json: any): GetRentalSettingResponseDataDefaultsDamageWaiver {
  return GetRentalSettingResponseDataDefaultsDamageWaiverFromJSONTyped(json, false);
}

export function GetRentalSettingResponseDataDefaultsDamageWaiverFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalSettingResponseDataDefaultsDamageWaiver {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'enabled': json['enabled'],
    'feeCents': json['feeCents'],
    'perDay': json['perDay'],
    'depositAfterCents': json['depositAfterCents'],
  };
}

export function GetRentalSettingResponseDataDefaultsDamageWaiverToJSON(value?: GetRentalSettingResponseDataDefaultsDamageWaiver | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'enabled': value.enabled,
    'feeCents': value.feeCents,
    'perDay': value.perDay,
    'depositAfterCents': value.depositAfterCents,
  };
}

