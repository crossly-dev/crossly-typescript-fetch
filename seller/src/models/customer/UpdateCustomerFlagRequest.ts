export interface UpdateCustomerFlagRequest {
	vip?: boolean;
	problem?: boolean;
}
export function UpdateCustomerFlagRequestFromJSON(json: any): UpdateCustomerFlagRequest {
	return UpdateCustomerFlagRequestFromJSONTyped(json, false);
}
export function UpdateCustomerFlagRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateCustomerFlagRequest {
	if (json == null) return json;
	return {
		'vip': json['vip'] ?? undefined,
		'problem': json['problem'] ?? undefined,
	};
}
export function UpdateCustomerFlagRequestToJSON(value?: UpdateCustomerFlagRequest | null): any {
	if (value == null) return value;
	return {
		'vip': value.vip,
		'problem': value.problem,
	};
}
