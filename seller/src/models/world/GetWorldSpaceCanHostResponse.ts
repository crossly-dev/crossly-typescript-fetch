import { GetWorldSpaceCanHostResponseData, GetWorldSpaceCanHostResponseDataFromJSON, GetWorldSpaceCanHostResponseDataToJSON } from './GetWorldSpaceCanHostResponseData.ts';
export interface GetWorldSpaceCanHostResponse {
	data: GetWorldSpaceCanHostResponseData;
}
export function GetWorldSpaceCanHostResponseFromJSON(json: any): GetWorldSpaceCanHostResponse {
	return GetWorldSpaceCanHostResponseFromJSONTyped(json, false);
}
export function GetWorldSpaceCanHostResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldSpaceCanHostResponse {
	if (json == null) return json;
	return {
		'data': GetWorldSpaceCanHostResponseDataFromJSON(json['data']),
	};
}
export function GetWorldSpaceCanHostResponseToJSON(value?: GetWorldSpaceCanHostResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldSpaceCanHostResponseDataToJSON(value.data),
	};
}
