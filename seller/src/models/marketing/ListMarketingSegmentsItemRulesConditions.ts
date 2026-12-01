import { exists, mapValues } from '../../runtime.ts';
export interface ListMarketingSegmentsItemRulesConditions {
  field: ListMarketingSegmentsItemRulesConditionsFieldEnum;
  op: ListMarketingSegmentsItemRulesConditionsOpEnum;
}

export enum ListMarketingSegmentsItemRulesConditionsFieldEnum {
  LoyaltyTier = 'loyalty_tier',
  Subscribed = 'subscribed',
  OrdersCount = 'orders_count',
  TotalSpentCents = 'total_spent_cents',
  LastOrderDays = 'last_order_days',
  WatchedNotBought = 'watched_not_bought',
  BoughtCategory = 'bought_category',
  BoughtBrand = 'bought_brand',
  SubscriberSource = 'subscriber_source',
  SubscriberTag = 'subscriber_tag',
  StoreCreditCents = 'store_credit_cents',
  RentalCustomer = 'rental_customer',
  WholesaleBuyer = 'wholesale_buyer'
}/**
*/
export enum ListMarketingSegmentsItemRulesConditionsOpEnum {
  In = 'in',
  Eq = 'eq',
  Gte = 'gte',
  Lte = 'lte',
  NotIn = 'not_in',
  Is = 'is'
}

export function ListMarketingSegmentsItemRulesConditionsFromJSON(json: any): ListMarketingSegmentsItemRulesConditions {
  return ListMarketingSegmentsItemRulesConditionsFromJSONTyped(json, false);
}

export function ListMarketingSegmentsItemRulesConditionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketingSegmentsItemRulesConditions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'field': json['field'],
    'op': json['op'],
  };
}

export function ListMarketingSegmentsItemRulesConditionsToJSON(value?: ListMarketingSegmentsItemRulesConditions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'field': value.field,
    'op': value.op,
  };
}

