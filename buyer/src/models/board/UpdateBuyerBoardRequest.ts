export interface UpdateBuyerBoardRequest {
	title?: string;
	description?: string;
	isPublic?: boolean;
}
export function UpdateBuyerBoardRequestFromJSON(json: any): UpdateBuyerBoardRequest {
	return UpdateBuyerBoardRequestFromJSONTyped(json, false);
}
export function UpdateBuyerBoardRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerBoardRequest {
	if (json == null) return json;
	return {
		'title': json['title'] ?? undefined,
		'description': json['description'] ?? undefined,
		'isPublic': json['isPublic'] ?? undefined,
	};
}
export function UpdateBuyerBoardRequestToJSON(value?: UpdateBuyerBoardRequest | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'description': value.description,
		'isPublic': value.isPublic,
	};
}
