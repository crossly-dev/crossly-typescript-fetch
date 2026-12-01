export interface CreateCustomerBulkDeleteResponse {
	ok: boolean;
	deleted: number;
}
export function CreateCustomerBulkDeleteResponseFromJSON(json: any): CreateCustomerBulkDeleteResponse {
	return CreateCustomerBulkDeleteResponseFromJSONTyped(json, false);
}
export function CreateCustomerBulkDeleteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCustomerBulkDeleteResponse {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'deleted': json['deleted'],
	};
}
export function CreateCustomerBulkDeleteResponseToJSON(value?: CreateCustomerBulkDeleteResponse | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'deleted': value.deleted,
	};
}
