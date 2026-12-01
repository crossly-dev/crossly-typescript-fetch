import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketNavResponseTotalsAdministratorNav,
  GetVaultMarketNavResponseTotalsAdministratorNavFromJSON,
  GetVaultMarketNavResponseTotalsAdministratorNavFromJSONTyped,
  GetVaultMarketNavResponseTotalsAdministratorNavToJSON,
} from './GetVaultMarketNavResponseTotalsAdministratorNav.ts';

export interface GetVaultMarketNavResponseTotals {
  administratorNav?: GetVaultMarketNavResponseTotalsAdministratorNav | null;
  level2Cents: number;
  level3Cents: number;
  markNavCents: number;
  bidNavCents: number;
  liquidationNavCents: number;
  onLoanAtMarkCents: number;
  unmarkedUnits: number;
  units: number;
}

export function GetVaultMarketNavResponseTotalsFromJSON(json: any): GetVaultMarketNavResponseTotals {
  return GetVaultMarketNavResponseTotalsFromJSONTyped(json, false);
}

export function GetVaultMarketNavResponseTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketNavResponseTotals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'administratorNav': !exists(json, 'administratorNav') ? undefined : GetVaultMarketNavResponseTotalsAdministratorNavFromJSON(json['administratorNav']),
    'level2Cents': json['level2Cents'],
    'level3Cents': json['level3Cents'],
    'markNavCents': json['markNavCents'],
    'bidNavCents': json['bidNavCents'],
    'liquidationNavCents': json['liquidationNavCents'],
    'onLoanAtMarkCents': json['onLoanAtMarkCents'],
    'unmarkedUnits': json['unmarkedUnits'],
    'units': json['units'],
  };
}

export function GetVaultMarketNavResponseTotalsToJSON(value?: GetVaultMarketNavResponseTotals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'administratorNav': GetVaultMarketNavResponseTotalsAdministratorNavToJSON(value.administratorNav),
    'level2Cents': value.level2Cents,
    'level3Cents': value.level3Cents,
    'markNavCents': value.markNavCents,
    'bidNavCents': value.bidNavCents,
    'liquidationNavCents': value.liquidationNavCents,
    'onLoanAtMarkCents': value.onLoanAtMarkCents,
    'unmarkedUnits': value.unmarkedUnits,
    'units': value.units,
  };
}

