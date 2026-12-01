import { GetPolicyGeneralResponseVacation, GetPolicyGeneralResponseVacationFromJSON, GetPolicyGeneralResponseVacationToJSON } from './GetPolicyGeneralResponseVacation.ts';
export interface UpdatePolicyGeneralResponse {
	vacation: GetPolicyGeneralResponseVacation;
	platforms: { [key: string]: any; };
}
export function UpdatePolicyGeneralResponseFromJSON(json: any): UpdatePolicyGeneralResponse {
	return UpdatePolicyGeneralResponseFromJSONTyped(json, false);
}
export function UpdatePolicyGeneralResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatePolicyGeneralResponse {
	if (json == null) return json;
	return {
		'vacation': GetPolicyGeneralResponseVacationFromJSON(json['vacation']),
		'platforms': json['platforms'],
	};
}
export function UpdatePolicyGeneralResponseToJSON(value?: UpdatePolicyGeneralResponse | null): any {
	if (value == null) return value;
	return {
		'vacation': GetPolicyGeneralResponseVacationToJSON(value.vacation),
		'platforms': value.platforms,
	};
}
