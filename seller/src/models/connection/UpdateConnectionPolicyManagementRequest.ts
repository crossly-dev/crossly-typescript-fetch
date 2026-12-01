export interface UpdateConnectionPolicyManagementRequest {
	managed: boolean;
}
export function UpdateConnectionPolicyManagementRequestFromJSON(json: any): UpdateConnectionPolicyManagementRequest {
	return UpdateConnectionPolicyManagementRequestFromJSONTyped(json, false);
}
export function UpdateConnectionPolicyManagementRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateConnectionPolicyManagementRequest {
	if (json == null) return json;
	return {
		'managed': json['managed'],
	};
}
export function UpdateConnectionPolicyManagementRequestToJSON(value?: UpdateConnectionPolicyManagementRequest | null): any {
	if (value == null) return value;
	return {
		'managed': value.managed,
	};
}
