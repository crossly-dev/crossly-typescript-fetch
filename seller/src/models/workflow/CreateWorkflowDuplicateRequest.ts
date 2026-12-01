export interface CreateWorkflowDuplicateRequest {
	/** Name of the copy (default "<name> (copy)"). */
	name?: string;
}
export function CreateWorkflowDuplicateRequestFromJSON(json: any): CreateWorkflowDuplicateRequest {
	return CreateWorkflowDuplicateRequestFromJSONTyped(json, false);
}
export function CreateWorkflowDuplicateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowDuplicateRequest {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
	};
}
export function CreateWorkflowDuplicateRequestToJSON(value?: CreateWorkflowDuplicateRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
	};
}
