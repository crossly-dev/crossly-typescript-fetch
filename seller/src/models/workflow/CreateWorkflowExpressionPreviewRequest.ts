export interface CreateWorkflowExpressionPreviewRequest {
	/** The param value: any JSON; strings may hold {{ }} expressions. */
	value?: any | null;
	/** The item ($json). */
	item?: { [key: string]: any; };
	/** The trigger item ($trigger). */
	trigger?: { [key: string]: any; };
	/** Node display name → that node's output items, for $node("Name"). */
	nodes?: { [key: string]: any; };
	/** Read $node() items and $trigger from this stored run. */
	runId?: string;
	/** Use this workflow's vars and timezone. */
	workflowId?: string;
	/** Index of the item ($itemIndex). */
	itemIndex?: number;
	/** Extra $vars. */
	vars?: { [key: string]: any; };
	/** IANA zone for $now / $today. */
	timezone?: string;
}
export function CreateWorkflowExpressionPreviewRequestFromJSON(json: any): CreateWorkflowExpressionPreviewRequest {
	return CreateWorkflowExpressionPreviewRequestFromJSONTyped(json, false);
}
export function CreateWorkflowExpressionPreviewRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowExpressionPreviewRequest {
	if (json == null) return json;
	return {
		'value': json['value'] ?? undefined,
		'item': json['item'] ?? undefined,
		'trigger': json['trigger'] ?? undefined,
		'nodes': json['nodes'] ?? undefined,
		'runId': json['runId'] ?? undefined,
		'workflowId': json['workflowId'] ?? undefined,
		'itemIndex': json['itemIndex'] ?? undefined,
		'vars': json['vars'] ?? undefined,
		'timezone': json['timezone'] ?? undefined,
	};
}
export function CreateWorkflowExpressionPreviewRequestToJSON(value?: CreateWorkflowExpressionPreviewRequest | null): any {
	if (value == null) return value;
	return {
		'value': value.value,
		'item': value.item,
		'trigger': value.trigger,
		'nodes': value.nodes,
		'runId': value.runId,
		'workflowId': value.workflowId,
		'itemIndex': value.itemIndex,
		'vars': value.vars,
		'timezone': value.timezone,
	};
}
