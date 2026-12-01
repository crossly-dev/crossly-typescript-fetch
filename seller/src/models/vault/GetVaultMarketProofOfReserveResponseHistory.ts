import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketProofOfReserveByDayResponseUnits,
  GetVaultMarketProofOfReserveByDayResponseUnitsFromJSON,
  GetVaultMarketProofOfReserveByDayResponseUnitsFromJSONTyped,
  GetVaultMarketProofOfReserveByDayResponseUnitsToJSON,
} from './GetVaultMarketProofOfReserveByDayResponseUnits.ts';

export interface GetVaultMarketProofOfReserveResponseHistory {
  day: string;
  root: string;
  leafCount: number;
  methodVersion: number;
  builtAt: string;
  units: GetVaultMarketProofOfReserveByDayResponseUnits;
  loansOpen: number;
  totalInsuredCents: number;
  memo: string;
}

export function GetVaultMarketProofOfReserveResponseHistoryFromJSON(json: any): GetVaultMarketProofOfReserveResponseHistory {
  return GetVaultMarketProofOfReserveResponseHistoryFromJSONTyped(json, false);
}

export function GetVaultMarketProofOfReserveResponseHistoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketProofOfReserveResponseHistory {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'root': json['root'],
    'leafCount': json['leafCount'],
    'methodVersion': json['methodVersion'],
    'builtAt': json['builtAt'],
    'units': GetVaultMarketProofOfReserveByDayResponseUnitsFromJSON(json['units']),
    'loansOpen': json['loansOpen'],
    'totalInsuredCents': json['totalInsuredCents'],
    'memo': json['memo'],
  };
}

export function GetVaultMarketProofOfReserveResponseHistoryToJSON(value?: GetVaultMarketProofOfReserveResponseHistory | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'root': value.root,
    'leafCount': value.leafCount,
    'methodVersion': value.methodVersion,
    'builtAt': value.builtAt,
    'units': GetVaultMarketProofOfReserveByDayResponseUnitsToJSON(value.units),
    'loansOpen': value.loansOpen,
    'totalInsuredCents': value.totalInsuredCents,
    'memo': value.memo,
  };
}

