export interface ListBuyerTogetherItem {
	code: string;
	name: string;
	endsAt: string;
}
export function ListBuyerTogetherItemFromJSON(json: any): ListBuyerTogetherItem {
	return ListBuyerTogetherItemFromJSONTyped(json, false);
}
export function ListBuyerTogetherItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerTogetherItem {
	if (json == null) return json;
	return {
		'code': json['code'],
		'name': json['name'],
		'endsAt': json['endsAt'],
	};
}
export function ListBuyerTogetherItemToJSON(value?: ListBuyerTogetherItem | null): any {
	if (value == null) return value;
	return {
		'code': value.code,
		'name': value.name,
		'endsAt': value.endsAt,
	};
}
