import { UpdateEmailProviderUsResponseData, UpdateEmailProviderUsResponseDataFromJSON, UpdateEmailProviderUsResponseDataToJSON } from './UpdateEmailProviderUsResponseData.ts';
export interface UpdateEmailProviderUsResponse {
	data: UpdateEmailProviderUsResponseData;
}
export function UpdateEmailProviderUsResponseFromJSON(json: any): UpdateEmailProviderUsResponse {
	return UpdateEmailProviderUsResponseFromJSONTyped(json, false);
}
export function UpdateEmailProviderUsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateEmailProviderUsResponse {
	if (json == null) return json;
	return {
		'data': UpdateEmailProviderUsResponseDataFromJSON(json['data']),
	};
}
export function UpdateEmailProviderUsResponseToJSON(value?: UpdateEmailProviderUsResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateEmailProviderUsResponseDataToJSON(value.data),
	};
}
