import { CreateWorldPartyInviteAcceptResponseData, CreateWorldPartyInviteAcceptResponseDataFromJSON, CreateWorldPartyInviteAcceptResponseDataToJSON } from './CreateWorldPartyInviteAcceptResponseData.ts';
export interface CreateWorldPartyInviteAcceptResponse {
	data: CreateWorldPartyInviteAcceptResponseData;
}
export function CreateWorldPartyInviteAcceptResponseFromJSON(json: any): CreateWorldPartyInviteAcceptResponse {
	return CreateWorldPartyInviteAcceptResponseFromJSONTyped(json, false);
}
export function CreateWorldPartyInviteAcceptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPartyInviteAcceptResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldPartyInviteAcceptResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldPartyInviteAcceptResponseToJSON(value?: CreateWorldPartyInviteAcceptResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldPartyInviteAcceptResponseDataToJSON(value.data),
	};
}
