export interface WorkflowResponseDataWorkflowGraph {
	version: number;
	nodes: Array<{ [key: string]: any; }>;
	edges: Array<{ [key: string]: any; }>;
	/** Canvas-only sticky notes. */
	notes?: Array<{ [key: string]: any; }> | null;
	settings?: { [key: string]: any; } | null;
}
export function WorkflowResponseDataWorkflowGraphFromJSON(json: any): WorkflowResponseDataWorkflowGraph {
	return WorkflowResponseDataWorkflowGraphFromJSONTyped(json, false);
}
export function WorkflowResponseDataWorkflowGraphFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorkflowResponseDataWorkflowGraph {
	if (json == null) return json;
	return {
		'version': json['version'],
		'nodes': json['nodes'],
		'edges': json['edges'],
		'notes': json['notes'] ?? undefined,
		'settings': json['settings'] ?? undefined,
	};
}
export function WorkflowResponseDataWorkflowGraphToJSON(value?: WorkflowResponseDataWorkflowGraph | null): any {
	if (value == null) return value;
	return {
		'version': value.version,
		'nodes': value.nodes,
		'edges': value.edges,
		'notes': value.notes,
		'settings': value.settings,
	};
}
