import { exists } from '../../runtime.ts';
import { CreateFieldRuleRequestConditionsItems, CreateFieldRuleRequestConditionsItemsFromJSON, CreateFieldRuleRequestConditionsItemsToJSON } from './CreateFieldRuleRequestConditionsItems.ts';
export interface CreateFieldRuleRequestConditions {
	match?: CreateFieldRuleRequestConditionsMatchEnum;
	items?: Array<CreateFieldRuleRequestConditionsItems>;
}
export enum CreateFieldRuleRequestConditionsMatchEnum {
	All = 'all',
	Any = 'any'
}
export function CreateFieldRuleRequestConditionsFromJSON(json: any): CreateFieldRuleRequestConditions {
	return CreateFieldRuleRequestConditionsFromJSONTyped(json, false);
}
export function CreateFieldRuleRequestConditionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFieldRuleRequestConditions {
	if (json == null) return json;
	return {
		'match': json['match'] ?? undefined,
		'items': !exists(json, 'items') ? undefined : ((json['items'] as Array<any>).map(CreateFieldRuleRequestConditionsItemsFromJSON)),
	};
}
export function CreateFieldRuleRequestConditionsToJSON(value?: CreateFieldRuleRequestConditions | null): any {
	if (value == null) return value;
	return {
		'match': value.match,
		'items': value.items === undefined ? undefined : ((value.items as Array<any>).map(CreateFieldRuleRequestConditionsItemsToJSON)),
	};
}
