import { GetCosmHandleResponseData, GetCosmHandleResponseDataFromJSON, GetCosmHandleResponseDataToJSON } from './GetCosmHandleResponseData.ts';
export interface GetCosmHandleResponse {
	data: GetCosmHandleResponseData;
}
export function GetCosmHandleResponseFromJSON(json: any): GetCosmHandleResponse {
	return GetCosmHandleResponseFromJSONTyped(json, false);
}
export function GetCosmHandleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmHandleResponse {
	if (json == null) return json;
	return {
		'data': GetCosmHandleResponseDataFromJSON(json['data']),
	};
}
export function GetCosmHandleResponseToJSON(value?: GetCosmHandleResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetCosmHandleResponseDataToJSON(value.data),
	};
}
