import { ListConnectionEmailItem, ListConnectionEmailItemFromJSON, ListConnectionEmailItemToJSON } from './ListConnectionEmailItem.ts';
export interface CreateConnectionEmailImapResponse {
	data: ListConnectionEmailItem;
	success: boolean;
	id: string;
}
export function CreateConnectionEmailImapResponseFromJSON(json: any): CreateConnectionEmailImapResponse {
	return CreateConnectionEmailImapResponseFromJSONTyped(json, false);
}
export function CreateConnectionEmailImapResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateConnectionEmailImapResponse {
	if (json == null) return json;
	return {
		'data': ListConnectionEmailItemFromJSON(json['data']),
		'success': json['success'],
		'id': json['id'],
	};
}
export function CreateConnectionEmailImapResponseToJSON(value?: CreateConnectionEmailImapResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListConnectionEmailItemToJSON(value.data),
		'success': value.success,
		'id': value.id,
	};
}
