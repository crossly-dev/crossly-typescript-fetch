export interface ListWorkflowApprovalsItemItems {
	json: { [key: string]: any; };
	/** Index of the input item this one came from (lineage for $node("X") lookups across branches). */
	pairedItem?: number | null;
}
export function ListWorkflowApprovalsItemItemsFromJSON(json: any): ListWorkflowApprovalsItemItems {
	return ListWorkflowApprovalsItemItemsFromJSONTyped(json, false);
}
export function ListWorkflowApprovalsItemItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorkflowApprovalsItemItems {
	if (json == null) return json;
	return {
		'json': json['json'],
		'pairedItem': json['pairedItem'] ?? undefined,
	};
}
export function ListWorkflowApprovalsItemItemsToJSON(value?: ListWorkflowApprovalsItemItems | null): any {
	if (value == null) return value;
	return {
		'json': value.json,
		'pairedItem': value.pairedItem,
	};
}
