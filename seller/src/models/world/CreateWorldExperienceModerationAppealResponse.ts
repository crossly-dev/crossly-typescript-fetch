import { ListWorldAppealsItem, ListWorldAppealsItemFromJSON, ListWorldAppealsItemToJSON } from './ListWorldAppealsItem.ts';
export interface CreateWorldExperienceModerationAppealResponse {
	data: ListWorldAppealsItem;
}
export function CreateWorldExperienceModerationAppealResponseFromJSON(json: any): CreateWorldExperienceModerationAppealResponse {
	return CreateWorldExperienceModerationAppealResponseFromJSONTyped(json, false);
}
export function CreateWorldExperienceModerationAppealResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceModerationAppealResponse {
	if (json == null) return json;
	return {
		'data': ListWorldAppealsItemFromJSON(json['data']),
	};
}
export function CreateWorldExperienceModerationAppealResponseToJSON(value?: CreateWorldExperienceModerationAppealResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListWorldAppealsItemToJSON(value.data),
	};
}
