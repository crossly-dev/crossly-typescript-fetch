import { GetWorldExperienceSplitResponseData, GetWorldExperienceSplitResponseDataFromJSON, GetWorldExperienceSplitResponseDataToJSON } from './GetWorldExperienceSplitResponseData.ts';
export interface GetWorldExperienceSplitResponse {
	data: GetWorldExperienceSplitResponseData;
}
export function GetWorldExperienceSplitResponseFromJSON(json: any): GetWorldExperienceSplitResponse {
	return GetWorldExperienceSplitResponseFromJSONTyped(json, false);
}
export function GetWorldExperienceSplitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceSplitResponse {
	if (json == null) return json;
	return {
		'data': GetWorldExperienceSplitResponseDataFromJSON(json['data']),
	};
}
export function GetWorldExperienceSplitResponseToJSON(value?: GetWorldExperienceSplitResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldExperienceSplitResponseDataToJSON(value.data),
	};
}
