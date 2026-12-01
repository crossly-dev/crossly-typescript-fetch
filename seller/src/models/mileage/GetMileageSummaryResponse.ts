import { exists, mapValues } from '../../runtime.ts';
import {
  GetMileageSummaryResponseRates,
  GetMileageSummaryResponseRatesFromJSON,
  GetMileageSummaryResponseRatesFromJSONTyped,
  GetMileageSummaryResponseRatesToJSON,
} from './GetMileageSummaryResponseRates.ts';

export interface GetMileageSummaryResponse {
  year: number;
  ratePerMile: number;
  rates: Array<GetMileageSummaryResponseRates>;
  totalMiles: number;
  deduction: number;
  deductionCents: number;
  entryCount: number;
}

export function GetMileageSummaryResponseFromJSON(json: any): GetMileageSummaryResponse {
  return GetMileageSummaryResponseFromJSONTyped(json, false);
}

export function GetMileageSummaryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMileageSummaryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'year': json['year'],
    'ratePerMile': json['ratePerMile'],
    'rates': ((json['rates'] as Array<any>).map(GetMileageSummaryResponseRatesFromJSON)),
    'totalMiles': json['totalMiles'],
    'deduction': json['deduction'],
    'deductionCents': json['deductionCents'],
    'entryCount': json['entryCount'],
  };
}

export function GetMileageSummaryResponseToJSON(value?: GetMileageSummaryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'year': value.year,
    'ratePerMile': value.ratePerMile,
    'rates': ((value.rates as Array<any>).map(GetMileageSummaryResponseRatesToJSON)),
    'totalMiles': value.totalMiles,
    'deduction': value.deduction,
    'deductionCents': value.deductionCents,
    'entryCount': value.entryCount,
  };
}

