export interface ListWorldPlaceRadarItem {
	peerId: string;
	count: number;
	names: Array<string>;
}
export function ListWorldPlaceRadarItemFromJSON(json: any): ListWorldPlaceRadarItem {
	return ListWorldPlaceRadarItemFromJSONTyped(json, false);
}
export function ListWorldPlaceRadarItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldPlaceRadarItem {
	if (json == null) return json;
	return {
		'peerId': json['peerId'],
		'count': json['count'],
		'names': json['names'],
	};
}
export function ListWorldPlaceRadarItemToJSON(value?: ListWorldPlaceRadarItem | null): any {
	if (value == null) return value;
	return {
		'peerId': value.peerId,
		'count': value.count,
		'names': value.names,
	};
}
