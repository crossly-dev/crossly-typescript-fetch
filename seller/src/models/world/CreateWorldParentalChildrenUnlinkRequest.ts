export interface CreateWorldParentalChildrenUnlinkRequest {
	pin: string;
}
export function CreateWorldParentalChildrenUnlinkRequestFromJSON(json: any): CreateWorldParentalChildrenUnlinkRequest {
	return CreateWorldParentalChildrenUnlinkRequestFromJSONTyped(json, false);
}
export function CreateWorldParentalChildrenUnlinkRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldParentalChildrenUnlinkRequest {
	if (json == null) return json;
	return {
		'pin': json['pin'],
	};
}
export function CreateWorldParentalChildrenUnlinkRequestToJSON(value?: CreateWorldParentalChildrenUnlinkRequest | null): any {
	if (value == null) return value;
	return {
		'pin': value.pin,
	};
}
