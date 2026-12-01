export interface CreateOrderBulkExportRequest {
	orderIds: Array<string>;
}
export function CreateOrderBulkExportRequestFromJSON(json: any): CreateOrderBulkExportRequest {
	return CreateOrderBulkExportRequestFromJSONTyped(json, false);
}
export function CreateOrderBulkExportRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderBulkExportRequest {
	if (json == null) return json;
	return {
		'orderIds': json['orderIds'],
	};
}
export function CreateOrderBulkExportRequestToJSON(value?: CreateOrderBulkExportRequest | null): any {
	if (value == null) return value;
	return {
		'orderIds': value.orderIds,
	};
}
