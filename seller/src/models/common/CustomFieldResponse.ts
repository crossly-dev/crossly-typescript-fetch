import { ListCustomFieldsItem, ListCustomFieldsItemFromJSON, ListCustomFieldsItemToJSON } from '../custom/ListCustomFieldsItem.ts';
export interface CustomFieldResponse {
	data: ListCustomFieldsItem;
}
export function CustomFieldResponseFromJSON(json: any): CustomFieldResponse {
	return CustomFieldResponseFromJSONTyped(json, false);
}
export function CustomFieldResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CustomFieldResponse {
	if (json == null) return json;
	return {
		'data': ListCustomFieldsItemFromJSON(json['data']),
	};
}
export function CustomFieldResponseToJSON(value?: CustomFieldResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListCustomFieldsItemToJSON(value.data),
	};
}
