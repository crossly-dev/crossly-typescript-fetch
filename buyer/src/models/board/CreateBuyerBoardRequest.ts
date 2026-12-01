export interface CreateBuyerBoardRequest {
	title: string;
	description?: string;
	isPublic?: boolean;
}
export function CreateBuyerBoardRequestFromJSON(json: any): CreateBuyerBoardRequest {
	return CreateBuyerBoardRequestFromJSONTyped(json, false);
}
export function CreateBuyerBoardRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerBoardRequest {
	if (json == null) return json;
	return {
		'title': json['title'],
		'description': json['description'] ?? undefined,
		'isPublic': json['isPublic'] ?? undefined,
	};
}
export function CreateBuyerBoardRequestToJSON(value?: CreateBuyerBoardRequest | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'description': value.description,
		'isPublic': value.isPublic,
	};
}
