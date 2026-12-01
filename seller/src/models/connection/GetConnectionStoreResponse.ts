import { GetConnectionStoreResponseData, GetConnectionStoreResponseDataFromJSON, GetConnectionStoreResponseDataToJSON } from './GetConnectionStoreResponseData.ts';
export interface GetConnectionStoreResponse {
	data: GetConnectionStoreResponseData;
}
export function GetConnectionStoreResponseFromJSON(json: any): GetConnectionStoreResponse {
	return GetConnectionStoreResponseFromJSONTyped(json, false);
}
export function GetConnectionStoreResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetConnectionStoreResponse {
	if (json == null) return json;
	return {
		'data': GetConnectionStoreResponseDataFromJSON(json['data']),
	};
}
export function GetConnectionStoreResponseToJSON(value?: GetConnectionStoreResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetConnectionStoreResponseDataToJSON(value.data),
	};
}
