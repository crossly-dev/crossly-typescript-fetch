export interface ItemOk {
	item: string;
	ok: boolean;
}
export function ItemOkFromJSON(json: any): ItemOk {
	return ItemOkFromJSONTyped(json, false);
}
export function ItemOkFromJSONTyped(json: any, ignoreDiscriminator: boolean): ItemOk {
	if (json == null) return json;
	return {
		'item': json['item'],
		'ok': json['ok'],
	};
}
export function ItemOkToJSON(value?: ItemOk | null): any {
	if (value == null) return value;
	return {
		'item': value.item,
		'ok': value.ok,
	};
}
