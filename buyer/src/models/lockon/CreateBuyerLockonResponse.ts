export interface CreateBuyerLockonResponse {
	id: string;
	status: string;
}
export function CreateBuyerLockonResponseFromJSON(json: any): CreateBuyerLockonResponse {
	return CreateBuyerLockonResponseFromJSONTyped(json, false);
}
export function CreateBuyerLockonResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerLockonResponse {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
	};
}
export function CreateBuyerLockonResponseToJSON(value?: CreateBuyerLockonResponse | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
	};
}
