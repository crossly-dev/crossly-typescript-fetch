import { exists, mapValues } from '../../runtime.ts';
import {
  FromTo,
  FromToFromJSON,
  FromToFromJSONTyped,
  FromToToJSON,
} from '../common/FromTo.ts';

/**
 * The resolved window (its granularity buckets `velocity`).
 */
export interface GetAnalyticInventoryResponseDataPeriod {
  from: string;
  to: string;
  tz: string;
  granularity: GetAnalyticInventoryResponseDataPeriodGranularityEnum;
  compare?: FromTo | null;
}

export enum GetAnalyticInventoryResponseDataPeriodGranularityEnum {
  Day = 'day',
  Week = 'week',
  Month = 'month'
}

export function GetAnalyticInventoryResponseDataPeriodFromJSON(json: any): GetAnalyticInventoryResponseDataPeriod {
  return GetAnalyticInventoryResponseDataPeriodFromJSONTyped(json, false);
}

export function GetAnalyticInventoryResponseDataPeriodFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticInventoryResponseDataPeriod {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'from': json['from'],
    'to': json['to'],
    'tz': json['tz'],
    'granularity': json['granularity'],
    'compare': !exists(json, 'compare') ? undefined : FromToFromJSON(json['compare']),
  };
}

export function GetAnalyticInventoryResponseDataPeriodToJSON(value?: GetAnalyticInventoryResponseDataPeriod | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'from': value.from,
    'to': value.to,
    'tz': value.tz,
    'granularity': value.granularity,
    'compare': FromToToJSON(value.compare),
  };
}

