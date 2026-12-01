import { exists, mapValues } from '../../runtime.ts';
import {
  GetStorefrontReviewSummaryResponseData,
  GetStorefrontReviewSummaryResponseDataFromJSON,
  GetStorefrontReviewSummaryResponseDataFromJSONTyped,
  GetStorefrontReviewSummaryResponseDataToJSON,
} from './GetStorefrontReviewSummaryResponseData.ts';

export interface GetStorefrontReviewSummaryResponse {
  data: GetStorefrontReviewSummaryResponseData;
}

export function GetStorefrontReviewSummaryResponseFromJSON(json: any): GetStorefrontReviewSummaryResponse {
  return GetStorefrontReviewSummaryResponseFromJSONTyped(json, false);
}

export function GetStorefrontReviewSummaryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontReviewSummaryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetStorefrontReviewSummaryResponseDataFromJSON(json['data']),
  };
}

export function GetStorefrontReviewSummaryResponseToJSON(value?: GetStorefrontReviewSummaryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetStorefrontReviewSummaryResponseDataToJSON(value.data),
  };
}

