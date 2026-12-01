import { ListPrintMailJobsItem, ListPrintMailJobsItemFromJSON, ListPrintMailJobsItemToJSON } from './ListPrintMailJobsItem.ts';
export interface CreatePrintMailJobConfirmResponse {
	data: ListPrintMailJobsItem;
}
export function CreatePrintMailJobConfirmResponseFromJSON(json: any): CreatePrintMailJobConfirmResponse {
	return CreatePrintMailJobConfirmResponseFromJSONTyped(json, false);
}
export function CreatePrintMailJobConfirmResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePrintMailJobConfirmResponse {
	if (json == null) return json;
	return {
		'data': ListPrintMailJobsItemFromJSON(json['data']),
	};
}
export function CreatePrintMailJobConfirmResponseToJSON(value?: CreatePrintMailJobConfirmResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListPrintMailJobsItemToJSON(value.data),
	};
}
