export interface CreateInventoryBulkDeleteRequest {
	ids: Array<string>;
	force?: boolean;
	deleteListings?: boolean;
}
export function CreateInventoryBulkDeleteRequestFromJSON(json: any): CreateInventoryBulkDeleteRequest {
	return CreateInventoryBulkDeleteRequestFromJSONTyped(json, false);
}
export function CreateInventoryBulkDeleteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryBulkDeleteRequest {
	if (json == null) return json;
	return {
		'ids': json['ids'],
		'force': json['force'] ?? undefined,
		'deleteListings': json['deleteListings'] ?? undefined,
	};
}
export function CreateInventoryBulkDeleteRequestToJSON(value?: CreateInventoryBulkDeleteRequest | null): any {
	if (value == null) return value;
	return {
		'ids': value.ids,
		'force': value.force,
		'deleteListings': value.deleteListings,
	};
}
