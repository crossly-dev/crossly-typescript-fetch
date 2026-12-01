export interface CreateCbxBoostResponseData {
	boostId: string;
	status: string;
}
export function CreateCbxBoostResponseDataFromJSON(json: any): CreateCbxBoostResponseData {
	return CreateCbxBoostResponseDataFromJSONTyped(json, false);
}
export function CreateCbxBoostResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxBoostResponseData {
	if (json == null) return json;
	return {
		'boostId': json['boostId'],
		'status': json['status'],
	};
}
export function CreateCbxBoostResponseDataToJSON(value?: CreateCbxBoostResponseData | null): any {
	if (value == null) return value;
	return {
		'boostId': value.boostId,
		'status': value.status,
	};
}
