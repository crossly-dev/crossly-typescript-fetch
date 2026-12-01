import { GetWorldPlayerBadgeResponseData, GetWorldPlayerBadgeResponseDataFromJSON, GetWorldPlayerBadgeResponseDataToJSON } from './GetWorldPlayerBadgeResponseData.ts';
export interface GetWorldPlayerBadgeResponse {
	data: GetWorldPlayerBadgeResponseData;
}
export function GetWorldPlayerBadgeResponseFromJSON(json: any): GetWorldPlayerBadgeResponse {
	return GetWorldPlayerBadgeResponseFromJSONTyped(json, false);
}
export function GetWorldPlayerBadgeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlayerBadgeResponse {
	if (json == null) return json;
	return {
		'data': GetWorldPlayerBadgeResponseDataFromJSON(json['data']),
	};
}
export function GetWorldPlayerBadgeResponseToJSON(value?: GetWorldPlayerBadgeResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldPlayerBadgeResponseDataToJSON(value.data),
	};
}
