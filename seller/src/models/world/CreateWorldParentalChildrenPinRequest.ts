export interface CreateWorldParentalChildrenPinRequest {
	pin: string;
	newPin: string;
}
export function CreateWorldParentalChildrenPinRequestFromJSON(json: any): CreateWorldParentalChildrenPinRequest {
	return CreateWorldParentalChildrenPinRequestFromJSONTyped(json, false);
}
export function CreateWorldParentalChildrenPinRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldParentalChildrenPinRequest {
	if (json == null) return json;
	return {
		'pin': json['pin'],
		'newPin': json['newPin'],
	};
}
export function CreateWorldParentalChildrenPinRequestToJSON(value?: CreateWorldParentalChildrenPinRequest | null): any {
	if (value == null) return value;
	return {
		'pin': value.pin,
		'newPin': value.newPin,
	};
}
