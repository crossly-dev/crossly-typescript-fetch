import { GetWorldDiscoverRowResponseData, GetWorldDiscoverRowResponseDataFromJSON, GetWorldDiscoverRowResponseDataToJSON } from './GetWorldDiscoverRowResponseData.ts';
export interface GetWorldDiscoverRowResponse {
	data: GetWorldDiscoverRowResponseData;
}
export function GetWorldDiscoverRowResponseFromJSON(json: any): GetWorldDiscoverRowResponse {
	return GetWorldDiscoverRowResponseFromJSONTyped(json, false);
}
export function GetWorldDiscoverRowResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldDiscoverRowResponse {
	if (json == null) return json;
	return {
		'data': GetWorldDiscoverRowResponseDataFromJSON(json['data']),
	};
}
export function GetWorldDiscoverRowResponseToJSON(value?: GetWorldDiscoverRowResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldDiscoverRowResponseDataToJSON(value.data),
	};
}
