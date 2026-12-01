import { ListWorldConventionsItem, ListWorldConventionsItemFromJSON, ListWorldConventionsItemToJSON } from './ListWorldConventionsItem.ts';
export interface GetWorldConventionResponse {
	data: ListWorldConventionsItem;
}
export function GetWorldConventionResponseFromJSON(json: any): GetWorldConventionResponse {
	return GetWorldConventionResponseFromJSONTyped(json, false);
}
export function GetWorldConventionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldConventionResponse {
	if (json == null) return json;
	return {
		'data': ListWorldConventionsItemFromJSON(json['data']),
	};
}
export function GetWorldConventionResponseToJSON(value?: GetWorldConventionResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListWorldConventionsItemToJSON(value.data),
	};
}
