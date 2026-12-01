import { exists, mapValues } from '../../runtime.ts';
export interface GetMileageSummaryResponseRates {
  /**
   * First day the rate applies, YYYY-MM-DD.
   */
  from: string;
  ratePerMile: number;
}

export function GetMileageSummaryResponseRatesFromJSON(json: any): GetMileageSummaryResponseRates {
  return GetMileageSummaryResponseRatesFromJSONTyped(json, false);
}

export function GetMileageSummaryResponseRatesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMileageSummaryResponseRates {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'from': json['from'],
    'ratePerMile': json['ratePerMile'],
  };
}

export function GetMileageSummaryResponseRatesToJSON(value?: GetMileageSummaryResponseRates | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'from': value.from,
    'ratePerMile': value.ratePerMile,
  };
}

