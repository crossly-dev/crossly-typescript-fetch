import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketFeeScheduleResponseSchedule,
  GetVaultMarketFeeScheduleResponseScheduleFromJSON,
  GetVaultMarketFeeScheduleResponseScheduleFromJSONTyped,
  GetVaultMarketFeeScheduleResponseScheduleToJSON,
} from './GetVaultMarketFeeScheduleResponseSchedule.ts';

export interface GetVaultMarketFeeScheduleResponse {
  floorBps: number;
  schedule: GetVaultMarketFeeScheduleResponseSchedule;
  volumeTierCents: number;
  cbxDiscountBps: number;
  referralShareBps: number;
  referralDays: number;
  note: string;
}

export function GetVaultMarketFeeScheduleResponseFromJSON(json: any): GetVaultMarketFeeScheduleResponse {
  return GetVaultMarketFeeScheduleResponseFromJSONTyped(json, false);
}

export function GetVaultMarketFeeScheduleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketFeeScheduleResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'floorBps': json['floorBps'],
    'schedule': GetVaultMarketFeeScheduleResponseScheduleFromJSON(json['schedule']),
    'volumeTierCents': json['volumeTierCents'],
    'cbxDiscountBps': json['cbxDiscountBps'],
    'referralShareBps': json['referralShareBps'],
    'referralDays': json['referralDays'],
    'note': json['note'],
  };
}

export function GetVaultMarketFeeScheduleResponseToJSON(value?: GetVaultMarketFeeScheduleResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'floorBps': value.floorBps,
    'schedule': GetVaultMarketFeeScheduleResponseScheduleToJSON(value.schedule),
    'volumeTierCents': value.volumeTierCents,
    'cbxDiscountBps': value.cbxDiscountBps,
    'referralShareBps': value.referralShareBps,
    'referralDays': value.referralDays,
    'note': value.note,
  };
}

