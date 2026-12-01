import { CreateWorldPartyKickResponseData, CreateWorldPartyKickResponseDataFromJSON, CreateWorldPartyKickResponseDataToJSON } from './CreateWorldPartyKickResponseData.ts';
export interface CreateWorldPartyKickResponse {
	data: CreateWorldPartyKickResponseData;
}
export function CreateWorldPartyKickResponseFromJSON(json: any): CreateWorldPartyKickResponse {
	return CreateWorldPartyKickResponseFromJSONTyped(json, false);
}
export function CreateWorldPartyKickResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPartyKickResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldPartyKickResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldPartyKickResponseToJSON(value?: CreateWorldPartyKickResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldPartyKickResponseDataToJSON(value.data),
	};
}
