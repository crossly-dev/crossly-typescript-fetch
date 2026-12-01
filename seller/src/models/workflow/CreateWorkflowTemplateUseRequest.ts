export interface CreateWorkflowTemplateUseRequest {
	/** Values for the template setup fields, keyed "nodeId.paramKey". */
	setup?: { [key: string]: any; };
	/** Name for the new workflow (default: the template name). */
	name?: string;
	/** Activate right away when the graph validates. */
	activate?: boolean;
}
export function CreateWorkflowTemplateUseRequestFromJSON(json: any): CreateWorkflowTemplateUseRequest {
	return CreateWorkflowTemplateUseRequestFromJSONTyped(json, false);
}
export function CreateWorkflowTemplateUseRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowTemplateUseRequest {
	if (json == null) return json;
	return {
		'setup': json['setup'] ?? undefined,
		'name': json['name'] ?? undefined,
		'activate': json['activate'] ?? undefined,
	};
}
export function CreateWorkflowTemplateUseRequestToJSON(value?: CreateWorkflowTemplateUseRequest | null): any {
	if (value == null) return value;
	return {
		'setup': value.setup,
		'name': value.name,
		'activate': value.activate,
	};
}
