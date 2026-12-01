export interface CreateBuyerBoardItemRequest {
	slug: string;
}
export function CreateBuyerBoardItemRequestFromJSON(json: any): CreateBuyerBoardItemRequest {
	return CreateBuyerBoardItemRequestFromJSONTyped(json, false);
}
export function CreateBuyerBoardItemRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerBoardItemRequest {
	if (json == null) return json;
	return {
		'slug': json['slug'],
	};
}
export function CreateBuyerBoardItemRequestToJSON(value?: CreateBuyerBoardItemRequest | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
	};
}
