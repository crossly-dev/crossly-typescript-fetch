export interface CreateOrderBulkDeleteRequest {
	orderIds: Array<string>;
	hardDelete?: boolean;
}
export function CreateOrderBulkDeleteRequestFromJSON(json: any): CreateOrderBulkDeleteRequest {
	return CreateOrderBulkDeleteRequestFromJSONTyped(json, false);
}
export function CreateOrderBulkDeleteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderBulkDeleteRequest {
	if (json == null) return json;
	return {
		'orderIds': json['orderIds'],
		'hardDelete': json['hardDelete'] ?? undefined,
	};
}
export function CreateOrderBulkDeleteRequestToJSON(value?: CreateOrderBulkDeleteRequest | null): any {
	if (value == null) return value;
	return {
		'orderIds': value.orderIds,
		'hardDelete': value.hardDelete,
	};
}
