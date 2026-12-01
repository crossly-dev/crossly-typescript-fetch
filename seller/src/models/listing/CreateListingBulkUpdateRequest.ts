import { CreateListingBulkUpdateRequestRows, CreateListingBulkUpdateRequestRowsFromJSON, CreateListingBulkUpdateRequestRowsToJSON } from './CreateListingBulkUpdateRequestRows.ts';
export interface CreateListingBulkUpdateRequest {
	rows: Array<CreateListingBulkUpdateRequestRows>;
}
export function CreateListingBulkUpdateRequestFromJSON(json: any): CreateListingBulkUpdateRequest {
	return CreateListingBulkUpdateRequestFromJSONTyped(json, false);
}
export function CreateListingBulkUpdateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdateRequest {
	if (json == null) return json;
	return {
		'rows': ((json['rows'] as Array<any>).map(CreateListingBulkUpdateRequestRowsFromJSON)),
	};
}
export function CreateListingBulkUpdateRequestToJSON(value?: CreateListingBulkUpdateRequest | null): any {
	if (value == null) return value;
	return {
		'rows': ((value.rows as Array<any>).map(CreateListingBulkUpdateRequestRowsToJSON)),
	};
}
