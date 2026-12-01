export interface CreateSaleBulkDeleteResponse {
	deleted: number;
}
export function CreateSaleBulkDeleteResponseFromJSON(json: any): CreateSaleBulkDeleteResponse {
	return CreateSaleBulkDeleteResponseFromJSONTyped(json, false);
}
export function CreateSaleBulkDeleteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSaleBulkDeleteResponse {
	if (json == null) return json;
	return {
		'deleted': json['deleted'],
	};
}
export function CreateSaleBulkDeleteResponseToJSON(value?: CreateSaleBulkDeleteResponse | null): any {
	if (value == null) return value;
	return {
		'deleted': value.deleted,
	};
}
