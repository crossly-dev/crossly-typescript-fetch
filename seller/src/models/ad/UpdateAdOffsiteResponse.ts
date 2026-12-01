import { UpdateAdOffsiteResponseData, UpdateAdOffsiteResponseDataFromJSON, UpdateAdOffsiteResponseDataToJSON } from './UpdateAdOffsiteResponseData.ts';
export interface UpdateAdOffsiteResponse {
	data: UpdateAdOffsiteResponseData;
}
export function UpdateAdOffsiteResponseFromJSON(json: any): UpdateAdOffsiteResponse {
	return UpdateAdOffsiteResponseFromJSONTyped(json, false);
}
export function UpdateAdOffsiteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateAdOffsiteResponse {
	if (json == null) return json;
	return {
		'data': UpdateAdOffsiteResponseDataFromJSON(json['data']),
	};
}
export function UpdateAdOffsiteResponseToJSON(value?: UpdateAdOffsiteResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateAdOffsiteResponseDataToJSON(value.data),
	};
}
