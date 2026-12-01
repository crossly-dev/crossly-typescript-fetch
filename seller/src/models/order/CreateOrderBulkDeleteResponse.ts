export interface CreateOrderBulkDeleteResponse {
	deleted: number;
	hardDelete: boolean;
}
export function CreateOrderBulkDeleteResponseFromJSON(json: any): CreateOrderBulkDeleteResponse {
	return CreateOrderBulkDeleteResponseFromJSONTyped(json, false);
}
export function CreateOrderBulkDeleteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderBulkDeleteResponse {
	if (json == null) return json;
	return {
		'deleted': json['deleted'],
		'hardDelete': json['hardDelete'],
	};
}
export function CreateOrderBulkDeleteResponseToJSON(value?: CreateOrderBulkDeleteResponse | null): any {
	if (value == null) return value;
	return {
		'deleted': value.deleted,
		'hardDelete': value.hardDelete,
	};
}
