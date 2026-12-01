export interface CreateSaleBulkDeleteRequest {
	ids: Array<string>;
}
export function CreateSaleBulkDeleteRequestFromJSON(json: any): CreateSaleBulkDeleteRequest {
	return CreateSaleBulkDeleteRequestFromJSONTyped(json, false);
}
export function CreateSaleBulkDeleteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSaleBulkDeleteRequest {
	if (json == null) return json;
	return {
		'ids': json['ids'],
	};
}
export function CreateSaleBulkDeleteRequestToJSON(value?: CreateSaleBulkDeleteRequest | null): any {
	if (value == null) return value;
	return {
		'ids': value.ids,
	};
}
