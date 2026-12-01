import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesInflation,
  GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesInflationFromJSON,
  GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesInflationFromJSONTyped,
  GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesInflationToJSON,
} from './GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesInflation.ts';
import {
  GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesTotals,
  GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesTotalsFromJSON,
  GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesTotalsFromJSONTyped,
  GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesTotalsToJSON,
} from './GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesTotals.ts';

export interface GetWorldExperienceAnalyticResponseDataOneOf5Currencies {
  currency: string;
  series: Array<{ [key: string]: any; }>;
  totals: GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesTotals;
  topSources: Array<{ [key: string]: any; }>;
  topSinks: Array<{ [key: string]: any; }>;
  inflation?: GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesInflation | null;
}

export function GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOf5Currencies {
  return GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesFromJSONTyped(json, false);
}

export function GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOf5Currencies {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'currency': json['currency'],
    'series': json['series'],
    'totals': GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesTotalsFromJSON(json['totals']),
    'topSources': json['topSources'],
    'topSinks': json['topSinks'],
    'inflation': !exists(json, 'inflation') ? undefined : GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesInflationFromJSON(json['inflation']),
  };
}

export function GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOf5Currencies | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'currency': value.currency,
    'series': value.series,
    'totals': GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesTotalsToJSON(value.totals),
    'topSources': value.topSources,
    'topSinks': value.topSinks,
    'inflation': GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesInflationToJSON(value.inflation),
  };
}

