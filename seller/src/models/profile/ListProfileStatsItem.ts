import { exists, mapValues } from '../../runtime.ts';
import {
  GetBookExpenseResponseDataRange,
  GetBookExpenseResponseDataRangeFromJSON,
  GetBookExpenseResponseDataRangeFromJSONTyped,
  GetBookExpenseResponseDataRangeToJSON,
} from '../book/GetBookExpenseResponseDataRange.ts';
import {
  ListProfileStatsItemCompare,
  ListProfileStatsItemCompareFromJSON,
  ListProfileStatsItemCompareFromJSONTyped,
  ListProfileStatsItemCompareToJSON,
} from './ListProfileStatsItemCompare.ts';
import {
  ListProfileStatsItemCoverage,
  ListProfileStatsItemCoverageFromJSON,
  ListProfileStatsItemCoverageFromJSONTyped,
  ListProfileStatsItemCoverageToJSON,
} from './ListProfileStatsItemCoverage.ts';
import {
  ListProfileStatsItemDetail,
  ListProfileStatsItemDetailFromJSON,
  ListProfileStatsItemDetailFromJSONTyped,
  ListProfileStatsItemDetailToJSON,
} from './ListProfileStatsItemDetail.ts';
import {
  ListProfileStatsItemDisplay,
  ListProfileStatsItemDisplayFromJSON,
  ListProfileStatsItemDisplayFromJSONTyped,
  ListProfileStatsItemDisplayToJSON,
} from './ListProfileStatsItemDisplay.ts';
import {
  ListProfileStatsItemItems,
  ListProfileStatsItemItemsFromJSON,
  ListProfileStatsItemItemsFromJSONTyped,
  ListProfileStatsItemItemsToJSON,
} from './ListProfileStatsItemItems.ts';
import {
  ListProfileStatsItemPerPlatform,
  ListProfileStatsItemPerPlatformFromJSON,
  ListProfileStatsItemPerPlatformFromJSONTyped,
  ListProfileStatsItemPerPlatformToJSON,
} from './ListProfileStatsItemPerPlatform.ts';
import {
  ListProfileStatsItemSeries,
  ListProfileStatsItemSeriesFromJSON,
  ListProfileStatsItemSeriesFromJSONTyped,
  ListProfileStatsItemSeriesToJSON,
} from './ListProfileStatsItemSeries.ts';

export interface ListProfileStatsItem {
  key: ListProfileStatsItemKeyEnum;
  range: GetBookExpenseResponseDataRange;
  display: ListProfileStatsItemDisplay;
  /**
   * Public: present only when display.mode === 'exact'. Owner: always.
   */
  value?: number | null;
  /**
   * list / split stats. `value` only in exact owner views.
   */
  items?: Array<ListProfileStatsItemItems> | null;
  /**
   * Trend points. Public non-exact: normalised 0..1.
   */
  series?: Array<ListProfileStatsItemSeries> | null;
  detail?: ListProfileStatsItemDetail | null;
  /**
   * Additive to the C0 contract (stats track): the same stat per shown marketplace, for gmv / items_sold /
   * orders / avg_sale_price (the platforms block). `text` is in this value's display mode; `value` follows the
   * same public rule as the top-level `value`.
   */
  perPlatform?: Array<ListProfileStatsItemPerPlatform> | null;
  compare?: ListProfileStatsItemCompare | null;
  verified: boolean;
  basis: ListProfileStatsItemBasisEnum;
  coverage: ListProfileStatsItemCoverage;
  /**
   * Snapshot computed_at, ISO.
   */
  asOf: string;
}

export enum ListProfileStatsItemKeyEnum {
  Orders = 'orders',
  NetProfit = 'net_profit',
  Rating = 'rating',
  Gmv = 'gmv',
  ItemsSold = 'items_sold',
  AvgSalePrice = 'avg_sale_price',
  BestSale = 'best_sale',
  BestMonth = 'best_month',
  SellThroughRate = 'sell_through_rate',
  MedianDaysToSale = 'median_days_to_sale',
  RepeatBuyers = 'repeat_buyers',
  RepeatBuyerRate = 'repeat_buyer_rate',
  FeedbackCount = 'feedback_count',
  TopCategories = 'top_categories',
  TopBrands = 'top_brands',
  PlatformSplit = 'platform_split',
  Marketplaces = 'marketplaces',
  SalesStreakCurrent = 'sales_streak_current',
  SalesStreakLongest = 'sales_streak_longest',
  ActiveListings = 'active_listings',
  VaultValue = 'vault_value',
  VaultItems = 'vault_items',
  GradedItems = 'graded_items',
  WholesaleGmv = 'wholesale_gmv',
  CountriesShipped = 'countries_shipped',
  Followers = 'followers',
  ResponseTime = 'response_time',
  MemberSince = 'member_since',
  YearsSelling = 'years_selling'
}/**
*/
export enum ListProfileStatsItemBasisEnum {
  All = 'all',
  Verified = 'verified'
}

export function ListProfileStatsItemFromJSON(json: any): ListProfileStatsItem {
  return ListProfileStatsItemFromJSONTyped(json, false);
}

export function ListProfileStatsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProfileStatsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'range': GetBookExpenseResponseDataRangeFromJSON(json['range']),
    'display': ListProfileStatsItemDisplayFromJSON(json['display']),
    'value': !exists(json, 'value') ? undefined : json['value'],
    'items': !exists(json, 'items') ? undefined : (json['items'] === null ? null : (json['items'] as Array<any>).map(ListProfileStatsItemItemsFromJSON)),
    'series': !exists(json, 'series') ? undefined : (json['series'] === null ? null : (json['series'] as Array<any>).map(ListProfileStatsItemSeriesFromJSON)),
    'detail': !exists(json, 'detail') ? undefined : ListProfileStatsItemDetailFromJSON(json['detail']),
    'perPlatform': !exists(json, 'perPlatform') ? undefined : (json['perPlatform'] === null ? null : (json['perPlatform'] as Array<any>).map(ListProfileStatsItemPerPlatformFromJSON)),
    'compare': !exists(json, 'compare') ? undefined : ListProfileStatsItemCompareFromJSON(json['compare']),
    'verified': json['verified'],
    'basis': json['basis'],
    'coverage': ListProfileStatsItemCoverageFromJSON(json['coverage']),
    'asOf': json['asOf'],
  };
}

export function ListProfileStatsItemToJSON(value?: ListProfileStatsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'range': GetBookExpenseResponseDataRangeToJSON(value.range),
    'display': ListProfileStatsItemDisplayToJSON(value.display),
    'value': value.value,
    'items': value.items === undefined ? undefined : (value.items === null ? null : (value.items as Array<any>).map(ListProfileStatsItemItemsToJSON)),
    'series': value.series === undefined ? undefined : (value.series === null ? null : (value.series as Array<any>).map(ListProfileStatsItemSeriesToJSON)),
    'detail': ListProfileStatsItemDetailToJSON(value.detail),
    'perPlatform': value.perPlatform === undefined ? undefined : (value.perPlatform === null ? null : (value.perPlatform as Array<any>).map(ListProfileStatsItemPerPlatformToJSON)),
    'compare': ListProfileStatsItemCompareToJSON(value.compare),
    'verified': value.verified,
    'basis': value.basis,
    'coverage': ListProfileStatsItemCoverageToJSON(value.coverage),
    'asOf': value.asOf,
  };
}

