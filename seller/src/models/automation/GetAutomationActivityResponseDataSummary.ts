import { exists, mapValues } from '../../runtime.ts';
import {
  GetAutomationActivityResponseDataSummaryCounts,
  GetAutomationActivityResponseDataSummaryCountsFromJSON,
  GetAutomationActivityResponseDataSummaryCountsFromJSONTyped,
  GetAutomationActivityResponseDataSummaryCountsToJSON,
} from './GetAutomationActivityResponseDataSummaryCounts.ts';
import {
  GetAutomationActivityResponseDataSummaryPlatforms,
  GetAutomationActivityResponseDataSummaryPlatformsFromJSON,
  GetAutomationActivityResponseDataSummaryPlatformsFromJSONTyped,
  GetAutomationActivityResponseDataSummaryPlatformsToJSON,
} from './GetAutomationActivityResponseDataSummaryPlatforms.ts';

export interface GetAutomationActivityResponseDataSummary {
  range: GetAutomationActivityResponseDataSummaryRangeEnum;
  since: string;
  until: string;
  done: number;
  failed: number;
  skipped: number;
  counts: GetAutomationActivityResponseDataSummaryCounts;
  platforms: Array<GetAutomationActivityResponseDataSummaryPlatforms>;
  /**
   * True when the range held more steps than one read covers (the counts are the most recent ones).
   */
  partial: boolean;
}

export enum GetAutomationActivityResponseDataSummaryRangeEnum {
  _24h = '24h',
  _7d = '7d',
  _30d = '30d'
}

export function GetAutomationActivityResponseDataSummaryFromJSON(json: any): GetAutomationActivityResponseDataSummary {
  return GetAutomationActivityResponseDataSummaryFromJSONTyped(json, false);
}

export function GetAutomationActivityResponseDataSummaryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAutomationActivityResponseDataSummary {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'range': json['range'],
    'since': json['since'],
    'until': json['until'],
    'done': json['done'],
    'failed': json['failed'],
    'skipped': json['skipped'],
    'counts': GetAutomationActivityResponseDataSummaryCountsFromJSON(json['counts']),
    'platforms': ((json['platforms'] as Array<any>).map(GetAutomationActivityResponseDataSummaryPlatformsFromJSON)),
    'partial': json['partial'],
  };
}

export function GetAutomationActivityResponseDataSummaryToJSON(value?: GetAutomationActivityResponseDataSummary | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'range': value.range,
    'since': value.since,
    'until': value.until,
    'done': value.done,
    'failed': value.failed,
    'skipped': value.skipped,
    'counts': GetAutomationActivityResponseDataSummaryCountsToJSON(value.counts),
    'platforms': ((value.platforms as Array<any>).map(GetAutomationActivityResponseDataSummaryPlatformsToJSON)),
    'partial': value.partial,
  };
}

