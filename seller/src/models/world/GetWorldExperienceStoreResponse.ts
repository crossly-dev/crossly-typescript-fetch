import { GetWorldExperienceStoreResponseData, GetWorldExperienceStoreResponseDataFromJSON, GetWorldExperienceStoreResponseDataToJSON } from './GetWorldExperienceStoreResponseData.ts';
export interface GetWorldExperienceStoreResponse {
	data: GetWorldExperienceStoreResponseData;
}
export function GetWorldExperienceStoreResponseFromJSON(json: any): GetWorldExperienceStoreResponse {
	return GetWorldExperienceStoreResponseFromJSONTyped(json, false);
}
export function GetWorldExperienceStoreResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceStoreResponse {
	if (json == null) return json;
	return {
		'data': GetWorldExperienceStoreResponseDataFromJSON(json['data']),
	};
}
export function GetWorldExperienceStoreResponseToJSON(value?: GetWorldExperienceStoreResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldExperienceStoreResponseDataToJSON(value.data),
	};
}
