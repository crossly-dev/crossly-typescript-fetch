import { UpdateDeveloperAppResponseDataReReviewItem, UpdateDeveloperAppResponseDataReReviewItemFromJSON, UpdateDeveloperAppResponseDataReReviewItemToJSON } from './UpdateDeveloperAppResponseDataReReviewItem.ts';
export interface UpdateDeveloperAppResponseData {
	ok: boolean;
	listingStatus: string;
	reReview: Array<UpdateDeveloperAppResponseDataReReviewItem>;
}
export function UpdateDeveloperAppResponseDataFromJSON(json: any): UpdateDeveloperAppResponseData {
	return UpdateDeveloperAppResponseDataFromJSONTyped(json, false);
}
export function UpdateDeveloperAppResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDeveloperAppResponseData {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'listingStatus': json['listingStatus'],
		'reReview': ((json['reReview'] as Array<any>).map(UpdateDeveloperAppResponseDataReReviewItemFromJSON)),
	};
}
export function UpdateDeveloperAppResponseDataToJSON(value?: UpdateDeveloperAppResponseData | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'listingStatus': value.listingStatus,
		'reReview': ((value.reReview as Array<any>).map(UpdateDeveloperAppResponseDataReReviewItemToJSON)),
	};
}
