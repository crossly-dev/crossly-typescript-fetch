import { CreateFieldRuleReorderRequestOrder, CreateFieldRuleReorderRequestOrderFromJSON, CreateFieldRuleReorderRequestOrderToJSON } from './CreateFieldRuleReorderRequestOrder.ts';
export interface CreateFieldRuleReorderRequest {
	order: Array<CreateFieldRuleReorderRequestOrder>;
}
export function CreateFieldRuleReorderRequestFromJSON(json: any): CreateFieldRuleReorderRequest {
	return CreateFieldRuleReorderRequestFromJSONTyped(json, false);
}
export function CreateFieldRuleReorderRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFieldRuleReorderRequest {
	if (json == null) return json;
	return {
		'order': ((json['order'] as Array<any>).map(CreateFieldRuleReorderRequestOrderFromJSON)),
	};
}
export function CreateFieldRuleReorderRequestToJSON(value?: CreateFieldRuleReorderRequest | null): any {
	if (value == null) return value;
	return {
		'order': ((value.order as Array<any>).map(CreateFieldRuleReorderRequestOrderToJSON)),
	};
}
