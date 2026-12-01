import { exists } from '../../runtime.ts';
import { CreateFieldRulePreviewRequestRulesConditions, CreateFieldRulePreviewRequestRulesConditionsFromJSON, CreateFieldRulePreviewRequestRulesConditionsToJSON } from './CreateFieldRulePreviewRequestRulesConditions.ts';
export interface CreateFieldRulePreviewRequestRules {
	name: string;
	platform: string;
	target: CreateFieldRulePreviewRequestRulesTargetEnum;
	actions: Array<any>;
	accountSlot?: number | null;
	position?: number;
	enabled?: boolean;
	targetKey?: string | null;
	conditions?: CreateFieldRulePreviewRequestRulesConditions;
	stopAfter?: boolean;
}
export enum CreateFieldRulePreviewRequestRulesTargetEnum {
	Description = 'description',
	Title = 'title',
	Attribute = 'attribute',
	ItemSpecific = 'item_specific'
}
export function CreateFieldRulePreviewRequestRulesFromJSON(json: any): CreateFieldRulePreviewRequestRules {
	return CreateFieldRulePreviewRequestRulesFromJSONTyped(json, false);
}
export function CreateFieldRulePreviewRequestRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFieldRulePreviewRequestRules {
	if (json == null) return json;
	return {
		'name': json['name'],
		'platform': json['platform'],
		'target': json['target'],
		'actions': json['actions'],
		'accountSlot': json['accountSlot'] ?? undefined,
		'position': json['position'] ?? undefined,
		'enabled': json['enabled'] ?? undefined,
		'targetKey': json['targetKey'] ?? undefined,
		'conditions': !exists(json, 'conditions') ? undefined : CreateFieldRulePreviewRequestRulesConditionsFromJSON(json['conditions']),
		'stopAfter': json['stopAfter'] ?? undefined,
	};
}
export function CreateFieldRulePreviewRequestRulesToJSON(value?: CreateFieldRulePreviewRequestRules | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'platform': value.platform,
		'target': value.target,
		'actions': value.actions,
		'accountSlot': value.accountSlot,
		'position': value.position,
		'enabled': value.enabled,
		'targetKey': value.targetKey,
		'conditions': CreateFieldRulePreviewRequestRulesConditionsToJSON(value.conditions),
		'stopAfter': value.stopAfter,
	};
}
