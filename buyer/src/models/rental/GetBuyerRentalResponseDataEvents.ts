export interface GetBuyerRentalResponseDataEvents {
	id: string;
	kind: string;
	actor: string;
	data: { [key: string]: any; };
	at: string;
}
export function GetBuyerRentalResponseDataEventsFromJSON(json: any): GetBuyerRentalResponseDataEvents {
	return GetBuyerRentalResponseDataEventsFromJSONTyped(json, false);
}
export function GetBuyerRentalResponseDataEventsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerRentalResponseDataEvents {
	if (json == null) return json;
	return {
		'id': json['id'],
		'kind': json['kind'],
		'actor': json['actor'],
		'data': json['data'],
		'at': json['at'],
	};
}
export function GetBuyerRentalResponseDataEventsToJSON(value?: GetBuyerRentalResponseDataEvents | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'kind': value.kind,
		'actor': value.actor,
		'data': value.data,
		'at': value.at,
	};
}
