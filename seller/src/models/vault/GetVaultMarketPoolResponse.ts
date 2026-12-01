import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketPoolResponseUnstakeQueue,
  GetVaultMarketPoolResponseUnstakeQueueFromJSON,
  GetVaultMarketPoolResponseUnstakeQueueFromJSONTyped,
  GetVaultMarketPoolResponseUnstakeQueueToJSON,
} from './GetVaultMarketPoolResponseUnstakeQueue.ts';

export interface GetVaultMarketPoolResponse {
  baseUnits: string;
  heldValueCents?: number | null;
  totalShares: string;
  valueCents: number;
  bookedCents: number;
  markdownCents: number;
  lentCents: number;
  roomCents: number;
  capacityCents: number;
  utilBps: number;
  aprBps: number;
  insuranceFundCents: number;
  stakerShareBps: number;
  cooldownDays: number;
  unstakeQueue: GetVaultMarketPoolResponseUnstakeQueue;
}

export function GetVaultMarketPoolResponseFromJSON(json: any): GetVaultMarketPoolResponse {
  return GetVaultMarketPoolResponseFromJSONTyped(json, false);
}

export function GetVaultMarketPoolResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPoolResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'baseUnits': json['baseUnits'],
    'heldValueCents': !exists(json, 'heldValueCents') ? undefined : json['heldValueCents'],
    'totalShares': json['totalShares'],
    'valueCents': json['valueCents'],
    'bookedCents': json['bookedCents'],
    'markdownCents': json['markdownCents'],
    'lentCents': json['lentCents'],
    'roomCents': json['roomCents'],
    'capacityCents': json['capacityCents'],
    'utilBps': json['utilBps'],
    'aprBps': json['aprBps'],
    'insuranceFundCents': json['insuranceFundCents'],
    'stakerShareBps': json['stakerShareBps'],
    'cooldownDays': json['cooldownDays'],
    'unstakeQueue': GetVaultMarketPoolResponseUnstakeQueueFromJSON(json['unstakeQueue']),
  };
}

export function GetVaultMarketPoolResponseToJSON(value?: GetVaultMarketPoolResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'baseUnits': value.baseUnits,
    'heldValueCents': value.heldValueCents,
    'totalShares': value.totalShares,
    'valueCents': value.valueCents,
    'bookedCents': value.bookedCents,
    'markdownCents': value.markdownCents,
    'lentCents': value.lentCents,
    'roomCents': value.roomCents,
    'capacityCents': value.capacityCents,
    'utilBps': value.utilBps,
    'aprBps': value.aprBps,
    'insuranceFundCents': value.insuranceFundCents,
    'stakerShareBps': value.stakerShareBps,
    'cooldownDays': value.cooldownDays,
    'unstakeQueue': GetVaultMarketPoolResponseUnstakeQueueToJSON(value.unstakeQueue),
  };
}

