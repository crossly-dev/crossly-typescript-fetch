import { GetLiveDestinationResponseData, GetLiveDestinationResponseDataFromJSON, GetLiveDestinationResponseDataToJSON } from './GetLiveDestinationResponseData.ts';
export interface GetLiveDestinationResponse {
	data: GetLiveDestinationResponseData;
}
export function GetLiveDestinationResponseFromJSON(json: any): GetLiveDestinationResponse {
	return GetLiveDestinationResponseFromJSONTyped(json, false);
}
export function GetLiveDestinationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveDestinationResponse {
	if (json == null) return json;
	return {
		'data': GetLiveDestinationResponseDataFromJSON(json['data']),
	};
}
export function GetLiveDestinationResponseToJSON(value?: GetLiveDestinationResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetLiveDestinationResponseDataToJSON(value.data),
	};
}
