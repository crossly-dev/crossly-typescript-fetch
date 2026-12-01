import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketMarketModelResponseLuldBand,
  GetVaultMarketMarketModelResponseLuldBandFromJSON,
  GetVaultMarketMarketModelResponseLuldBandFromJSONTyped,
  GetVaultMarketMarketModelResponseLuldBandToJSON,
} from './GetVaultMarketMarketModelResponseLuldBand.ts';

export interface GetVaultMarketMarketModelResponseLuld {
  referenceCents?: number | null;
  band?: GetVaultMarketMarketModelResponseLuldBand | null;
  opening: boolean;
  phase: GetVaultMarketMarketModelResponseLuldPhaseEnum;
  limitSince?: string | null;
  pausedUntil?: string | null;
}

export enum GetVaultMarketMarketModelResponseLuldPhaseEnum {
  Limit = 'limit',
  Paused = 'paused',
  Normal = 'normal'
}

export function GetVaultMarketMarketModelResponseLuldFromJSON(json: any): GetVaultMarketMarketModelResponseLuld {
  return GetVaultMarketMarketModelResponseLuldFromJSONTyped(json, false);
}

export function GetVaultMarketMarketModelResponseLuldFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketMarketModelResponseLuld {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'referenceCents': !exists(json, 'referenceCents') ? undefined : json['referenceCents'],
    'band': !exists(json, 'band') ? undefined : GetVaultMarketMarketModelResponseLuldBandFromJSON(json['band']),
    'opening': json['opening'],
    'phase': json['phase'],
    'limitSince': !exists(json, 'limitSince') ? undefined : json['limitSince'],
    'pausedUntil': !exists(json, 'pausedUntil') ? undefined : json['pausedUntil'],
  };
}

export function GetVaultMarketMarketModelResponseLuldToJSON(value?: GetVaultMarketMarketModelResponseLuld | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'referenceCents': value.referenceCents,
    'band': GetVaultMarketMarketModelResponseLuldBandToJSON(value.band),
    'opening': value.opening,
    'phase': value.phase,
    'limitSince': value.limitSince,
    'pausedUntil': value.pausedUntil,
  };
}

