import { exists, mapValues } from '../../runtime.ts';
/**
 * Headline keys per topic card, in order.
 */
export interface GetDetectedEventOverviewResponseDataHeadlines {
  sales: Array<string>;
  listings: Array<string>;
  orders: Array<string>;
  account: Array<string>;
  buyers: Array<string>;
}

export function GetDetectedEventOverviewResponseDataHeadlinesFromJSON(json: any): GetDetectedEventOverviewResponseDataHeadlines {
  return GetDetectedEventOverviewResponseDataHeadlinesFromJSONTyped(json, false);
}

export function GetDetectedEventOverviewResponseDataHeadlinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDetectedEventOverviewResponseDataHeadlines {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sales': json['sales'],
    'listings': json['listings'],
    'orders': json['orders'],
    'account': json['account'],
    'buyers': json['buyers'],
  };
}

export function GetDetectedEventOverviewResponseDataHeadlinesToJSON(value?: GetDetectedEventOverviewResponseDataHeadlines | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sales': value.sales,
    'listings': value.listings,
    'orders': value.orders,
    'account': value.account,
    'buyers': value.buyers,
  };
}

