import { ListWorldCollaborationsItem, ListWorldCollaborationsItemFromJSON, ListWorldCollaborationsItemToJSON } from './ListWorldCollaborationsItem.ts';
export interface CreateWorldCollaborationAcceptResponse {
	data: ListWorldCollaborationsItem;
}
export function CreateWorldCollaborationAcceptResponseFromJSON(json: any): CreateWorldCollaborationAcceptResponse {
	return CreateWorldCollaborationAcceptResponseFromJSONTyped(json, false);
}
export function CreateWorldCollaborationAcceptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldCollaborationAcceptResponse {
	if (json == null) return json;
	return {
		'data': ListWorldCollaborationsItemFromJSON(json['data']),
	};
}
export function CreateWorldCollaborationAcceptResponseToJSON(value?: CreateWorldCollaborationAcceptResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListWorldCollaborationsItemToJSON(value.data),
	};
}
