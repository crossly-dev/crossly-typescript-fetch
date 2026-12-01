import { exists, mapValues } from '../../runtime.ts';
import {
  GetCreatorOverviewResponseChecklist,
  GetCreatorOverviewResponseChecklistFromJSON,
  GetCreatorOverviewResponseChecklistFromJSONTyped,
  GetCreatorOverviewResponseChecklistToJSON,
} from './GetCreatorOverviewResponseChecklist.ts';
import {
  GetCreatorOverviewResponseEarnings,
  GetCreatorOverviewResponseEarningsFromJSON,
  GetCreatorOverviewResponseEarningsFromJSONTyped,
  GetCreatorOverviewResponseEarningsToJSON,
} from './GetCreatorOverviewResponseEarnings.ts';
import {
  GetCreatorOverviewResponseItems,
  GetCreatorOverviewResponseItemsFromJSON,
  GetCreatorOverviewResponseItemsFromJSONTyped,
  GetCreatorOverviewResponseItemsToJSON,
} from './GetCreatorOverviewResponseItems.ts';
import {
  GetCreatorOverviewResponseLive,
  GetCreatorOverviewResponseLiveFromJSON,
  GetCreatorOverviewResponseLiveFromJSONTyped,
  GetCreatorOverviewResponseLiveToJSON,
} from './GetCreatorOverviewResponseLive.ts';
import {
  GetCreatorOverviewResponseLock,
  GetCreatorOverviewResponseLockFromJSON,
  GetCreatorOverviewResponseLockFromJSONTyped,
  GetCreatorOverviewResponseLockToJSON,
} from './GetCreatorOverviewResponseLock.ts';
import {
  GetCreatorOverviewResponseReviews,
  GetCreatorOverviewResponseReviewsFromJSON,
  GetCreatorOverviewResponseReviewsFromJSONTyped,
  GetCreatorOverviewResponseReviewsToJSON,
} from './GetCreatorOverviewResponseReviews.ts';

export interface GetCreatorOverviewResponse {
  earnings: GetCreatorOverviewResponseEarnings;
  live: GetCreatorOverviewResponseLive;
  items: GetCreatorOverviewResponseItems;
  reviews: GetCreatorOverviewResponseReviews;
  lock: GetCreatorOverviewResponseLock;
  checklist: Array<GetCreatorOverviewResponseChecklist>;
}

export function GetCreatorOverviewResponseFromJSON(json: any): GetCreatorOverviewResponse {
  return GetCreatorOverviewResponseFromJSONTyped(json, false);
}

export function GetCreatorOverviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorOverviewResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'earnings': GetCreatorOverviewResponseEarningsFromJSON(json['earnings']),
    'live': GetCreatorOverviewResponseLiveFromJSON(json['live']),
    'items': GetCreatorOverviewResponseItemsFromJSON(json['items']),
    'reviews': GetCreatorOverviewResponseReviewsFromJSON(json['reviews']),
    'lock': GetCreatorOverviewResponseLockFromJSON(json['lock']),
    'checklist': ((json['checklist'] as Array<any>).map(GetCreatorOverviewResponseChecklistFromJSON)),
  };
}

export function GetCreatorOverviewResponseToJSON(value?: GetCreatorOverviewResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'earnings': GetCreatorOverviewResponseEarningsToJSON(value.earnings),
    'live': GetCreatorOverviewResponseLiveToJSON(value.live),
    'items': GetCreatorOverviewResponseItemsToJSON(value.items),
    'reviews': GetCreatorOverviewResponseReviewsToJSON(value.reviews),
    'lock': GetCreatorOverviewResponseLockToJSON(value.lock),
    'checklist': ((value.checklist as Array<any>).map(GetCreatorOverviewResponseChecklistToJSON)),
  };
}

