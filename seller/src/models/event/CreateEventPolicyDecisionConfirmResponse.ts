import { CreateEventPolicyDecisionConfirmResponseData, CreateEventPolicyDecisionConfirmResponseDataFromJSON, CreateEventPolicyDecisionConfirmResponseDataToJSON } from './CreateEventPolicyDecisionConfirmResponseData.ts';
export interface CreateEventPolicyDecisionConfirmResponse {
	data: CreateEventPolicyDecisionConfirmResponseData;
}
export function CreateEventPolicyDecisionConfirmResponseFromJSON(json: any): CreateEventPolicyDecisionConfirmResponse {
	return CreateEventPolicyDecisionConfirmResponseFromJSONTyped(json, false);
}
export function CreateEventPolicyDecisionConfirmResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateEventPolicyDecisionConfirmResponse {
	if (json == null) return json;
	return {
		'data': CreateEventPolicyDecisionConfirmResponseDataFromJSON(json['data']),
	};
}
export function CreateEventPolicyDecisionConfirmResponseToJSON(value?: CreateEventPolicyDecisionConfirmResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateEventPolicyDecisionConfirmResponseDataToJSON(value.data),
	};
}
