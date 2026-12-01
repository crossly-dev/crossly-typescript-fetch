import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerCreationResponseDataViewerReview,
  GetBuyerCreationResponseDataViewerReviewFromJSON,
  GetBuyerCreationResponseDataViewerReviewFromJSONTyped,
  GetBuyerCreationResponseDataViewerReviewToJSON,
} from './GetBuyerCreationResponseDataViewerReview.ts';

export interface GetBuyerCreationResponseDataViewer {
  signedIn: boolean;
  purchaseRef?: string | null;
  canReview: boolean;
  review?: GetBuyerCreationResponseDataViewerReview | null;
}

export function GetBuyerCreationResponseDataViewerFromJSON(json: any): GetBuyerCreationResponseDataViewer {
  return GetBuyerCreationResponseDataViewerFromJSONTyped(json, false);
}

export function GetBuyerCreationResponseDataViewerFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCreationResponseDataViewer {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'signedIn': json['signedIn'],
    'purchaseRef': !exists(json, 'purchaseRef') ? undefined : json['purchaseRef'],
    'canReview': json['canReview'],
    'review': !exists(json, 'review') ? undefined : GetBuyerCreationResponseDataViewerReviewFromJSON(json['review']),
  };
}

export function GetBuyerCreationResponseDataViewerToJSON(value?: GetBuyerCreationResponseDataViewer | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'signedIn': value.signedIn,
    'purchaseRef': value.purchaseRef,
    'canReview': value.canReview,
    'review': GetBuyerCreationResponseDataViewerReviewToJSON(value.review),
  };
}

