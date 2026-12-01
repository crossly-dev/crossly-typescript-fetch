export interface CreateWorldInteractiveResetRequest {
	instanceId: string;
}
export function CreateWorldInteractiveResetRequestFromJSON(json: any): CreateWorldInteractiveResetRequest {
	return CreateWorldInteractiveResetRequestFromJSONTyped(json, false);
}
export function CreateWorldInteractiveResetRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldInteractiveResetRequest {
	if (json == null) return json;
	return {
		'instanceId': json['instanceId'],
	};
}
export function CreateWorldInteractiveResetRequestToJSON(value?: CreateWorldInteractiveResetRequest | null): any {
	if (value == null) return value;
	return {
		'instanceId': value.instanceId,
	};
}
