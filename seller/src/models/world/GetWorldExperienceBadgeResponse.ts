import { GetWorldExperienceBadgeResponseData, GetWorldExperienceBadgeResponseDataFromJSON, GetWorldExperienceBadgeResponseDataToJSON } from './GetWorldExperienceBadgeResponseData.ts';
export interface GetWorldExperienceBadgeResponse {
	data: GetWorldExperienceBadgeResponseData;
}
export function GetWorldExperienceBadgeResponseFromJSON(json: any): GetWorldExperienceBadgeResponse {
	return GetWorldExperienceBadgeResponseFromJSONTyped(json, false);
}
export function GetWorldExperienceBadgeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceBadgeResponse {
	if (json == null) return json;
	return {
		'data': GetWorldExperienceBadgeResponseDataFromJSON(json['data']),
	};
}
export function GetWorldExperienceBadgeResponseToJSON(value?: GetWorldExperienceBadgeResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldExperienceBadgeResponseDataToJSON(value.data),
	};
}
