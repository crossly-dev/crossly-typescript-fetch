import { CreateWorldPartyLeaderResponseData, CreateWorldPartyLeaderResponseDataFromJSON, CreateWorldPartyLeaderResponseDataToJSON } from './CreateWorldPartyLeaderResponseData.ts';
export interface CreateWorldPartyLeaderResponse {
	data: CreateWorldPartyLeaderResponseData;
}
export function CreateWorldPartyLeaderResponseFromJSON(json: any): CreateWorldPartyLeaderResponse {
	return CreateWorldPartyLeaderResponseFromJSONTyped(json, false);
}
export function CreateWorldPartyLeaderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPartyLeaderResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldPartyLeaderResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldPartyLeaderResponseToJSON(value?: CreateWorldPartyLeaderResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldPartyLeaderResponseDataToJSON(value.data),
	};
}
