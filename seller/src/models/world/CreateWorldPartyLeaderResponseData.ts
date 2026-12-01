export interface CreateWorldPartyLeaderResponseData {
	leader: string;
}
export function CreateWorldPartyLeaderResponseDataFromJSON(json: any): CreateWorldPartyLeaderResponseData {
	return CreateWorldPartyLeaderResponseDataFromJSONTyped(json, false);
}
export function CreateWorldPartyLeaderResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPartyLeaderResponseData {
	if (json == null) return json;
	return {
		'leader': json['leader'],
	};
}
export function CreateWorldPartyLeaderResponseDataToJSON(value?: CreateWorldPartyLeaderResponseData | null): any {
	if (value == null) return value;
	return {
		'leader': value.leader,
	};
}
