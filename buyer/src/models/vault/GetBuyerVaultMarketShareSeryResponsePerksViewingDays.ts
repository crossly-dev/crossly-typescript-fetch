export interface GetBuyerVaultMarketShareSeryResponsePerksViewingDays {
	id: string;
	startsAt: string;
	endsAt: string;
	location: string;
	capacity: number;
	guestsAllowed: number;
	placesLeft: number;
	status: GetBuyerVaultMarketShareSeryResponsePerksViewingDaysStatusEnum;
	note?: string | null;
	myBooking?: { [key: string]: any; } | null;
}
export enum GetBuyerVaultMarketShareSeryResponsePerksViewingDaysStatusEnum {
	Cancelled = 'cancelled',
	Open = 'open',
	Closed = 'closed'
}
export function GetBuyerVaultMarketShareSeryResponsePerksViewingDaysFromJSON(json: any): GetBuyerVaultMarketShareSeryResponsePerksViewingDays {
	return GetBuyerVaultMarketShareSeryResponsePerksViewingDaysFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketShareSeryResponsePerksViewingDaysFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareSeryResponsePerksViewingDays {
	if (json == null) return json;
	return {
		'id': json['id'],
		'startsAt': json['startsAt'],
		'endsAt': json['endsAt'],
		'location': json['location'],
		'capacity': json['capacity'],
		'guestsAllowed': json['guestsAllowed'],
		'placesLeft': json['placesLeft'],
		'status': json['status'],
		'note': json['note'] ?? undefined,
		'myBooking': json['myBooking'] ?? undefined,
	};
}
export function GetBuyerVaultMarketShareSeryResponsePerksViewingDaysToJSON(value?: GetBuyerVaultMarketShareSeryResponsePerksViewingDays | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'startsAt': value.startsAt,
		'endsAt': value.endsAt,
		'location': value.location,
		'capacity': value.capacity,
		'guestsAllowed': value.guestsAllowed,
		'placesLeft': value.placesLeft,
		'status': value.status,
		'note': value.note,
		'myBooking': value.myBooking,
	};
}
