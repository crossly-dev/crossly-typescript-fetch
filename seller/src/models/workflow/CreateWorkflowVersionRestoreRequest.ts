export interface CreateWorkflowVersionRestoreRequest {
	version?: number;
}
export function CreateWorkflowVersionRestoreRequestFromJSON(json: any): CreateWorkflowVersionRestoreRequest {
	return CreateWorkflowVersionRestoreRequestFromJSONTyped(json, false);
}
export function CreateWorkflowVersionRestoreRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowVersionRestoreRequest {
	if (json == null) return json;
	return {
		'version': json['version'] ?? undefined,
	};
}
export function CreateWorkflowVersionRestoreRequestToJSON(value?: CreateWorkflowVersionRestoreRequest | null): any {
	if (value == null) return value;
	return {
		'version': value.version,
	};
}
