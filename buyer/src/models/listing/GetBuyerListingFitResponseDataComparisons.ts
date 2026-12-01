import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerListingFitResponseDataComparisonsResult,
  GetBuyerListingFitResponseDataComparisonsResultFromJSON,
  GetBuyerListingFitResponseDataComparisonsResultFromJSONTyped,
  GetBuyerListingFitResponseDataComparisonsResultToJSON,
} from './GetBuyerListingFitResponseDataComparisonsResult.ts';

export interface GetBuyerListingFitResponseDataComparisons {
  refId: string;
  label: string;
  result: GetBuyerListingFitResponseDataComparisonsResult;
}

export function GetBuyerListingFitResponseDataComparisonsFromJSON(json: any): GetBuyerListingFitResponseDataComparisons {
  return GetBuyerListingFitResponseDataComparisonsFromJSONTyped(json, false);
}

export function GetBuyerListingFitResponseDataComparisonsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingFitResponseDataComparisons {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'refId': json['refId'],
    'label': json['label'],
    'result': GetBuyerListingFitResponseDataComparisonsResultFromJSON(json['result']),
  };
}

export function GetBuyerListingFitResponseDataComparisonsToJSON(value?: GetBuyerListingFitResponseDataComparisons | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'refId': value.refId,
    'label': value.label,
    'result': GetBuyerListingFitResponseDataComparisonsResultToJSON(value.result),
  };
}

