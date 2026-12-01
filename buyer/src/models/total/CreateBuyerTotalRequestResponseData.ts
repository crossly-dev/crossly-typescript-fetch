export interface CreateBuyerTotalRequestResponseData {
	ok: boolean;
	id: string;
}
export function CreateBuyerTotalRequestResponseDataFromJSON(json: any): CreateBuyerTotalRequestResponseData {
	return CreateBuyerTotalRequestResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerTotalRequestResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerTotalRequestResponseData {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'id': json['id'],
	};
}
export function CreateBuyerTotalRequestResponseDataToJSON(value?: CreateBuyerTotalRequestResponseData | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'id': value.id,
	};
}
