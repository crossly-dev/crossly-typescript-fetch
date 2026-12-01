import { TeamMemberStoreResponseData, TeamMemberStoreResponseDataFromJSON, TeamMemberStoreResponseDataToJSON } from './TeamMemberStoreResponseData.ts';
export interface TeamMemberStoreResponse {
	data: TeamMemberStoreResponseData;
}
export function TeamMemberStoreResponseFromJSON(json: any): TeamMemberStoreResponse {
	return TeamMemberStoreResponseFromJSONTyped(json, false);
}
export function TeamMemberStoreResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): TeamMemberStoreResponse {
	if (json == null) return json;
	return {
		'data': TeamMemberStoreResponseDataFromJSON(json['data']),
	};
}
export function TeamMemberStoreResponseToJSON(value?: TeamMemberStoreResponse | null): any {
	if (value == null) return value;
	return {
		'data': TeamMemberStoreResponseDataToJSON(value.data),
	};
}
