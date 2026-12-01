import { GetPolicyGeneralResponseVacation, GetPolicyGeneralResponseVacationFromJSON, GetPolicyGeneralResponseVacationToJSON } from './GetPolicyGeneralResponseVacation.ts';
export interface GetPolicyGeneralResponse {
	vacation: GetPolicyGeneralResponseVacation;
}
export function GetPolicyGeneralResponseFromJSON(json: any): GetPolicyGeneralResponse {
	return GetPolicyGeneralResponseFromJSONTyped(json, false);
}
export function GetPolicyGeneralResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPolicyGeneralResponse {
	if (json == null) return json;
	return {
		'vacation': GetPolicyGeneralResponseVacationFromJSON(json['vacation']),
	};
}
export function GetPolicyGeneralResponseToJSON(value?: GetPolicyGeneralResponse | null): any {
	if (value == null) return value;
	return {
		'vacation': GetPolicyGeneralResponseVacationToJSON(value.vacation),
	};
}
