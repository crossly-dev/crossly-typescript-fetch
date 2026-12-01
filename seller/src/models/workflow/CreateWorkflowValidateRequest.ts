export interface CreateWorkflowValidateRequest {
	/** A WorkflowGraph: { version: 1, nodes: [{ id, type, name, params, position }], edges: [{ id, source, sourcePort, target, targetPort }], notes?, settings? }. Node types and their params come from GET /v1/workflows/catalog. */
	graph: { [key: string]: any; };
}
export function CreateWorkflowValidateRequestFromJSON(json: any): CreateWorkflowValidateRequest {
	return CreateWorkflowValidateRequestFromJSONTyped(json, false);
}
export function CreateWorkflowValidateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowValidateRequest {
	if (json == null) return json;
	return {
		'graph': json['graph'],
	};
}
export function CreateWorkflowValidateRequestToJSON(value?: CreateWorkflowValidateRequest | null): any {
	if (value == null) return value;
	return {
		'graph': value.graph,
	};
}
