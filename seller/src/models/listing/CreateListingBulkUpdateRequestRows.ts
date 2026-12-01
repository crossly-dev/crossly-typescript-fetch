import { CreateListingBulkUpdateRequestRowsFields, CreateListingBulkUpdateRequestRowsFieldsFromJSON, CreateListingBulkUpdateRequestRowsFieldsToJSON } from './CreateListingBulkUpdateRequestRowsFields.ts';
export interface CreateListingBulkUpdateRequestRows {
	id: string;
	fields: CreateListingBulkUpdateRequestRowsFields;
}
export function CreateListingBulkUpdateRequestRowsFromJSON(json: any): CreateListingBulkUpdateRequestRows {
	return CreateListingBulkUpdateRequestRowsFromJSONTyped(json, false);
}
export function CreateListingBulkUpdateRequestRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdateRequestRows {
	if (json == null) return json;
	return {
		'id': json['id'],
		'fields': CreateListingBulkUpdateRequestRowsFieldsFromJSON(json['fields']),
	};
}
export function CreateListingBulkUpdateRequestRowsToJSON(value?: CreateListingBulkUpdateRequestRows | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'fields': CreateListingBulkUpdateRequestRowsFieldsToJSON(value.fields),
	};
}
