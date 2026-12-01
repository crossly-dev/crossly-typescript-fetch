export interface CreateStorefrontConsignmentIntakeDeclineRequest {
	reason?: string | null;
}
export function CreateStorefrontConsignmentIntakeDeclineRequestFromJSON(json: any): CreateStorefrontConsignmentIntakeDeclineRequest {
	return CreateStorefrontConsignmentIntakeDeclineRequestFromJSONTyped(json, false);
}
export function CreateStorefrontConsignmentIntakeDeclineRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontConsignmentIntakeDeclineRequest {
	if (json == null) return json;
	return {
		'reason': json['reason'] ?? undefined,
	};
}
export function CreateStorefrontConsignmentIntakeDeclineRequestToJSON(value?: CreateStorefrontConsignmentIntakeDeclineRequest | null): any {
	if (value == null) return value;
	return {
		'reason': value.reason,
	};
}
