import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketProofOfReserveByDayResponseUnits,
  GetVaultMarketProofOfReserveByDayResponseUnitsFromJSON,
  GetVaultMarketProofOfReserveByDayResponseUnitsFromJSONTyped,
  GetVaultMarketProofOfReserveByDayResponseUnitsToJSON,
} from './GetVaultMarketProofOfReserveByDayResponseUnits.ts';
import {
  GetVaultMarketProofOfReserveResponseLatestAnchor,
  GetVaultMarketProofOfReserveResponseLatestAnchorFromJSON,
  GetVaultMarketProofOfReserveResponseLatestAnchorFromJSONTyped,
  GetVaultMarketProofOfReserveResponseLatestAnchorToJSON,
} from './GetVaultMarketProofOfReserveResponseLatestAnchor.ts';

export interface GetVaultMarketProofOfReserveResponseLatest {
  day: string;
  root: string;
  leafCount: number;
  methodVersion: number;
  builtAt: string;
  units: GetVaultMarketProofOfReserveByDayResponseUnits;
  loansOpen: number;
  totalInsuredCents: number;
  memo: string;
  anchor: GetVaultMarketProofOfReserveResponseLatestAnchor;
}

export function GetVaultMarketProofOfReserveResponseLatestFromJSON(json: any): GetVaultMarketProofOfReserveResponseLatest {
  return GetVaultMarketProofOfReserveResponseLatestFromJSONTyped(json, false);
}

export function GetVaultMarketProofOfReserveResponseLatestFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketProofOfReserveResponseLatest {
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
    'anchor': GetVaultMarketProofOfReserveResponseLatestAnchorFromJSON(json['anchor']),
  };
}

export function GetVaultMarketProofOfReserveResponseLatestToJSON(value?: GetVaultMarketProofOfReserveResponseLatest | null): any {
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
    'anchor': GetVaultMarketProofOfReserveResponseLatestAnchorToJSON(value.anchor),
  };
}

