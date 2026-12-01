export interface CreateBuyerBoardResponseData {
	id: string;
	shareToken: string;
}
export function CreateBuyerBoardResponseDataFromJSON(json: any): CreateBuyerBoardResponseData {
	return CreateBuyerBoardResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerBoardResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerBoardResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'shareToken': json['shareToken'],
	};
}
export function CreateBuyerBoardResponseDataToJSON(value?: CreateBuyerBoardResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'shareToken': value.shareToken,
	};
}
