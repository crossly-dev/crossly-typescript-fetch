import { GetWorldExperienceShopResponseData, GetWorldExperienceShopResponseDataFromJSON, GetWorldExperienceShopResponseDataToJSON } from './GetWorldExperienceShopResponseData.ts';
export interface GetWorldExperienceShopResponse {
	data: GetWorldExperienceShopResponseData;
}
export function GetWorldExperienceShopResponseFromJSON(json: any): GetWorldExperienceShopResponse {
	return GetWorldExperienceShopResponseFromJSONTyped(json, false);
}
export function GetWorldExperienceShopResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceShopResponse {
	if (json == null) return json;
	return {
		'data': GetWorldExperienceShopResponseDataFromJSON(json['data']),
	};
}
export function GetWorldExperienceShopResponseToJSON(value?: GetWorldExperienceShopResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldExperienceShopResponseDataToJSON(value.data),
	};
}
