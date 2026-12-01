import { DeveloperAppCertificationResponseData, DeveloperAppCertificationResponseDataFromJSON, DeveloperAppCertificationResponseDataToJSON } from './DeveloperAppCertificationResponseData.ts';
export interface DeveloperAppCertificationResponse {
	data: DeveloperAppCertificationResponseData;
}
export function DeveloperAppCertificationResponseFromJSON(json: any): DeveloperAppCertificationResponse {
	return DeveloperAppCertificationResponseFromJSONTyped(json, false);
}
export function DeveloperAppCertificationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeveloperAppCertificationResponse {
	if (json == null) return json;
	return {
		'data': DeveloperAppCertificationResponseDataFromJSON(json['data']),
	};
}
export function DeveloperAppCertificationResponseToJSON(value?: DeveloperAppCertificationResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeveloperAppCertificationResponseDataToJSON(value.data),
	};
}
