import { exists, mapValues } from '../../runtime.ts';
import {
  GetCreatorCreationResponseDataReviewsSummary,
  GetCreatorCreationResponseDataReviewsSummaryFromJSON,
  GetCreatorCreationResponseDataReviewsSummaryFromJSONTyped,
  GetCreatorCreationResponseDataReviewsSummaryToJSON,
} from './GetCreatorCreationResponseDataReviewsSummary.ts';
import {
  ListCreatorCreationReviewsItem,
  ListCreatorCreationReviewsItemFromJSON,
  ListCreatorCreationReviewsItemFromJSONTyped,
  ListCreatorCreationReviewsItemToJSON,
} from './ListCreatorCreationReviewsItem.ts';

export interface GetCreatorCreationResponseDataReviews {
  summary: GetCreatorCreationResponseDataReviewsSummary;
  recent: Array<ListCreatorCreationReviewsItem>;
}

export function GetCreatorCreationResponseDataReviewsFromJSON(json: any): GetCreatorCreationResponseDataReviews {
  return GetCreatorCreationResponseDataReviewsFromJSONTyped(json, false);
}

export function GetCreatorCreationResponseDataReviewsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCreationResponseDataReviews {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'summary': GetCreatorCreationResponseDataReviewsSummaryFromJSON(json['summary']),
    'recent': ((json['recent'] as Array<any>).map(ListCreatorCreationReviewsItemFromJSON)),
  };
}

export function GetCreatorCreationResponseDataReviewsToJSON(value?: GetCreatorCreationResponseDataReviews | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'summary': GetCreatorCreationResponseDataReviewsSummaryToJSON(value.summary),
    'recent': ((value.recent as Array<any>).map(ListCreatorCreationReviewsItemToJSON)),
  };
}

