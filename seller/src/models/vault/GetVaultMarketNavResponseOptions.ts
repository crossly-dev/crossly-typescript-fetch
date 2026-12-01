import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketNavResponseOptionsPositions,
  GetVaultMarketNavResponseOptionsPositionsFromJSON,
  GetVaultMarketNavResponseOptionsPositionsFromJSONTyped,
  GetVaultMarketNavResponseOptionsPositionsToJSON,
} from './GetVaultMarketNavResponseOptionsPositions.ts';

export interface GetVaultMarketNavResponseOptions {
  positions: Array<GetVaultMarketNavResponseOptionsPositions>;
  valueCents: number;
  asc820Level: number;
  label: string;
}

export function GetVaultMarketNavResponseOptionsFromJSON(json: any): GetVaultMarketNavResponseOptions {
  return GetVaultMarketNavResponseOptionsFromJSONTyped(json, false);
}

export function GetVaultMarketNavResponseOptionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketNavResponseOptions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'positions': ((json['positions'] as Array<any>).map(GetVaultMarketNavResponseOptionsPositionsFromJSON)),
    'valueCents': json['valueCents'],
    'asc820Level': json['asc820Level'],
    'label': json['label'],
  };
}

export function GetVaultMarketNavResponseOptionsToJSON(value?: GetVaultMarketNavResponseOptions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'positions': ((value.positions as Array<any>).map(GetVaultMarketNavResponseOptionsPositionsToJSON)),
    'valueCents': value.valueCents,
    'asc820Level': value.asc820Level,
    'label': value.label,
  };
}

