import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketLiquidityResponseComponents {
  name: GetVaultMarketLiquidityResponseComponentsNameEnum;
  value?: number | null;
  percentile?: number | null;
  weight: number;
  better: GetVaultMarketLiquidityResponseComponentsBetterEnum;
}

export enum GetVaultMarketLiquidityResponseComponentsNameEnum {
  Trades30d = 'trades30d',
  Trades90d = 'trades90d',
  Counterparties90d = 'counterparties90d',
  MedianGapDays = 'medianGapDays',
  SpreadBps = 'spreadBps',
  TwoSidedShare = 'twoSidedShare',
  DepthCents = 'depthCents',
  Amihud = 'amihud',
  RollBps = 'rollBps'
}/**
*/
export enum GetVaultMarketLiquidityResponseComponentsBetterEnum {
  Low = 'low',
  High = 'high'
}

export function GetVaultMarketLiquidityResponseComponentsFromJSON(json: any): GetVaultMarketLiquidityResponseComponents {
  return GetVaultMarketLiquidityResponseComponentsFromJSONTyped(json, false);
}

export function GetVaultMarketLiquidityResponseComponentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketLiquidityResponseComponents {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'value': !exists(json, 'value') ? undefined : json['value'],
    'percentile': !exists(json, 'percentile') ? undefined : json['percentile'],
    'weight': json['weight'],
    'better': json['better'],
  };
}

export function GetVaultMarketLiquidityResponseComponentsToJSON(value?: GetVaultMarketLiquidityResponseComponents | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'value': value.value,
    'percentile': value.percentile,
    'weight': value.weight,
    'better': value.better,
  };
}

