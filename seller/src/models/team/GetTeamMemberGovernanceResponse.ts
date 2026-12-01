import { GetTeamMemberGovernanceResponseData, GetTeamMemberGovernanceResponseDataFromJSON, GetTeamMemberGovernanceResponseDataToJSON } from './GetTeamMemberGovernanceResponseData.ts';
export interface GetTeamMemberGovernanceResponse {
	data: GetTeamMemberGovernanceResponseData;
}
export function GetTeamMemberGovernanceResponseFromJSON(json: any): GetTeamMemberGovernanceResponse {
	return GetTeamMemberGovernanceResponseFromJSONTyped(json, false);
}
export function GetTeamMemberGovernanceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTeamMemberGovernanceResponse {
	if (json == null) return json;
	return {
		'data': GetTeamMemberGovernanceResponseDataFromJSON(json['data']),
	};
}
export function GetTeamMemberGovernanceResponseToJSON(value?: GetTeamMemberGovernanceResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetTeamMemberGovernanceResponseDataToJSON(value.data),
	};
}
