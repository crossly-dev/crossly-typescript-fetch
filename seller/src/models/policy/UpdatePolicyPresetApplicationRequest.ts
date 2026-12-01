import { UpdatePolicyPresetApplicationRequestApplications, UpdatePolicyPresetApplicationRequestApplicationsFromJSON, UpdatePolicyPresetApplicationRequestApplicationsToJSON } from './UpdatePolicyPresetApplicationRequestApplications.ts';
export interface UpdatePolicyPresetApplicationRequest {
	applications: Array<UpdatePolicyPresetApplicationRequestApplications>;
}
export function UpdatePolicyPresetApplicationRequestFromJSON(json: any): UpdatePolicyPresetApplicationRequest {
	return UpdatePolicyPresetApplicationRequestFromJSONTyped(json, false);
}
export function UpdatePolicyPresetApplicationRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatePolicyPresetApplicationRequest {
	if (json == null) return json;
	return {
		'applications': ((json['applications'] as Array<any>).map(UpdatePolicyPresetApplicationRequestApplicationsFromJSON)),
	};
}
export function UpdatePolicyPresetApplicationRequestToJSON(value?: UpdatePolicyPresetApplicationRequest | null): any {
	if (value == null) return value;
	return {
		'applications': ((value.applications as Array<any>).map(UpdatePolicyPresetApplicationRequestApplicationsToJSON)),
	};
}
