import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerCreationResponseDataReviews,
  GetBuyerCreationResponseDataReviewsFromJSON,
  GetBuyerCreationResponseDataReviewsFromJSONTyped,
  GetBuyerCreationResponseDataReviewsToJSON,
} from './GetBuyerCreationResponseDataReviews.ts';
import {
  GetBuyerCreationResponseDataSummary,
  GetBuyerCreationResponseDataSummaryFromJSON,
  GetBuyerCreationResponseDataSummaryFromJSONTyped,
  GetBuyerCreationResponseDataSummaryToJSON,
} from './GetBuyerCreationResponseDataSummary.ts';
import {
  GetBuyerCreationResponseDataViewer,
  GetBuyerCreationResponseDataViewerFromJSON,
  GetBuyerCreationResponseDataViewerFromJSONTyped,
  GetBuyerCreationResponseDataViewerToJSON,
} from './GetBuyerCreationResponseDataViewer.ts';

export interface GetBuyerCreationResponseData {
  ref: string;
  format: string;
  id: string;
  name: string;
  previewImageUrl?: string | null;
  creatorName?: string | null;
  buyHref: string;
  summary: GetBuyerCreationResponseDataSummary;
  reviews: Array<GetBuyerCreationResponseDataReviews>;
  viewer: GetBuyerCreationResponseDataViewer;
}

export function GetBuyerCreationResponseDataFromJSON(json: any): GetBuyerCreationResponseData {
  return GetBuyerCreationResponseDataFromJSONTyped(json, false);
}

export function GetBuyerCreationResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCreationResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ref': json['ref'],
    'format': json['format'],
    'id': json['id'],
    'name': json['name'],
    'previewImageUrl': !exists(json, 'previewImageUrl') ? undefined : json['previewImageUrl'],
    'creatorName': !exists(json, 'creatorName') ? undefined : json['creatorName'],
    'buyHref': json['buyHref'],
    'summary': GetBuyerCreationResponseDataSummaryFromJSON(json['summary']),
    'reviews': ((json['reviews'] as Array<any>).map(GetBuyerCreationResponseDataReviewsFromJSON)),
    'viewer': GetBuyerCreationResponseDataViewerFromJSON(json['viewer']),
  };
}

export function GetBuyerCreationResponseDataToJSON(value?: GetBuyerCreationResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ref': value.ref,
    'format': value.format,
    'id': value.id,
    'name': value.name,
    'previewImageUrl': value.previewImageUrl,
    'creatorName': value.creatorName,
    'buyHref': value.buyHref,
    'summary': GetBuyerCreationResponseDataSummaryToJSON(value.summary),
    'reviews': ((value.reviews as Array<any>).map(GetBuyerCreationResponseDataReviewsToJSON)),
    'viewer': GetBuyerCreationResponseDataViewerToJSON(value.viewer),
  };
}

