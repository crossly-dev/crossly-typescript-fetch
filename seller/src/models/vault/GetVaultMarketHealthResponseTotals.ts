import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketHealthResponseTotals {
  valueCents: number;
  items: number;
  units: number;
  unitsOnLoan: number;
  unmarkedUnits: number;
  /**
   * Units in the vault that are not on any market (no catalogue variant): not valued here.
   */
  unlistedUnits: number;
}

export function GetVaultMarketHealthResponseTotalsFromJSON(json: any): GetVaultMarketHealthResponseTotals {
  return GetVaultMarketHealthResponseTotalsFromJSONTyped(json, false);
}

export function GetVaultMarketHealthResponseTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketHealthResponseTotals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'valueCents': json['valueCents'],
    'items': json['items'],
    'units': json['units'],
    'unitsOnLoan': json['unitsOnLoan'],
    'unmarkedUnits': json['unmarkedUnits'],
    'unlistedUnits': json['unlistedUnits'],
  };
}

export function GetVaultMarketHealthResponseTotalsToJSON(value?: GetVaultMarketHealthResponseTotals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'valueCents': value.valueCents,
    'items': value.items,
    'units': value.units,
    'unitsOnLoan': value.unitsOnLoan,
    'unmarkedUnits': value.unmarkedUnits,
    'unlistedUnits': value.unlistedUnits,
  };
}

