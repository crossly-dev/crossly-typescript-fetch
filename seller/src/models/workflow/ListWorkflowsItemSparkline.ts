export interface ListWorkflowsItemSparkline {
	/** YYYY-MM-DD (UTC). */
	date: string;
	runs: number;
	failed: number;
}
export function ListWorkflowsItemSparklineFromJSON(json: any): ListWorkflowsItemSparkline {
	return ListWorkflowsItemSparklineFromJSONTyped(json, false);
}
export function ListWorkflowsItemSparklineFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorkflowsItemSparkline {
	if (json == null) return json;
	return {
		'date': json['date'],
		'runs': json['runs'],
		'failed': json['failed'],
	};
}
export function ListWorkflowsItemSparklineToJSON(value?: ListWorkflowsItemSparkline | null): any {
	if (value == null) return value;
	return {
		'date': value.date,
		'runs': value.runs,
		'failed': value.failed,
	};
}
