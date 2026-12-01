import { exists } from '../../runtime.ts';
import { CreateFieldRuleRequestActionsItem, CreateFieldRuleRequestActionsItemFromJSON, CreateFieldRuleRequestActionsItemToJSON } from './CreateFieldRuleRequestActionsItem.ts';
import { CreateFieldRuleRequestConditions, CreateFieldRuleRequestConditionsFromJSON, CreateFieldRuleRequestConditionsToJSON } from './CreateFieldRuleRequestConditions.ts';
export interface CreateFieldRuleRequest {
	name: string;
	platform: string;
	target: CreateFieldRuleRequestTargetEnum;
	actions: Array<CreateFieldRuleRequestActionsItem>;
	accountSlot?: number | null;
	position?: number;
	enabled?: boolean;
	targetKey?: string | null;
	conditions?: CreateFieldRuleRequestConditions;
	stopAfter?: boolean;
}
export enum CreateFieldRuleRequestTargetEnum {
	Description = 'description',
	Title = 'title',
	Attribute = 'attribute',
	ItemSpecific = 'item_specific'
}
export function CreateFieldRuleRequestFromJSON(json: any): CreateFieldRuleRequest {
	return CreateFieldRuleRequestFromJSONTyped(json, false);
}
export function CreateFieldRuleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFieldRuleRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
		'platform': json['platform'],
		'target': json['target'],
		'actions': ((json['actions'] as Array<any>).map(CreateFieldRuleRequestActionsItemFromJSON)),
		'accountSlot': json['accountSlot'] ?? undefined,
		'position': json['position'] ?? undefined,
		'enabled': json['enabled'] ?? undefined,
		'targetKey': json['targetKey'] ?? undefined,
		'conditions': !exists(json, 'conditions') ? undefined : CreateFieldRuleRequestConditionsFromJSON(json['conditions']),
		'stopAfter': json['stopAfter'] ?? undefined,
	};
}
export function CreateFieldRuleRequestToJSON(value?: CreateFieldRuleRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'platform': value.platform,
		'target': value.target,
		'actions': ((value.actions as Array<any>).map(CreateFieldRuleRequestActionsItemToJSON)),
		'accountSlot': value.accountSlot,
		'position': value.position,
		'enabled': value.enabled,
		'targetKey': value.targetKey,
		'conditions': CreateFieldRuleRequestConditionsToJSON(value.conditions),
		'stopAfter': value.stopAfter,
	};
}
