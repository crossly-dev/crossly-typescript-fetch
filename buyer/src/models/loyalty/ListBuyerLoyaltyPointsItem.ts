export interface ListBuyerLoyaltyPointsItem {
	id: string;
	source: string;
	points: number;
	line: string;
	at: string;
}
export function ListBuyerLoyaltyPointsItemFromJSON(json: any): ListBuyerLoyaltyPointsItem {
	return ListBuyerLoyaltyPointsItemFromJSONTyped(json, false);
}
export function ListBuyerLoyaltyPointsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerLoyaltyPointsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'source': json['source'],
		'points': json['points'],
		'line': json['line'],
		'at': json['at'],
	};
}
export function ListBuyerLoyaltyPointsItemToJSON(value?: ListBuyerLoyaltyPointsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'source': value.source,
		'points': value.points,
		'line': value.line,
		'at': value.at,
	};
}
