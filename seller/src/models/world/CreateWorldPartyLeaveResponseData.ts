export interface CreateWorldPartyLeaveResponseData {
	disbanded: boolean;
}
export function CreateWorldPartyLeaveResponseDataFromJSON(json: any): CreateWorldPartyLeaveResponseData {
	return CreateWorldPartyLeaveResponseDataFromJSONTyped(json, false);
}
export function CreateWorldPartyLeaveResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPartyLeaveResponseData {
	if (json == null) return json;
	return {
		'disbanded': json['disbanded'],
	};
}
export function CreateWorldPartyLeaveResponseDataToJSON(value?: CreateWorldPartyLeaveResponseData | null): any {
	if (value == null) return value;
	return {
		'disbanded': value.disbanded,
	};
}
