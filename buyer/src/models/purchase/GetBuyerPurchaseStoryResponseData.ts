export interface GetBuyerPurchaseStoryResponseData {
	id: string;
	story?: string | null;
}
export function GetBuyerPurchaseStoryResponseDataFromJSON(json: any): GetBuyerPurchaseStoryResponseData {
	return GetBuyerPurchaseStoryResponseDataFromJSONTyped(json, false);
}
export function GetBuyerPurchaseStoryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPurchaseStoryResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'story': json['story'] ?? undefined,
	};
}
export function GetBuyerPurchaseStoryResponseDataToJSON(value?: GetBuyerPurchaseStoryResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'story': value.story,
	};
}
