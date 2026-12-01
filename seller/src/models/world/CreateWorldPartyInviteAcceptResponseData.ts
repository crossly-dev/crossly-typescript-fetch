export interface CreateWorldPartyInviteAcceptResponseData {
	partyId: string;
}
export function CreateWorldPartyInviteAcceptResponseDataFromJSON(json: any): CreateWorldPartyInviteAcceptResponseData {
	return CreateWorldPartyInviteAcceptResponseDataFromJSONTyped(json, false);
}
export function CreateWorldPartyInviteAcceptResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPartyInviteAcceptResponseData {
	if (json == null) return json;
	return {
		'partyId': json['partyId'],
	};
}
export function CreateWorldPartyInviteAcceptResponseDataToJSON(value?: CreateWorldPartyInviteAcceptResponseData | null): any {
	if (value == null) return value;
	return {
		'partyId': value.partyId,
	};
}
