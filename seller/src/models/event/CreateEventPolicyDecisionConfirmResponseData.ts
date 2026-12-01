import { ListEventPolicyDecisionsItem, ListEventPolicyDecisionsItemFromJSON, ListEventPolicyDecisionsItemToJSON } from './ListEventPolicyDecisionsItem.ts';
export interface CreateEventPolicyDecisionConfirmResponseData {
	decision: ListEventPolicyDecisionsItem;
}
export function CreateEventPolicyDecisionConfirmResponseDataFromJSON(json: any): CreateEventPolicyDecisionConfirmResponseData {
	return CreateEventPolicyDecisionConfirmResponseDataFromJSONTyped(json, false);
}
export function CreateEventPolicyDecisionConfirmResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateEventPolicyDecisionConfirmResponseData {
	if (json == null) return json;
	return {
		'decision': ListEventPolicyDecisionsItemFromJSON(json['decision']),
	};
}
export function CreateEventPolicyDecisionConfirmResponseDataToJSON(value?: CreateEventPolicyDecisionConfirmResponseData | null): any {
	if (value == null) return value;
	return {
		'decision': ListEventPolicyDecisionsItemToJSON(value.decision),
	};
}
