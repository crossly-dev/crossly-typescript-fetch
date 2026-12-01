import { ListRepricingAssignmentsItem, ListRepricingAssignmentsItemFromJSON, ListRepricingAssignmentsItemToJSON } from './ListRepricingAssignmentsItem.ts';
export interface CreateRepricingAssignmentResponse {
	data: ListRepricingAssignmentsItem;
}
export function CreateRepricingAssignmentResponseFromJSON(json: any): CreateRepricingAssignmentResponse {
	return CreateRepricingAssignmentResponseFromJSONTyped(json, false);
}
export function CreateRepricingAssignmentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRepricingAssignmentResponse {
	if (json == null) return json;
	return {
		'data': ListRepricingAssignmentsItemFromJSON(json['data']),
	};
}
export function CreateRepricingAssignmentResponseToJSON(value?: CreateRepricingAssignmentResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListRepricingAssignmentsItemToJSON(value.data),
	};
}
