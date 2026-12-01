import { CreateListingCheckDuplicateResponseMatches, CreateListingCheckDuplicateResponseMatchesFromJSON, CreateListingCheckDuplicateResponseMatchesToJSON } from './CreateListingCheckDuplicateResponseMatches.ts';
export interface CreateListingCheckDuplicateResponse {
	matches: Array<CreateListingCheckDuplicateResponseMatches>;
}
export function CreateListingCheckDuplicateResponseFromJSON(json: any): CreateListingCheckDuplicateResponse {
	return CreateListingCheckDuplicateResponseFromJSONTyped(json, false);
}
export function CreateListingCheckDuplicateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingCheckDuplicateResponse {
	if (json == null) return json;
	return {
		'matches': ((json['matches'] as Array<any>).map(CreateListingCheckDuplicateResponseMatchesFromJSON)),
	};
}
export function CreateListingCheckDuplicateResponseToJSON(value?: CreateListingCheckDuplicateResponse | null): any {
	if (value == null) return value;
	return {
		'matches': ((value.matches as Array<any>).map(CreateListingCheckDuplicateResponseMatchesToJSON)),
	};
}
