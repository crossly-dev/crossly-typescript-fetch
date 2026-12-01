export interface CreateWorldPartyKickResponseData {
	removed: string;
}
export function CreateWorldPartyKickResponseDataFromJSON(json: any): CreateWorldPartyKickResponseData {
	return CreateWorldPartyKickResponseDataFromJSONTyped(json, false);
}
export function CreateWorldPartyKickResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPartyKickResponseData {
	if (json == null) return json;
	return {
		'removed': json['removed'],
	};
}
export function CreateWorldPartyKickResponseDataToJSON(value?: CreateWorldPartyKickResponseData | null): any {
	if (value == null) return value;
	return {
		'removed': value.removed,
	};
}
