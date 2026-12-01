import { exists, mapValues } from '../../runtime.ts';
import {
  GetWeb3CollectorResponseMarks,
  GetWeb3CollectorResponseMarksFromJSON,
  GetWeb3CollectorResponseMarksFromJSONTyped,
  GetWeb3CollectorResponseMarksToJSON,
} from './GetWeb3CollectorResponseMarks.ts';

export interface GetWeb3CollectorResponse {
  /**
   * Distinct NFTs bought through Crossly that count.
   */
  count: number;
  tier?: number | null;
  next?: number | null;
  rewardBps: number;
  /**
   * Relist rewards paid so far, cents.
   */
  rewardsPaidCents: number;
  marks: Array<GetWeb3CollectorResponseMarks>;
}

export function GetWeb3CollectorResponseFromJSON(json: any): GetWeb3CollectorResponse {
  return GetWeb3CollectorResponseFromJSONTyped(json, false);
}

export function GetWeb3CollectorResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CollectorResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'count': json['count'],
    'tier': !exists(json, 'tier') ? undefined : json['tier'],
    'next': !exists(json, 'next') ? undefined : json['next'],
    'rewardBps': json['rewardBps'],
    'rewardsPaidCents': json['rewardsPaidCents'],
    'marks': ((json['marks'] as Array<any>).map(GetWeb3CollectorResponseMarksFromJSON)),
  };
}

export function GetWeb3CollectorResponseToJSON(value?: GetWeb3CollectorResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'count': value.count,
    'tier': value.tier,
    'next': value.next,
    'rewardBps': value.rewardBps,
    'rewardsPaidCents': value.rewardsPaidCents,
    'marks': ((value.marks as Array<any>).map(GetWeb3CollectorResponseMarksToJSON)),
  };
}

