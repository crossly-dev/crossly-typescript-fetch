export interface CreateInventoryCsvImportResponseRows {
	line: number;
	action: CreateInventoryCsvImportResponseRowsActionEnum;
	/** Set after a commit: the item written. On a dry run, only for an update of an item already on file. */
	itemId?: string | null;
	/** Set after a commit, on a create: the draft listing that holds the row's price. */
	listingId?: string | null;
}
export enum CreateInventoryCsvImportResponseRowsActionEnum {
	Over = 'over',
	Update = 'update',
	Create = 'create'
}
export function CreateInventoryCsvImportResponseRowsFromJSON(json: any): CreateInventoryCsvImportResponseRows {
	return CreateInventoryCsvImportResponseRowsFromJSONTyped(json, false);
}
export function CreateInventoryCsvImportResponseRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryCsvImportResponseRows {
	if (json == null) return json;
	return {
		'line': json['line'],
		'action': json['action'],
		'itemId': json['itemId'] ?? undefined,
		'listingId': json['listingId'] ?? undefined,
	};
}
export function CreateInventoryCsvImportResponseRowsToJSON(value?: CreateInventoryCsvImportResponseRows | null): any {
	if (value == null) return value;
	return {
		'line': value.line,
		'action': value.action,
		'itemId': value.itemId,
		'listingId': value.listingId,
	};
}
