export interface CreateListingBulkAutomationResponseDataRuns {
	runId: string;
	workflowId: string;
	items: number;
}
export function CreateListingBulkAutomationResponseDataRunsFromJSON(json: any): CreateListingBulkAutomationResponseDataRuns {
	return CreateListingBulkAutomationResponseDataRunsFromJSONTyped(json, false);
}
export function CreateListingBulkAutomationResponseDataRunsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkAutomationResponseDataRuns {
	if (json == null) return json;
	return {
		'runId': json['runId'],
		'workflowId': json['workflowId'],
		'items': json['items'],
	};
}
export function CreateListingBulkAutomationResponseDataRunsToJSON(value?: CreateListingBulkAutomationResponseDataRuns | null): any {
	if (value == null) return value;
	return {
		'runId': value.runId,
		'workflowId': value.workflowId,
		'items': value.items,
	};
}
