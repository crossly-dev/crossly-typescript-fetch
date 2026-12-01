import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceAnalyticResponseDataOneOf3Ledger,
  GetWorldExperienceAnalyticResponseDataOneOf3LedgerFromJSON,
  GetWorldExperienceAnalyticResponseDataOneOf3LedgerFromJSONTyped,
  GetWorldExperienceAnalyticResponseDataOneOf3LedgerToJSON,
} from './GetWorldExperienceAnalyticResponseDataOneOf3Ledger.ts';
import {
  GetWorldExperienceAnalyticResponseDataOneOf3Lifetime,
  GetWorldExperienceAnalyticResponseDataOneOf3LifetimeFromJSON,
  GetWorldExperienceAnalyticResponseDataOneOf3LifetimeFromJSONTyped,
  GetWorldExperienceAnalyticResponseDataOneOf3LifetimeToJSON,
} from './GetWorldExperienceAnalyticResponseDataOneOf3Lifetime.ts';
import {
  GetWorldExperienceAnalyticResponseDataOneOf3Products,
  GetWorldExperienceAnalyticResponseDataOneOf3ProductsFromJSON,
  GetWorldExperienceAnalyticResponseDataOneOf3ProductsFromJSONTyped,
  GetWorldExperienceAnalyticResponseDataOneOf3ProductsToJSON,
} from './GetWorldExperienceAnalyticResponseDataOneOf3Products.ts';

export interface GetWorldExperienceRevenueResponseData {
  currency: string;
  totals: GetWorldExperienceAnalyticResponseDataOneOf3Lifetime;
  products: Array<GetWorldExperienceAnalyticResponseDataOneOf3Products>;
  ledger: GetWorldExperienceAnalyticResponseDataOneOf3Ledger;
}

export function GetWorldExperienceRevenueResponseDataFromJSON(json: any): GetWorldExperienceRevenueResponseData {
  return GetWorldExperienceRevenueResponseDataFromJSONTyped(json, false);
}

export function GetWorldExperienceRevenueResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceRevenueResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'currency': json['currency'],
    'totals': GetWorldExperienceAnalyticResponseDataOneOf3LifetimeFromJSON(json['totals']),
    'products': ((json['products'] as Array<any>).map(GetWorldExperienceAnalyticResponseDataOneOf3ProductsFromJSON)),
    'ledger': GetWorldExperienceAnalyticResponseDataOneOf3LedgerFromJSON(json['ledger']),
  };
}

export function GetWorldExperienceRevenueResponseDataToJSON(value?: GetWorldExperienceRevenueResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'currency': value.currency,
    'totals': GetWorldExperienceAnalyticResponseDataOneOf3LifetimeToJSON(value.totals),
    'products': ((value.products as Array<any>).map(GetWorldExperienceAnalyticResponseDataOneOf3ProductsToJSON)),
    'ledger': GetWorldExperienceAnalyticResponseDataOneOf3LedgerToJSON(value.ledger),
  };
}

