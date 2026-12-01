export interface CreateWorldParentalChildrenPinResponseData {
	changed: boolean;
}
export function CreateWorldParentalChildrenPinResponseDataFromJSON(json: any): CreateWorldParentalChildrenPinResponseData {
	return CreateWorldParentalChildrenPinResponseDataFromJSONTyped(json, false);
}
export function CreateWorldParentalChildrenPinResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldParentalChildrenPinResponseData {
	if (json == null) return json;
	return {
		'changed': json['changed'],
	};
}
export function CreateWorldParentalChildrenPinResponseDataToJSON(value?: CreateWorldParentalChildrenPinResponseData | null): any {
	if (value == null) return value;
	return {
		'changed': value.changed,
	};
}
