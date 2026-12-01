import { exists } from '../../runtime.ts';
import { CreateVariationGroupRequestRule, CreateVariationGroupRequestRuleFromJSON, CreateVariationGroupRequestRuleToJSON } from './CreateVariationGroupRequestRule.ts';
export interface UpdateVariationGroupRequest {
	title?: string;
	axisName?: string;
	rule?: CreateVariationGroupRequestRule;
}
export function UpdateVariationGroupRequestFromJSON(json: any): UpdateVariationGroupRequest {
	return UpdateVariationGroupRequestFromJSONTyped(json, false);
}
export function UpdateVariationGroupRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVariationGroupRequest {
	if (json == null) return json;
	return {
		'title': json['title'] ?? undefined,
		'axisName': json['axisName'] ?? undefined,
		'rule': !exists(json, 'rule') ? undefined : CreateVariationGroupRequestRuleFromJSON(json['rule']),
	};
}
export function UpdateVariationGroupRequestToJSON(value?: UpdateVariationGroupRequest | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'axisName': value.axisName,
		'rule': CreateVariationGroupRequestRuleToJSON(value.rule),
	};
}
