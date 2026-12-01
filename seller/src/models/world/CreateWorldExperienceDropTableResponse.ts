import { ListWorldExperienceDropTablesItem, ListWorldExperienceDropTablesItemFromJSON, ListWorldExperienceDropTablesItemToJSON } from './ListWorldExperienceDropTablesItem.ts';
export interface CreateWorldExperienceDropTableResponse {
	data: ListWorldExperienceDropTablesItem;
}
export function CreateWorldExperienceDropTableResponseFromJSON(json: any): CreateWorldExperienceDropTableResponse {
	return CreateWorldExperienceDropTableResponseFromJSONTyped(json, false);
}
export function CreateWorldExperienceDropTableResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceDropTableResponse {
	if (json == null) return json;
	return {
		'data': ListWorldExperienceDropTablesItemFromJSON(json['data']),
	};
}
export function CreateWorldExperienceDropTableResponseToJSON(value?: CreateWorldExperienceDropTableResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListWorldExperienceDropTablesItemToJSON(value.data),
	};
}
