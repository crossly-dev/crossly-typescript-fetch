export interface CreateBuyerPackOpeningSellBackResponseData {
	creditCents: number;
}
export function CreateBuyerPackOpeningSellBackResponseDataFromJSON(json: any): CreateBuyerPackOpeningSellBackResponseData {
	return CreateBuyerPackOpeningSellBackResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerPackOpeningSellBackResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerPackOpeningSellBackResponseData {
	if (json == null) return json;
	return {
		'creditCents': json['creditCents'],
	};
}
export function CreateBuyerPackOpeningSellBackResponseDataToJSON(value?: CreateBuyerPackOpeningSellBackResponseData | null): any {
	if (value == null) return value;
	return {
		'creditCents': value.creditCents,
	};
}
