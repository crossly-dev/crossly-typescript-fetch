import { CreateMileageFromSourcingResponseSuggestions, CreateMileageFromSourcingResponseSuggestionsFromJSON, CreateMileageFromSourcingResponseSuggestionsToJSON } from './CreateMileageFromSourcingResponseSuggestions.ts';
export interface CreateMileageFromSourcingResponse {
	suggestions: Array<CreateMileageFromSourcingResponseSuggestions>;
}
export function CreateMileageFromSourcingResponseFromJSON(json: any): CreateMileageFromSourcingResponse {
	return CreateMileageFromSourcingResponseFromJSONTyped(json, false);
}
export function CreateMileageFromSourcingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMileageFromSourcingResponse {
	if (json == null) return json;
	return {
		'suggestions': ((json['suggestions'] as Array<any>).map(CreateMileageFromSourcingResponseSuggestionsFromJSON)),
	};
}
export function CreateMileageFromSourcingResponseToJSON(value?: CreateMileageFromSourcingResponse | null): any {
	if (value == null) return value;
	return {
		'suggestions': ((value.suggestions as Array<any>).map(CreateMileageFromSourcingResponseSuggestionsToJSON)),
	};
}
