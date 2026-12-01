import { GetDaoSubjectParticipationResponseData, GetDaoSubjectParticipationResponseDataFromJSON, GetDaoSubjectParticipationResponseDataToJSON } from './GetDaoSubjectParticipationResponseData.ts';
export interface GetDaoSubjectParticipationResponse {
	data: GetDaoSubjectParticipationResponseData;
}
export function GetDaoSubjectParticipationResponseFromJSON(json: any): GetDaoSubjectParticipationResponse {
	return GetDaoSubjectParticipationResponseFromJSONTyped(json, false);
}
export function GetDaoSubjectParticipationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDaoSubjectParticipationResponse {
	if (json == null) return json;
	return {
		'data': GetDaoSubjectParticipationResponseDataFromJSON(json['data']),
	};
}
export function GetDaoSubjectParticipationResponseToJSON(value?: GetDaoSubjectParticipationResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetDaoSubjectParticipationResponseDataToJSON(value.data),
	};
}
