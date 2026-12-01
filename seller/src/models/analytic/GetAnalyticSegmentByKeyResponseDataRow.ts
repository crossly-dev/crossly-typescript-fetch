import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticDashboardResponseSellThroughCohort,
  GetAnalyticDashboardResponseSellThroughCohortFromJSON,
  GetAnalyticDashboardResponseSellThroughCohortFromJSONTyped,
  GetAnalyticDashboardResponseSellThroughCohortToJSON,
} from './GetAnalyticDashboardResponseSellThroughCohort.ts';

export interface GetAnalyticSegmentByKeyResponseDataRow {
  key: string;
  label: string;
  listedCount: number;
  activeCount: number;
  unitsSold: number;
  sellThrough: GetAnalyticDashboardResponseSellThroughCohort;
  medianDaysToSell?: number | null;
  netSalesCents: number;
  netProfitCents?: number | null;
  marginRate?: number | null;
  roi?: number | null;
  aspCents?: number | null;
  avgDiscountFromAskRate?: number | null;
  /**
   * Average seller shipping cost per completed sale (the label), null with no sales.
   */
  avgShippingCostCents?: number | null;
  share: number;
  /**
   * n < minN: shown greyed, excluded from "best" insights. n = the cohort, or units sold on a sale-only dim
   * (buyer_region: it has no listings, so no cohort).
   */
  lowSample: boolean;
}

export function GetAnalyticSegmentByKeyResponseDataRowFromJSON(json: any): GetAnalyticSegmentByKeyResponseDataRow {
  return GetAnalyticSegmentByKeyResponseDataRowFromJSONTyped(json, false);
}

export function GetAnalyticSegmentByKeyResponseDataRowFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticSegmentByKeyResponseDataRow {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'label': json['label'],
    'listedCount': json['listedCount'],
    'activeCount': json['activeCount'],
    'unitsSold': json['unitsSold'],
    'sellThrough': GetAnalyticDashboardResponseSellThroughCohortFromJSON(json['sellThrough']),
    'medianDaysToSell': !exists(json, 'medianDaysToSell') ? undefined : json['medianDaysToSell'],
    'netSalesCents': json['netSalesCents'],
    'netProfitCents': !exists(json, 'netProfitCents') ? undefined : json['netProfitCents'],
    'marginRate': !exists(json, 'marginRate') ? undefined : json['marginRate'],
    'roi': !exists(json, 'roi') ? undefined : json['roi'],
    'aspCents': !exists(json, 'aspCents') ? undefined : json['aspCents'],
    'avgDiscountFromAskRate': !exists(json, 'avgDiscountFromAskRate') ? undefined : json['avgDiscountFromAskRate'],
    'avgShippingCostCents': !exists(json, 'avgShippingCostCents') ? undefined : json['avgShippingCostCents'],
    'share': json['share'],
    'lowSample': json['lowSample'],
  };
}

export function GetAnalyticSegmentByKeyResponseDataRowToJSON(value?: GetAnalyticSegmentByKeyResponseDataRow | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'label': value.label,
    'listedCount': value.listedCount,
    'activeCount': value.activeCount,
    'unitsSold': value.unitsSold,
    'sellThrough': GetAnalyticDashboardResponseSellThroughCohortToJSON(value.sellThrough),
    'medianDaysToSell': value.medianDaysToSell,
    'netSalesCents': value.netSalesCents,
    'netProfitCents': value.netProfitCents,
    'marginRate': value.marginRate,
    'roi': value.roi,
    'aspCents': value.aspCents,
    'avgDiscountFromAskRate': value.avgDiscountFromAskRate,
    'avgShippingCostCents': value.avgShippingCostCents,
    'share': value.share,
    'lowSample': value.lowSample,
  };
}

