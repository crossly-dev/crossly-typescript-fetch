import { ListStorefrontReviewsItem, ListStorefrontReviewsItemFromJSON, ListStorefrontReviewsItemToJSON } from './ListStorefrontReviewsItem.ts';
export interface UpdateStorefrontReviewResponse {
	data: ListStorefrontReviewsItem;
}
export function UpdateStorefrontReviewResponseFromJSON(json: any): UpdateStorefrontReviewResponse {
	return UpdateStorefrontReviewResponseFromJSONTyped(json, false);
}
export function UpdateStorefrontReviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontReviewResponse {
	if (json == null) return json;
	return {
		'data': ListStorefrontReviewsItemFromJSON(json['data']),
	};
}
export function UpdateStorefrontReviewResponseToJSON(value?: UpdateStorefrontReviewResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListStorefrontReviewsItemToJSON(value.data),
	};
}
