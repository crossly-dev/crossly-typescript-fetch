import { UpdatePolicyGeneralRequestVacation, UpdatePolicyGeneralRequestVacationFromJSON, UpdatePolicyGeneralRequestVacationToJSON } from './UpdatePolicyGeneralRequestVacation.ts';
export interface UpdatePolicyGeneralRequest {
	vacation: UpdatePolicyGeneralRequestVacation;
}
export function UpdatePolicyGeneralRequestFromJSON(json: any): UpdatePolicyGeneralRequest {
	return UpdatePolicyGeneralRequestFromJSONTyped(json, false);
}
export function UpdatePolicyGeneralRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatePolicyGeneralRequest {
	if (json == null) return json;
	return {
		'vacation': UpdatePolicyGeneralRequestVacationFromJSON(json['vacation']),
	};
}
export function UpdatePolicyGeneralRequestToJSON(value?: UpdatePolicyGeneralRequest | null): any {
	if (value == null) return value;
	return {
		'vacation': UpdatePolicyGeneralRequestVacationToJSON(value.vacation),
	};
}
