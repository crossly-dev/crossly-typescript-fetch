import { exists } from '../../runtime.ts';
import { UpdateWorldExperienceAlertSettingRequestRules, UpdateWorldExperienceAlertSettingRequestRulesFromJSON, UpdateWorldExperienceAlertSettingRequestRulesToJSON } from './UpdateWorldExperienceAlertSettingRequestRules.ts';
export interface UpdateWorldExperienceAlertSettingRequest {
	quietStart?: number | null;
	quietEnd?: number | null;
	utcOffsetMin?: number;
	rules?: Array<UpdateWorldExperienceAlertSettingRequestRules>;
}
export function UpdateWorldExperienceAlertSettingRequestFromJSON(json: any): UpdateWorldExperienceAlertSettingRequest {
	return UpdateWorldExperienceAlertSettingRequestFromJSONTyped(json, false);
}
export function UpdateWorldExperienceAlertSettingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceAlertSettingRequest {
	if (json == null) return json;
	return {
		'quietStart': json['quietStart'] ?? undefined,
		'quietEnd': json['quietEnd'] ?? undefined,
		'utcOffsetMin': json['utcOffsetMin'] ?? undefined,
		'rules': !exists(json, 'rules') ? undefined : ((json['rules'] as Array<any>).map(UpdateWorldExperienceAlertSettingRequestRulesFromJSON)),
	};
}
export function UpdateWorldExperienceAlertSettingRequestToJSON(value?: UpdateWorldExperienceAlertSettingRequest | null): any {
	if (value == null) return value;
	return {
		'quietStart': value.quietStart,
		'quietEnd': value.quietEnd,
		'utcOffsetMin': value.utcOffsetMin,
		'rules': value.rules === undefined ? undefined : ((value.rules as Array<any>).map(UpdateWorldExperienceAlertSettingRequestRulesToJSON)),
	};
}
