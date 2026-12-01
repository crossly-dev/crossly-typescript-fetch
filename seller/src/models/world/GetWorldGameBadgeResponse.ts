import { GetWorldGameBadgeResponseData, GetWorldGameBadgeResponseDataFromJSON, GetWorldGameBadgeResponseDataToJSON } from './GetWorldGameBadgeResponseData.ts';
export interface GetWorldGameBadgeResponse {
	data: GetWorldGameBadgeResponseData;
}
export function GetWorldGameBadgeResponseFromJSON(json: any): GetWorldGameBadgeResponse {
	return GetWorldGameBadgeResponseFromJSONTyped(json, false);
}
export function GetWorldGameBadgeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameBadgeResponse {
	if (json == null) return json;
	return {
		'data': GetWorldGameBadgeResponseDataFromJSON(json['data']),
	};
}
export function GetWorldGameBadgeResponseToJSON(value?: GetWorldGameBadgeResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldGameBadgeResponseDataToJSON(value.data),
	};
}
