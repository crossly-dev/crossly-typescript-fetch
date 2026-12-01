export interface CreateIntegrationQuickbookStartResponseDataLastSyncCounts {
	posted: number;
	updated: number;
	failed: number;
	/** Sales newly assigned to a document in this run. */
	salesAssigned: number;
}
export function CreateIntegrationQuickbookStartResponseDataLastSyncCountsFromJSON(json: any): CreateIntegrationQuickbookStartResponseDataLastSyncCounts {
	return CreateIntegrationQuickbookStartResponseDataLastSyncCountsFromJSONTyped(json, false);
}
export function CreateIntegrationQuickbookStartResponseDataLastSyncCountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateIntegrationQuickbookStartResponseDataLastSyncCounts {
	if (json == null) return json;
	return {
		'posted': json['posted'],
		'updated': json['updated'],
		'failed': json['failed'],
		'salesAssigned': json['salesAssigned'],
	};
}
export function CreateIntegrationQuickbookStartResponseDataLastSyncCountsToJSON(value?: CreateIntegrationQuickbookStartResponseDataLastSyncCounts | null): any {
	if (value == null) return value;
	return {
		'posted': value.posted,
		'updated': value.updated,
		'failed': value.failed,
		'salesAssigned': value.salesAssigned,
	};
}
