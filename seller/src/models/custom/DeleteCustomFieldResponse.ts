import { DeleteCustomFieldResponseData, DeleteCustomFieldResponseDataFromJSON, DeleteCustomFieldResponseDataToJSON } from './DeleteCustomFieldResponseData.ts';
export interface DeleteCustomFieldResponse {
	data: DeleteCustomFieldResponseData;
}
export function DeleteCustomFieldResponseFromJSON(json: any): DeleteCustomFieldResponse {
	return DeleteCustomFieldResponseFromJSONTyped(json, false);
}
export function DeleteCustomFieldResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteCustomFieldResponse {
	if (json == null) return json;
	return {
		'data': DeleteCustomFieldResponseDataFromJSON(json['data']),
	};
}
export function DeleteCustomFieldResponseToJSON(value?: DeleteCustomFieldResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteCustomFieldResponseDataToJSON(value.data),
	};
}
