import { exists } from '../../runtime.ts';
import { GetDeveloperAppCertificationResponseData, GetDeveloperAppCertificationResponseDataFromJSON, GetDeveloperAppCertificationResponseDataToJSON } from './GetDeveloperAppCertificationResponseData.ts';
export interface GetDeveloperAppCertificationResponse {
	data?: GetDeveloperAppCertificationResponseData | null;
}
export function GetDeveloperAppCertificationResponseFromJSON(json: any): GetDeveloperAppCertificationResponse {
	return GetDeveloperAppCertificationResponseFromJSONTyped(json, false);
}
export function GetDeveloperAppCertificationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeveloperAppCertificationResponse {
	if (json == null) return json;
	return {
		'data': !exists(json, 'data') ? undefined : GetDeveloperAppCertificationResponseDataFromJSON(json['data']),
	};
}
export function GetDeveloperAppCertificationResponseToJSON(value?: GetDeveloperAppCertificationResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetDeveloperAppCertificationResponseDataToJSON(value.data),
	};
}
