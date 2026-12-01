import { GetDaoSubjectParticipationResponseDataPower, GetDaoSubjectParticipationResponseDataPowerFromJSON, GetDaoSubjectParticipationResponseDataPowerToJSON } from './GetDaoSubjectParticipationResponseDataPower.ts';
import { GetDaoSubjectParticipationResponseDataSummary, GetDaoSubjectParticipationResponseDataSummaryFromJSON, GetDaoSubjectParticipationResponseDataSummaryToJSON } from './GetDaoSubjectParticipationResponseDataSummary.ts';
import { GetDaoSubjectParticipationResponseDataVotes, GetDaoSubjectParticipationResponseDataVotesFromJSON, GetDaoSubjectParticipationResponseDataVotesToJSON } from './GetDaoSubjectParticipationResponseDataVotes.ts';
export interface GetDaoSubjectParticipationResponseData {
	summary: GetDaoSubjectParticipationResponseDataSummary;
	votes: Array<GetDaoSubjectParticipationResponseDataVotes>;
	power: Array<GetDaoSubjectParticipationResponseDataPower>;
}
export function GetDaoSubjectParticipationResponseDataFromJSON(json: any): GetDaoSubjectParticipationResponseData {
	return GetDaoSubjectParticipationResponseDataFromJSONTyped(json, false);
}
export function GetDaoSubjectParticipationResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDaoSubjectParticipationResponseData {
	if (json == null) return json;
	return {
		'summary': GetDaoSubjectParticipationResponseDataSummaryFromJSON(json['summary']),
		'votes': ((json['votes'] as Array<any>).map(GetDaoSubjectParticipationResponseDataVotesFromJSON)),
		'power': ((json['power'] as Array<any>).map(GetDaoSubjectParticipationResponseDataPowerFromJSON)),
	};
}
export function GetDaoSubjectParticipationResponseDataToJSON(value?: GetDaoSubjectParticipationResponseData | null): any {
	if (value == null) return value;
	return {
		'summary': GetDaoSubjectParticipationResponseDataSummaryToJSON(value.summary),
		'votes': ((value.votes as Array<any>).map(GetDaoSubjectParticipationResponseDataVotesToJSON)),
		'power': ((value.power as Array<any>).map(GetDaoSubjectParticipationResponseDataPowerToJSON)),
	};
}
