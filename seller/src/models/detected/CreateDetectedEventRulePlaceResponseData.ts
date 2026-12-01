import { CreateDetectedEventRulePlaceResponseDataItems, CreateDetectedEventRulePlaceResponseDataItemsFromJSON, CreateDetectedEventRulePlaceResponseDataItemsToJSON } from './CreateDetectedEventRulePlaceResponseDataItems.ts';
import { CreateDetectedEventRuleReorderResponseData, CreateDetectedEventRuleReorderResponseDataFromJSON, CreateDetectedEventRuleReorderResponseDataToJSON } from './CreateDetectedEventRuleReorderResponseData.ts';
export interface CreateDetectedEventRulePlaceResponseData {
	rule: CreateDetectedEventRuleReorderResponseData;
	items: Array<CreateDetectedEventRulePlaceResponseDataItems>;
}
export function CreateDetectedEventRulePlaceResponseDataFromJSON(json: any): CreateDetectedEventRulePlaceResponseData {
	return CreateDetectedEventRulePlaceResponseDataFromJSONTyped(json, false);
}
export function CreateDetectedEventRulePlaceResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventRulePlaceResponseData {
	if (json == null) return json;
	return {
		'rule': CreateDetectedEventRuleReorderResponseDataFromJSON(json['rule']),
		'items': ((json['items'] as Array<any>).map(CreateDetectedEventRulePlaceResponseDataItemsFromJSON)),
	};
}
export function CreateDetectedEventRulePlaceResponseDataToJSON(value?: CreateDetectedEventRulePlaceResponseData | null): any {
	if (value == null) return value;
	return {
		'rule': CreateDetectedEventRuleReorderResponseDataToJSON(value.rule),
		'items': ((value.items as Array<any>).map(CreateDetectedEventRulePlaceResponseDataItemsToJSON)),
	};
}
