import { GetCreatorOverviewResponseChecklist, GetCreatorOverviewResponseChecklistFromJSON, GetCreatorOverviewResponseChecklistToJSON } from './GetCreatorOverviewResponseChecklist.ts';
import { GetCreatorOverviewResponseEarnings, GetCreatorOverviewResponseEarningsFromJSON, GetCreatorOverviewResponseEarningsToJSON } from './GetCreatorOverviewResponseEarnings.ts';
import { GetCreatorOverviewResponseItems, GetCreatorOverviewResponseItemsFromJSON, GetCreatorOverviewResponseItemsToJSON } from './GetCreatorOverviewResponseItems.ts';
import { GetCreatorOverviewResponseLive, GetCreatorOverviewResponseLiveFromJSON, GetCreatorOverviewResponseLiveToJSON } from './GetCreatorOverviewResponseLive.ts';
import { GetCreatorOverviewResponseLock, GetCreatorOverviewResponseLockFromJSON, GetCreatorOverviewResponseLockToJSON } from './GetCreatorOverviewResponseLock.ts';
import { GetCreatorOverviewResponseReviews, GetCreatorOverviewResponseReviewsFromJSON, GetCreatorOverviewResponseReviewsToJSON } from './GetCreatorOverviewResponseReviews.ts';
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
	if (json == null) return json;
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
	if (value == null) return value;
	return {
		'earnings': GetCreatorOverviewResponseEarningsToJSON(value.earnings),
		'live': GetCreatorOverviewResponseLiveToJSON(value.live),
		'items': GetCreatorOverviewResponseItemsToJSON(value.items),
		'reviews': GetCreatorOverviewResponseReviewsToJSON(value.reviews),
		'lock': GetCreatorOverviewResponseLockToJSON(value.lock),
		'checklist': ((value.checklist as Array<any>).map(GetCreatorOverviewResponseChecklistToJSON)),
	};
}
