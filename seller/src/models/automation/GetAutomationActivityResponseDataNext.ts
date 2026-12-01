import { GetAutomationActivityResponseDataNextItems, GetAutomationActivityResponseDataNextItemsFromJSON, GetAutomationActivityResponseDataNextItemsToJSON } from './GetAutomationActivityResponseDataNextItems.ts';
export interface GetAutomationActivityResponseDataNext {
	items: Array<GetAutomationActivityResponseDataNextItems>;
}
export function GetAutomationActivityResponseDataNextFromJSON(json: any): GetAutomationActivityResponseDataNext {
	return GetAutomationActivityResponseDataNextFromJSONTyped(json, false);
}
export function GetAutomationActivityResponseDataNextFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAutomationActivityResponseDataNext {
	if (json == null) return json;
	return {
		'items': ((json['items'] as Array<any>).map(GetAutomationActivityResponseDataNextItemsFromJSON)),
	};
}
export function GetAutomationActivityResponseDataNextToJSON(value?: GetAutomationActivityResponseDataNext | null): any {
	if (value == null) return value;
	return {
		'items': ((value.items as Array<any>).map(GetAutomationActivityResponseDataNextItemsToJSON)),
	};
}
