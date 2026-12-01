/** Or a new item, created when its first units are received. */
export interface CreateRestockOrderRequestLinesNewItem {
	title: string;
	sku?: string | null;
}
export function CreateRestockOrderRequestLinesNewItemFromJSON(json: any): CreateRestockOrderRequestLinesNewItem {
	return CreateRestockOrderRequestLinesNewItemFromJSONTyped(json, false);
}
export function CreateRestockOrderRequestLinesNewItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRestockOrderRequestLinesNewItem {
	if (json == null) return json;
	return {
		'title': json['title'],
		'sku': json['sku'] ?? undefined,
	};
}
export function CreateRestockOrderRequestLinesNewItemToJSON(value?: CreateRestockOrderRequestLinesNewItem | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'sku': value.sku,
	};
}
