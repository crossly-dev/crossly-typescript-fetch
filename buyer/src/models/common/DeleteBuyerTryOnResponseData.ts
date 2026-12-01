export interface DeleteBuyerTryOnResponseData {
	deleted: number;
}
export function DeleteBuyerTryOnResponseDataFromJSON(json: any): DeleteBuyerTryOnResponseData {
	return DeleteBuyerTryOnResponseDataFromJSONTyped(json, false);
}
export function DeleteBuyerTryOnResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteBuyerTryOnResponseData {
	if (json == null) return json;
	return {
		'deleted': json['deleted'],
	};
}
export function DeleteBuyerTryOnResponseDataToJSON(value?: DeleteBuyerTryOnResponseData | null): any {
	if (value == null) return value;
	return {
		'deleted': value.deleted,
	};
}
