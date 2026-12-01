import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerListingFitResponseDataChart,
  GetBuyerListingFitResponseDataChartFromJSON,
  GetBuyerListingFitResponseDataChartFromJSONTyped,
  GetBuyerListingFitResponseDataChartToJSON,
} from './GetBuyerListingFitResponseDataChart.ts';
import {
  GetBuyerListingFitResponseDataComparisons,
  GetBuyerListingFitResponseDataComparisonsFromJSON,
  GetBuyerListingFitResponseDataComparisonsFromJSONTyped,
  GetBuyerListingFitResponseDataComparisonsToJSON,
} from './GetBuyerListingFitResponseDataComparisons.ts';

export interface GetBuyerListingFitResponseData {
  chart?: GetBuyerListingFitResponseDataChart | null;
  comparisons: Array<GetBuyerListingFitResponseDataComparisons>;
}

export function GetBuyerListingFitResponseDataFromJSON(json: any): GetBuyerListingFitResponseData {
  return GetBuyerListingFitResponseDataFromJSONTyped(json, false);
}

export function GetBuyerListingFitResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingFitResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chart': !exists(json, 'chart') ? undefined : GetBuyerListingFitResponseDataChartFromJSON(json['chart']),
    'comparisons': ((json['comparisons'] as Array<any>).map(GetBuyerListingFitResponseDataComparisonsFromJSON)),
  };
}

export function GetBuyerListingFitResponseDataToJSON(value?: GetBuyerListingFitResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'chart': GetBuyerListingFitResponseDataChartToJSON(value.chart),
    'comparisons': ((value.comparisons as Array<any>).map(GetBuyerListingFitResponseDataComparisonsToJSON)),
  };
}

