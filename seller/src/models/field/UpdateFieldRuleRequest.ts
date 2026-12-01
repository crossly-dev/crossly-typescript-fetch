import { exists } from '../../runtime.ts';
import { CreateFieldRuleRequestConditions, CreateFieldRuleRequestConditionsFromJSON, CreateFieldRuleRequestConditionsToJSON } from './CreateFieldRuleRequestConditions.ts';
import { UpdateFieldRuleRequestActionsItem, UpdateFieldRuleRequestActionsItemFromJSON, UpdateFieldRuleRequestActionsItemToJSON } from './UpdateFieldRuleRequestActionsItem.ts';
export interface UpdateFieldRuleRequest {
	name?: string;
	accountSlot?: number | null;
	position?: number;
	enabled?: boolean;
	target?: UpdateFieldRuleRequestTargetEnum;
	targetKey?: string | null;
	conditions?: CreateFieldRuleRequestConditions;
	actions?: Array<UpdateFieldRuleRequestActionsItem>;
	stopAfter?: boolean;
}
export enum UpdateFieldRuleRequestTargetEnum {
	Description = 'description',
	Title = 'title',
	Attribute = 'attribute',
	ItemSpecific = 'item_specific'
}
export function UpdateFieldRuleRequestFromJSON(json: any): UpdateFieldRuleRequest {
	return UpdateFieldRuleRequestFromJSONTyped(json, false);
}
export function UpdateFieldRuleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateFieldRuleRequest {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'accountSlot': json['accountSlot'] ?? undefined,
		'position': json['position'] ?? undefined,
		'enabled': json['enabled'] ?? undefined,
		'target': json['target'] ?? undefined,
		'targetKey': json['targetKey'] ?? undefined,
		'conditions': !exists(json, 'conditions') ? undefined : CreateFieldRuleRequestConditionsFromJSON(json['conditions']),
		'actions': !exists(json, 'actions') ? undefined : ((json['actions'] as Array<any>).map(UpdateFieldRuleRequestActionsItemFromJSON)),
		'stopAfter': json['stopAfter'] ?? undefined,
	};
}
export function UpdateFieldRuleRequestToJSON(value?: UpdateFieldRuleRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'accountSlot': value.accountSlot,
		'position': value.position,
		'enabled': value.enabled,
		'target': value.target,
		'targetKey': value.targetKey,
		'conditions': CreateFieldRuleRequestConditionsToJSON(value.conditions),
		'actions': value.actions === undefined ? undefined : ((value.actions as Array<any>).map(UpdateFieldRuleRequestActionsItemToJSON)),
		'stopAfter': value.stopAfter,
	};
}
