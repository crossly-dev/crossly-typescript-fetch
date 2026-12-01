import { exists, mapValues } from '../../runtime.ts';
import {
  GetStorefrontReviewSummaryResponseDataSources,
  GetStorefrontReviewSummaryResponseDataSourcesFromJSON,
  GetStorefrontReviewSummaryResponseDataSourcesFromJSONTyped,
  GetStorefrontReviewSummaryResponseDataSourcesToJSON,
} from './GetStorefrontReviewSummaryResponseDataSources.ts';
import {
  GetStorefrontReviewSummaryResponseDataSummary,
  GetStorefrontReviewSummaryResponseDataSummaryFromJSON,
  GetStorefrontReviewSummaryResponseDataSummaryFromJSONTyped,
  GetStorefrontReviewSummaryResponseDataSummaryToJSON,
} from './GetStorefrontReviewSummaryResponseDataSummary.ts';

export interface GetStorefrontReviewSummaryResponseData {
  summary: GetStorefrontReviewSummaryResponseDataSummary;
  sources: Array<GetStorefrontReviewSummaryResponseDataSources>;
}

export function GetStorefrontReviewSummaryResponseDataFromJSON(json: any): GetStorefrontReviewSummaryResponseData {
  return GetStorefrontReviewSummaryResponseDataFromJSONTyped(json, false);
}

export function GetStorefrontReviewSummaryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontReviewSummaryResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'summary': GetStorefrontReviewSummaryResponseDataSummaryFromJSON(json['summary']),
    'sources': ((json['sources'] as Array<any>).map(GetStorefrontReviewSummaryResponseDataSourcesFromJSON)),
  };
}

export function GetStorefrontReviewSummaryResponseDataToJSON(value?: GetStorefrontReviewSummaryResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'summary': GetStorefrontReviewSummaryResponseDataSummaryToJSON(value.summary),
    'sources': ((value.sources as Array<any>).map(GetStorefrontReviewSummaryResponseDataSourcesToJSON)),
  };
}

