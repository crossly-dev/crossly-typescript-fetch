export interface GetWorkflowExportResponseGraphEdges {
	id: string;
	source: string;
	/** An output port id of the source node (`main`, `true`, `false`, `case_<n>`, `fallback`, `loop`, `done`, `error`…). */
	sourcePort: string;
	target: string;
	/** An input port id of the target (`main`; merge nodes have `in_0`, `in_1`, …). */
	targetPort: string;
}
export function GetWorkflowExportResponseGraphEdgesFromJSON(json: any): GetWorkflowExportResponseGraphEdges {
	return GetWorkflowExportResponseGraphEdgesFromJSONTyped(json, false);
}
export function GetWorkflowExportResponseGraphEdgesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorkflowExportResponseGraphEdges {
	if (json == null) return json;
	return {
		'id': json['id'],
		'source': json['source'],
		'sourcePort': json['sourcePort'],
		'target': json['target'],
		'targetPort': json['targetPort'],
	};
}
export function GetWorkflowExportResponseGraphEdgesToJSON(value?: GetWorkflowExportResponseGraphEdges | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'source': value.source,
		'sourcePort': value.sourcePort,
		'target': value.target,
		'targetPort': value.targetPort,
	};
}
