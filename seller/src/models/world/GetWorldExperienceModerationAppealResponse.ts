import { GetWorldExperienceModerationAppealResponseData, GetWorldExperienceModerationAppealResponseDataFromJSON, GetWorldExperienceModerationAppealResponseDataToJSON } from './GetWorldExperienceModerationAppealResponseData.ts';
export interface GetWorldExperienceModerationAppealResponse {
	data: GetWorldExperienceModerationAppealResponseData;
}
export function GetWorldExperienceModerationAppealResponseFromJSON(json: any): GetWorldExperienceModerationAppealResponse {
	return GetWorldExperienceModerationAppealResponseFromJSONTyped(json, false);
}
export function GetWorldExperienceModerationAppealResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceModerationAppealResponse {
	if (json == null) return json;
	return {
		'data': GetWorldExperienceModerationAppealResponseDataFromJSON(json['data']),
	};
}
export function GetWorldExperienceModerationAppealResponseToJSON(value?: GetWorldExperienceModerationAppealResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldExperienceModerationAppealResponseDataToJSON(value.data),
	};
}
