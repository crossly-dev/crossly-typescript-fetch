export interface CreateInventoryCsvExportRequest {
	itemIds?: Array<string>;
}
export function CreateInventoryCsvExportRequestFromJSON(json: any): CreateInventoryCsvExportRequest {
	return CreateInventoryCsvExportRequestFromJSONTyped(json, false);
}
export function CreateInventoryCsvExportRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryCsvExportRequest {
	if (json == null) return json;
	return {
		'itemIds': json['itemIds'] ?? undefined,
	};
}
export function CreateInventoryCsvExportRequestToJSON(value?: CreateInventoryCsvExportRequest | null): any {
	if (value == null) return value;
	return {
		'itemIds': value.itemIds,
	};
}
