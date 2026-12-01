import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketProofOfReserveByDayResponseAnchor,
  GetVaultMarketProofOfReserveByDayResponseAnchorFromJSON,
  GetVaultMarketProofOfReserveByDayResponseAnchorFromJSONTyped,
  GetVaultMarketProofOfReserveByDayResponseAnchorToJSON,
} from './GetVaultMarketProofOfReserveByDayResponseAnchor.ts';
import {
  GetVaultMarketProofOfReserveByDayResponseUnits,
  GetVaultMarketProofOfReserveByDayResponseUnitsFromJSON,
  GetVaultMarketProofOfReserveByDayResponseUnitsFromJSONTyped,
  GetVaultMarketProofOfReserveByDayResponseUnitsToJSON,
} from './GetVaultMarketProofOfReserveByDayResponseUnits.ts';

export interface GetVaultMarketProofOfReserveByDayResponse {
  day: string;
  root: string;
  leafCount: number;
  methodVersion: number;
  builtAt: string;
  units: GetVaultMarketProofOfReserveByDayResponseUnits;
  loansOpen: number;
  totalInsuredCents: number;
  memo: string;
  anchor: GetVaultMarketProofOfReserveByDayResponseAnchor;
}

export function GetVaultMarketProofOfReserveByDayResponseFromJSON(json: any): GetVaultMarketProofOfReserveByDayResponse {
  return GetVaultMarketProofOfReserveByDayResponseFromJSONTyped(json, false);
}

export function GetVaultMarketProofOfReserveByDayResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketProofOfReserveByDayResponse {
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
    'anchor': GetVaultMarketProofOfReserveByDayResponseAnchorFromJSON(json['anchor']),
  };
}

export function GetVaultMarketProofOfReserveByDayResponseToJSON(value?: GetVaultMarketProofOfReserveByDayResponse | null): any {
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
    'anchor': GetVaultMarketProofOfReserveByDayResponseAnchorToJSON(value.anchor),
  };
}

