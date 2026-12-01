import { ListAppsItem, ListAppsItemFromJSON, ListAppsItemToJSON } from '../app/ListAppsItem.ts';
import { UpdateDeveloperAppListingResponseDataDecision, UpdateDeveloperAppListingResponseDataDecisionFromJSON, UpdateDeveloperAppListingResponseDataDecisionToJSON } from './UpdateDeveloperAppListingResponseDataDecision.ts';
export interface UpdateDeveloperAppListingResponseData {
	appId: string;
	listingStatus: string;
	/** Material fields that differ from what Crossly approved — re-listing them needs review. */
	pendingReviewChanges: Array<string>;
	audience: UpdateDeveloperAppListingResponseDataAudienceEnum;
	audienceOverride?: UpdateDeveloperAppListingResponseDataAudienceOverrideEnum;
	/** What the scopes alone imply (shown as "Automatic (…)"). */
	inferredAudience: UpdateDeveloperAppListingResponseDataInferredAudienceEnum;
	preview: ListAppsItem;
	decision: UpdateDeveloperAppListingResponseDataDecision;
}
export enum UpdateDeveloperAppListingResponseDataAudienceEnum {
	Seller = 'seller',
	Both = 'both',
	Buyer = 'buyer'
}/**
*/
export enum UpdateDeveloperAppListingResponseDataAudienceOverrideEnum {
	Seller = 'seller',
	Both = 'both',
	Buyer = 'buyer'
}/**
*/
export enum UpdateDeveloperAppListingResponseDataInferredAudienceEnum {
	Seller = 'seller',
	Both = 'both',
	Buyer = 'buyer'
}
export function UpdateDeveloperAppListingResponseDataFromJSON(json: any): UpdateDeveloperAppListingResponseData {
	return UpdateDeveloperAppListingResponseDataFromJSONTyped(json, false);
}
export function UpdateDeveloperAppListingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDeveloperAppListingResponseData {
	if (json == null) return json;
	return {
		'appId': json['appId'],
		'listingStatus': json['listingStatus'],
		'pendingReviewChanges': json['pendingReviewChanges'],
		'audience': json['audience'],
		'audienceOverride': json['audienceOverride'] ?? undefined,
		'inferredAudience': json['inferredAudience'],
		'preview': ListAppsItemFromJSON(json['preview']),
		'decision': UpdateDeveloperAppListingResponseDataDecisionFromJSON(json['decision']),
	};
}
export function UpdateDeveloperAppListingResponseDataToJSON(value?: UpdateDeveloperAppListingResponseData | null): any {
	if (value == null) return value;
	return {
		'appId': value.appId,
		'listingStatus': value.listingStatus,
		'pendingReviewChanges': value.pendingReviewChanges,
		'audience': value.audience,
		'audienceOverride': value.audienceOverride,
		'inferredAudience': value.inferredAudience,
		'preview': ListAppsItemToJSON(value.preview),
		'decision': UpdateDeveloperAppListingResponseDataDecisionToJSON(value.decision),
	};
}
