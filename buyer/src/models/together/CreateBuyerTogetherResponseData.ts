export interface CreateBuyerTogetherResponseData {
	code: string;
	id: string;
}
export function CreateBuyerTogetherResponseDataFromJSON(json: any): CreateBuyerTogetherResponseData {
	return CreateBuyerTogetherResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerTogetherResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerTogetherResponseData {
	if (json == null) return json;
	return {
		'code': json['code'],
		'id': json['id'],
	};
}
export function CreateBuyerTogetherResponseDataToJSON(value?: CreateBuyerTogetherResponseData | null): any {
	if (value == null) return value;
	return {
		'code': value.code,
		'id': value.id,
	};
}
