import { GetWorldSpaceResponseData, GetWorldSpaceResponseDataFromJSON, GetWorldSpaceResponseDataToJSON } from './GetWorldSpaceResponseData.ts';
export interface GetWorldSpaceResponse {
	data: GetWorldSpaceResponseData;
}
export function GetWorldSpaceResponseFromJSON(json: any): GetWorldSpaceResponse {
	return GetWorldSpaceResponseFromJSONTyped(json, false);
}
export function GetWorldSpaceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldSpaceResponse {
	if (json == null) return json;
	return {
		'data': GetWorldSpaceResponseDataFromJSON(json['data']),
	};
}
export function GetWorldSpaceResponseToJSON(value?: GetWorldSpaceResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldSpaceResponseDataToJSON(value.data),
	};
}
