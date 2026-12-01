export interface CreateInventoryBulkRestoreResponse {
	success: boolean;
	restored: number;
	restoredIds: Array<string>;
}
export function CreateInventoryBulkRestoreResponseFromJSON(json: any): CreateInventoryBulkRestoreResponse {
	return CreateInventoryBulkRestoreResponseFromJSONTyped(json, false);
}
export function CreateInventoryBulkRestoreResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryBulkRestoreResponse {
	if (json == null) return json;
	return {
		'success': json['success'],
		'restored': json['restored'],
		'restoredIds': json['restoredIds'],
	};
}
export function CreateInventoryBulkRestoreResponseToJSON(value?: CreateInventoryBulkRestoreResponse | null): any {
	if (value == null) return value;
	return {
		'success': value.success,
		'restored': value.restored,
		'restoredIds': value.restoredIds,
	};
}
