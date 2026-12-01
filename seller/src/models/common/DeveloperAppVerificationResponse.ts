import { DeveloperAppVerificationResponseData, DeveloperAppVerificationResponseDataFromJSON, DeveloperAppVerificationResponseDataToJSON } from './DeveloperAppVerificationResponseData.ts';
export interface DeveloperAppVerificationResponse {
	data: DeveloperAppVerificationResponseData;
}
export function DeveloperAppVerificationResponseFromJSON(json: any): DeveloperAppVerificationResponse {
	return DeveloperAppVerificationResponseFromJSONTyped(json, false);
}
export function DeveloperAppVerificationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeveloperAppVerificationResponse {
	if (json == null) return json;
	return {
		'data': DeveloperAppVerificationResponseDataFromJSON(json['data']),
	};
}
export function DeveloperAppVerificationResponseToJSON(value?: DeveloperAppVerificationResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeveloperAppVerificationResponseDataToJSON(value.data),
	};
}
