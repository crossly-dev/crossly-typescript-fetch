import { ListConnectionEmailItem, ListConnectionEmailItemFromJSON, ListConnectionEmailItemToJSON } from './ListConnectionEmailItem.ts';
export interface UpdateConnectionEmailResponse {
	data: ListConnectionEmailItem;
}
export function UpdateConnectionEmailResponseFromJSON(json: any): UpdateConnectionEmailResponse {
	return UpdateConnectionEmailResponseFromJSONTyped(json, false);
}
export function UpdateConnectionEmailResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateConnectionEmailResponse {
	if (json == null) return json;
	return {
		'data': ListConnectionEmailItemFromJSON(json['data']),
	};
}
export function UpdateConnectionEmailResponseToJSON(value?: UpdateConnectionEmailResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListConnectionEmailItemToJSON(value.data),
	};
}
