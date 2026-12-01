import { ListWorldContestsItem, ListWorldContestsItemFromJSON, ListWorldContestsItemToJSON } from './ListWorldContestsItem.ts';
export interface CreateWorldContestResponse {
	data: ListWorldContestsItem;
}
export function CreateWorldContestResponseFromJSON(json: any): CreateWorldContestResponse {
	return CreateWorldContestResponseFromJSONTyped(json, false);
}
export function CreateWorldContestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldContestResponse {
	if (json == null) return json;
	return {
		'data': ListWorldContestsItemFromJSON(json['data']),
	};
}
export function CreateWorldContestResponseToJSON(value?: CreateWorldContestResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListWorldContestsItemToJSON(value.data),
	};
}
