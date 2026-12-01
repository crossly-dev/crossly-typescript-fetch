import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketWorthVaultResponseToday {
  since: any | null;
  previousCents: any | null;
  changeCents: any | null;
  changeBps?: any | null;
}

export function GetVaultMarketWorthVaultResponseTodayFromJSON(json: any): GetVaultMarketWorthVaultResponseToday {
  return GetVaultMarketWorthVaultResponseTodayFromJSONTyped(json, false);
}

export function GetVaultMarketWorthVaultResponseTodayFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWorthVaultResponseToday {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'since': json['since'],
    'previousCents': json['previousCents'],
    'changeCents': json['changeCents'],
    'changeBps': !exists(json, 'changeBps') ? undefined : json['changeBps'],
  };
}

export function GetVaultMarketWorthVaultResponseTodayToJSON(value?: GetVaultMarketWorthVaultResponseToday | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'since': value.since,
    'previousCents': value.previousCents,
    'changeCents': value.changeCents,
    'changeBps': value.changeBps,
  };
}

