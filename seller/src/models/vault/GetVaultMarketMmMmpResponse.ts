import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketMmMmpResponse {
  enabled: boolean;
  windowSeconds: number;
  maxUnits?: number | null;
  maxNotionalCents?: number | null;
  freezeSeconds: number;
  frozen: boolean;
  frozenUntil?: string | null;
  trips: number;
  lastTripAt?: string | null;
}

export function GetVaultMarketMmMmpResponseFromJSON(json: any): GetVaultMarketMmMmpResponse {
  return GetVaultMarketMmMmpResponseFromJSONTyped(json, false);
}

export function GetVaultMarketMmMmpResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketMmMmpResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'enabled': json['enabled'],
    'windowSeconds': json['windowSeconds'],
    'maxUnits': !exists(json, 'maxUnits') ? undefined : json['maxUnits'],
    'maxNotionalCents': !exists(json, 'maxNotionalCents') ? undefined : json['maxNotionalCents'],
    'freezeSeconds': json['freezeSeconds'],
    'frozen': json['frozen'],
    'frozenUntil': !exists(json, 'frozenUntil') ? undefined : json['frozenUntil'],
    'trips': json['trips'],
    'lastTripAt': !exists(json, 'lastTripAt') ? undefined : json['lastTripAt'],
  };
}

export function GetVaultMarketMmMmpResponseToJSON(value?: GetVaultMarketMmMmpResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'enabled': value.enabled,
    'windowSeconds': value.windowSeconds,
    'maxUnits': value.maxUnits,
    'maxNotionalCents': value.maxNotionalCents,
    'freezeSeconds': value.freezeSeconds,
    'frozen': value.frozen,
    'frozenUntil': value.frozenUntil,
    'trips': value.trips,
    'lastTripAt': value.lastTripAt,
  };
}

