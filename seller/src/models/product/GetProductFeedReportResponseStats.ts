import { exists, mapValues } from '../../runtime.ts';
import {
  ListProductFeedsItemLastStatsIssues,
  ListProductFeedsItemLastStatsIssuesFromJSON,
  ListProductFeedsItemLastStatsIssuesFromJSONTyped,
  ListProductFeedsItemLastStatsIssuesToJSON,
} from './ListProductFeedsItemLastStatsIssues.ts';

export interface GetProductFeedReportResponseStats {
  items: number;
  /**
   * Items written with at least one error-severity issue (the channel will reject them).
   */
  itemsWithErrors: number;
  issues: ListProductFeedsItemLastStatsIssues;
  generatedAt: string;
}

export function GetProductFeedReportResponseStatsFromJSON(json: any): GetProductFeedReportResponseStats {
  return GetProductFeedReportResponseStatsFromJSONTyped(json, false);
}

export function GetProductFeedReportResponseStatsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductFeedReportResponseStats {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'items': json['items'],
    'itemsWithErrors': json['itemsWithErrors'],
    'issues': ListProductFeedsItemLastStatsIssuesFromJSON(json['issues']),
    'generatedAt': json['generatedAt'],
  };
}

export function GetProductFeedReportResponseStatsToJSON(value?: GetProductFeedReportResponseStats | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'items': value.items,
    'itemsWithErrors': value.itemsWithErrors,
    'issues': ListProductFeedsItemLastStatsIssuesToJSON(value.issues),
    'generatedAt': value.generatedAt,
  };
}

