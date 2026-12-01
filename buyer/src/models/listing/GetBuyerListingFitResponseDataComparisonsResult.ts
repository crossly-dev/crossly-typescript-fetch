import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerListingFitResponseDataComparisonsResult {
  verdict: string;
  summary: string;
}

export function GetBuyerListingFitResponseDataComparisonsResultFromJSON(json: any): GetBuyerListingFitResponseDataComparisonsResult {
  return GetBuyerListingFitResponseDataComparisonsResultFromJSONTyped(json, false);
}

export function GetBuyerListingFitResponseDataComparisonsResultFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingFitResponseDataComparisonsResult {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'verdict': json['verdict'],
    'summary': json['summary'],
  };
}

export function GetBuyerListingFitResponseDataComparisonsResultToJSON(value?: GetBuyerListingFitResponseDataComparisonsResult | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'verdict': value.verdict,
    'summary': value.summary,
  };
}

