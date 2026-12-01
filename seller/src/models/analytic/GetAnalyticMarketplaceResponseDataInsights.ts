import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticMarketplaceResponseDataInsightsAction,
  GetAnalyticMarketplaceResponseDataInsightsActionFromJSON,
  GetAnalyticMarketplaceResponseDataInsightsActionFromJSONTyped,
  GetAnalyticMarketplaceResponseDataInsightsActionToJSON,
} from './GetAnalyticMarketplaceResponseDataInsightsAction.ts';
import {
  GetAnalyticMarketplaceResponseDataInsightsSubject,
  GetAnalyticMarketplaceResponseDataInsightsSubjectFromJSON,
  GetAnalyticMarketplaceResponseDataInsightsSubjectFromJSONTyped,
  GetAnalyticMarketplaceResponseDataInsightsSubjectToJSON,
} from './GetAnalyticMarketplaceResponseDataInsightsSubject.ts';

export interface GetAnalyticMarketplaceResponseDataInsights {
  id: string;
  severity: GetAnalyticMarketplaceResponseDataInsightsSeverityEnum;
  title: string;
  body: string;
  metricId?: GetAnalyticMarketplaceResponseDataInsightsMetricIdEnum;
  action?: GetAnalyticMarketplaceResponseDataInsightsAction | null;
  subject?: GetAnalyticMarketplaceResponseDataInsightsSubject | null;
}

export enum GetAnalyticMarketplaceResponseDataInsightsSeverityEnum {
  Info = 'info',
  Warn = 'warn',
  Opportunity = 'opportunity'
}/**
*/
export enum GetAnalyticMarketplaceResponseDataInsightsMetricIdEnum {
  Orders = 'orders',
  NetSales = 'netSales',
  NetProfit = 'netProfit',
  UnitsSold = 'unitsSold',
  Asp = 'asp',
  MarginRate = 'marginRate',
  SellThroughRate = 'sellThroughRate',
  MedianDaysToSell = 'medianDaysToSell',
  ActiveListings = 'activeListings',
  TakeRate = 'takeRate',
  GrossSales = 'grossSales',
  Refunds = 'refunds',
  Fees = 'fees',
  ShippingCost = 'shippingCost',
  ShippingCharged = 'shippingCharged',
  ShippingSubsidy = 'shippingSubsidy',
  Cogs = 'cogs',
  Roi = 'roi',
  ListedCount = 'listedCount',
  P75DaysToSell = 'p75DaysToSell',
  CancelRate = 'cancelRate',
  ReturnRate = 'returnRate',
  Offers = 'offers',
  OfferAcceptRate = 'offerAcceptRate',
  AvgOfferPctOfAsk = 'avgOfferPctOfAsk',
  OffersSent = 'offersSent',
  OfferConvertRate = 'offerConvertRate',
  OfferGrossSales = 'offerGrossSales',
  OfferNetProfit = 'offerNetProfit',
  OfferDiscountGiven = 'offerDiscountGiven',
  Views = 'views',
  Favorites = 'favorites',
  FavoriteRate = 'favoriteRate',
  ViewToOfferRate = 'viewToOfferRate',
  ViewsPerListingDay = 'viewsPerListingDay',
  CrosspostCoverage = 'crosspostCoverage',
  StaleShare = 'staleShare',
  CostCoverage = 'costCoverage'
}

export function GetAnalyticMarketplaceResponseDataInsightsFromJSON(json: any): GetAnalyticMarketplaceResponseDataInsights {
  return GetAnalyticMarketplaceResponseDataInsightsFromJSONTyped(json, false);
}

export function GetAnalyticMarketplaceResponseDataInsightsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticMarketplaceResponseDataInsights {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'severity': json['severity'],
    'title': json['title'],
    'body': json['body'],
    'metricId': !exists(json, 'metricId') ? undefined : json['metricId'],
    'action': !exists(json, 'action') ? undefined : GetAnalyticMarketplaceResponseDataInsightsActionFromJSON(json['action']),
    'subject': !exists(json, 'subject') ? undefined : GetAnalyticMarketplaceResponseDataInsightsSubjectFromJSON(json['subject']),
  };
}

export function GetAnalyticMarketplaceResponseDataInsightsToJSON(value?: GetAnalyticMarketplaceResponseDataInsights | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'severity': value.severity,
    'title': value.title,
    'body': value.body,
    'metricId': value.metricId,
    'action': GetAnalyticMarketplaceResponseDataInsightsActionToJSON(value.action),
    'subject': GetAnalyticMarketplaceResponseDataInsightsSubjectToJSON(value.subject),
  };
}

