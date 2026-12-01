import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldTransparencyResponseDataAppeals,
  GetWorldTransparencyResponseDataAppealsFromJSON,
  GetWorldTransparencyResponseDataAppealsFromJSONTyped,
  GetWorldTransparencyResponseDataAppealsToJSON,
} from './GetWorldTransparencyResponseDataAppeals.ts';
import {
  GetWorldTransparencyResponseDataPublishReviews,
  GetWorldTransparencyResponseDataPublishReviewsFromJSON,
  GetWorldTransparencyResponseDataPublishReviewsFromJSONTyped,
  GetWorldTransparencyResponseDataPublishReviewsToJSON,
} from './GetWorldTransparencyResponseDataPublishReviews.ts';
import {
  GetWorldTransparencyResponseDataReportsByReason,
  GetWorldTransparencyResponseDataReportsByReasonFromJSON,
  GetWorldTransparencyResponseDataReportsByReasonFromJSONTyped,
  GetWorldTransparencyResponseDataReportsByReasonToJSON,
} from './GetWorldTransparencyResponseDataReportsByReason.ts';
import {
  GetWorldTransparencyResponseDataReportsDecided,
  GetWorldTransparencyResponseDataReportsDecidedFromJSON,
  GetWorldTransparencyResponseDataReportsDecidedFromJSONTyped,
  GetWorldTransparencyResponseDataReportsDecidedToJSON,
} from './GetWorldTransparencyResponseDataReportsDecided.ts';
import {
  GetWorldTransparencyResponseDataSecondReviews,
  GetWorldTransparencyResponseDataSecondReviewsFromJSON,
  GetWorldTransparencyResponseDataSecondReviewsFromJSONTyped,
  GetWorldTransparencyResponseDataSecondReviewsToJSON,
} from './GetWorldTransparencyResponseDataSecondReviews.ts';
import {
  GetWorldTransparencyResponseDataTotals,
  GetWorldTransparencyResponseDataTotalsFromJSON,
  GetWorldTransparencyResponseDataTotalsFromJSONTyped,
  GetWorldTransparencyResponseDataTotalsToJSON,
} from './GetWorldTransparencyResponseDataTotals.ts';

export interface GetWorldTransparencyResponseData {
  month: string;
  generatedAt: string;
  totals: GetWorldTransparencyResponseDataTotals;
  reportsByReason: Array<GetWorldTransparencyResponseDataReportsByReason>;
  reportsBySource: Array<GetWorldTransparencyResponseDataReportsByReason>;
  reportsSevere: number;
  reportsDecided: GetWorldTransparencyResponseDataReportsDecided;
  medianHoursToDecision?: number | null;
  actionsByKind: Array<GetWorldTransparencyResponseDataReportsByReason>;
  actionsByIssuer: Array<GetWorldTransparencyResponseDataReportsByReason>;
  altCarries: number;
  appeals: GetWorldTransparencyResponseDataAppeals;
  publishReviews: GetWorldTransparencyResponseDataPublishReviews;
  secondReviews: GetWorldTransparencyResponseDataSecondReviews;
  parentLinks: number;
  matureEligibleAccounts: number;
  publishedAt: string;
}

export function GetWorldTransparencyResponseDataFromJSON(json: any): GetWorldTransparencyResponseData {
  return GetWorldTransparencyResponseDataFromJSONTyped(json, false);
}

export function GetWorldTransparencyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldTransparencyResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'month': json['month'],
    'generatedAt': json['generatedAt'],
    'totals': GetWorldTransparencyResponseDataTotalsFromJSON(json['totals']),
    'reportsByReason': ((json['reportsByReason'] as Array<any>).map(GetWorldTransparencyResponseDataReportsByReasonFromJSON)),
    'reportsBySource': ((json['reportsBySource'] as Array<any>).map(GetWorldTransparencyResponseDataReportsByReasonFromJSON)),
    'reportsSevere': json['reportsSevere'],
    'reportsDecided': GetWorldTransparencyResponseDataReportsDecidedFromJSON(json['reportsDecided']),
    'medianHoursToDecision': !exists(json, 'medianHoursToDecision') ? undefined : json['medianHoursToDecision'],
    'actionsByKind': ((json['actionsByKind'] as Array<any>).map(GetWorldTransparencyResponseDataReportsByReasonFromJSON)),
    'actionsByIssuer': ((json['actionsByIssuer'] as Array<any>).map(GetWorldTransparencyResponseDataReportsByReasonFromJSON)),
    'altCarries': json['altCarries'],
    'appeals': GetWorldTransparencyResponseDataAppealsFromJSON(json['appeals']),
    'publishReviews': GetWorldTransparencyResponseDataPublishReviewsFromJSON(json['publishReviews']),
    'secondReviews': GetWorldTransparencyResponseDataSecondReviewsFromJSON(json['secondReviews']),
    'parentLinks': json['parentLinks'],
    'matureEligibleAccounts': json['matureEligibleAccounts'],
    'publishedAt': json['publishedAt'],
  };
}

export function GetWorldTransparencyResponseDataToJSON(value?: GetWorldTransparencyResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'month': value.month,
    'generatedAt': value.generatedAt,
    'totals': GetWorldTransparencyResponseDataTotalsToJSON(value.totals),
    'reportsByReason': ((value.reportsByReason as Array<any>).map(GetWorldTransparencyResponseDataReportsByReasonToJSON)),
    'reportsBySource': ((value.reportsBySource as Array<any>).map(GetWorldTransparencyResponseDataReportsByReasonToJSON)),
    'reportsSevere': value.reportsSevere,
    'reportsDecided': GetWorldTransparencyResponseDataReportsDecidedToJSON(value.reportsDecided),
    'medianHoursToDecision': value.medianHoursToDecision,
    'actionsByKind': ((value.actionsByKind as Array<any>).map(GetWorldTransparencyResponseDataReportsByReasonToJSON)),
    'actionsByIssuer': ((value.actionsByIssuer as Array<any>).map(GetWorldTransparencyResponseDataReportsByReasonToJSON)),
    'altCarries': value.altCarries,
    'appeals': GetWorldTransparencyResponseDataAppealsToJSON(value.appeals),
    'publishReviews': GetWorldTransparencyResponseDataPublishReviewsToJSON(value.publishReviews),
    'secondReviews': GetWorldTransparencyResponseDataSecondReviewsToJSON(value.secondReviews),
    'parentLinks': value.parentLinks,
    'matureEligibleAccounts': value.matureEligibleAccounts,
    'publishedAt': value.publishedAt,
  };
}

