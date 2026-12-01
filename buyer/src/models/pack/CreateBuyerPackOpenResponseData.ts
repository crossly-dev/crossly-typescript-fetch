export interface CreateBuyerPackOpenResponseData {
	openingId: string;
	status: string;
}
export function CreateBuyerPackOpenResponseDataFromJSON(json: any): CreateBuyerPackOpenResponseData {
	return CreateBuyerPackOpenResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerPackOpenResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerPackOpenResponseData {
	if (json == null) return json;
	return {
		'openingId': json['openingId'],
		'status': json['status'],
	};
}
export function CreateBuyerPackOpenResponseDataToJSON(value?: CreateBuyerPackOpenResponseData | null): any {
	if (value == null) return value;
	return {
		'openingId': value.openingId,
		'status': value.status,
	};
}
