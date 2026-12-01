import { CreateTeamInviteResponseData, CreateTeamInviteResponseDataFromJSON, CreateTeamInviteResponseDataToJSON } from './CreateTeamInviteResponseData.ts';
export interface CreateTeamInviteResponse {
	data: CreateTeamInviteResponseData;
}
export function CreateTeamInviteResponseFromJSON(json: any): CreateTeamInviteResponse {
	return CreateTeamInviteResponseFromJSONTyped(json, false);
}
export function CreateTeamInviteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTeamInviteResponse {
	if (json == null) return json;
	return {
		'data': CreateTeamInviteResponseDataFromJSON(json['data']),
	};
}
export function CreateTeamInviteResponseToJSON(value?: CreateTeamInviteResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateTeamInviteResponseDataToJSON(value.data),
	};
}
