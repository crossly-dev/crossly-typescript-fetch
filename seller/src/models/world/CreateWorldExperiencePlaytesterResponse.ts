import { ListWorldExperiencePlaytestersItem, ListWorldExperiencePlaytestersItemFromJSON, ListWorldExperiencePlaytestersItemToJSON } from './ListWorldExperiencePlaytestersItem.ts';
export interface CreateWorldExperiencePlaytesterResponse {
	data: ListWorldExperiencePlaytestersItem;
}
export function CreateWorldExperiencePlaytesterResponseFromJSON(json: any): CreateWorldExperiencePlaytesterResponse {
	return CreateWorldExperiencePlaytesterResponseFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlaytesterResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaytesterResponse {
	if (json == null) return json;
	return {
		'data': ListWorldExperiencePlaytestersItemFromJSON(json['data']),
	};
}
export function CreateWorldExperiencePlaytesterResponseToJSON(value?: CreateWorldExperiencePlaytesterResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListWorldExperiencePlaytestersItemToJSON(value.data),
	};
}
