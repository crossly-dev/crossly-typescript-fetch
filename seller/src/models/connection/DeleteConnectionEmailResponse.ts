import { DeleteConnectionEmailResponseData, DeleteConnectionEmailResponseDataFromJSON, DeleteConnectionEmailResponseDataToJSON } from './DeleteConnectionEmailResponseData.ts';
export interface DeleteConnectionEmailResponse {
	data: DeleteConnectionEmailResponseData;
	success: boolean;
}
export function DeleteConnectionEmailResponseFromJSON(json: any): DeleteConnectionEmailResponse {
	return DeleteConnectionEmailResponseFromJSONTyped(json, false);
}
export function DeleteConnectionEmailResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteConnectionEmailResponse {
	if (json == null) return json;
	return {
		'data': DeleteConnectionEmailResponseDataFromJSON(json['data']),
		'success': json['success'],
	};
}
export function DeleteConnectionEmailResponseToJSON(value?: DeleteConnectionEmailResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteConnectionEmailResponseDataToJSON(value.data),
		'success': value.success,
	};
}
