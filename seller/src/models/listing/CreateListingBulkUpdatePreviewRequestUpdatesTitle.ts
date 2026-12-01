export interface CreateListingBulkUpdatePreviewRequestUpdatesTitle {
	action: CreateListingBulkUpdatePreviewRequestUpdatesTitleActionEnum;
	value?: string;
	find?: string;
	replace?: string;
}
export enum CreateListingBulkUpdatePreviewRequestUpdatesTitleActionEnum {
	Set = 'set',
	Remove = 'remove',
	InsertStart = 'insert_start',
	InsertEnd = 'insert_end',
	FindReplace = 'find_replace'
}
export function CreateListingBulkUpdatePreviewRequestUpdatesTitleFromJSON(json: any): CreateListingBulkUpdatePreviewRequestUpdatesTitle {
	return CreateListingBulkUpdatePreviewRequestUpdatesTitleFromJSONTyped(json, false);
}
export function CreateListingBulkUpdatePreviewRequestUpdatesTitleFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdatePreviewRequestUpdatesTitle {
	if (json == null) return json;
	return {
		'action': json['action'],
		'value': json['value'] ?? undefined,
		'find': json['find'] ?? undefined,
		'replace': json['replace'] ?? undefined,
	};
}
export function CreateListingBulkUpdatePreviewRequestUpdatesTitleToJSON(value?: CreateListingBulkUpdatePreviewRequestUpdatesTitle | null): any {
	if (value == null) return value;
	return {
		'action': value.action,
		'value': value.value,
		'find': value.find,
		'replace': value.replace,
	};
}
