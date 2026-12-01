import { exists, mapValues } from '../../runtime.ts';
export interface GetSellerShareTargetResponseDataStats {
  pageUrl: string;
  imageUrl: string;
  key: GetSellerShareTargetResponseDataStatsKeyEnum;
  /**
   * Public display text ("$100k+").
   */
  text: string;
  verified: boolean;
  label?: string | null;
}

export enum GetSellerShareTargetResponseDataStatsKeyEnum {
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
}

export function GetSellerShareTargetResponseDataStatsFromJSON(json: any): GetSellerShareTargetResponseDataStats {
  return GetSellerShareTargetResponseDataStatsFromJSONTyped(json, false);
}

export function GetSellerShareTargetResponseDataStatsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSellerShareTargetResponseDataStats {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pageUrl': json['pageUrl'],
    'imageUrl': json['imageUrl'],
    'key': json['key'],
    'text': json['text'],
    'verified': json['verified'],
    'label': !exists(json, 'label') ? undefined : json['label'],
  };
}

export function GetSellerShareTargetResponseDataStatsToJSON(value?: GetSellerShareTargetResponseDataStats | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'pageUrl': value.pageUrl,
    'imageUrl': value.imageUrl,
    'key': value.key,
    'text': value.text,
    'verified': value.verified,
    'label': value.label,
  };
}

