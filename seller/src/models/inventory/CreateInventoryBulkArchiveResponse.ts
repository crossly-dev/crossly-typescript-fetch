export interface CreateInventoryBulkArchiveResponse {
	success: boolean;
	archived: number;
	bulkJobId: string;
}
export function CreateInventoryBulkArchiveResponseFromJSON(json: any): CreateInventoryBulkArchiveResponse {
	return CreateInventoryBulkArchiveResponseFromJSONTyped(json, false);
}
export function CreateInventoryBulkArchiveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryBulkArchiveResponse {
	if (json == null) return json;
	return {
		'success': json['success'],
		'archived': json['archived'],
		'bulkJobId': json['bulkJobId'],
	};
}
export function CreateInventoryBulkArchiveResponseToJSON(value?: CreateInventoryBulkArchiveResponse | null): any {
	if (value == null) return value;
	return {
		'success': value.success,
		'archived': value.archived,
		'bulkJobId': value.bulkJobId,
	};
}
