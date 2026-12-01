export interface CreateStallBookResponseBookingStats {
	visits: number;
	offers: number;
}
export function CreateStallBookResponseBookingStatsFromJSON(json: any): CreateStallBookResponseBookingStats {
	return CreateStallBookResponseBookingStatsFromJSONTyped(json, false);
}
export function CreateStallBookResponseBookingStatsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStallBookResponseBookingStats {
	if (json == null) return json;
	return {
		'visits': json['visits'],
		'offers': json['offers'],
	};
}
export function CreateStallBookResponseBookingStatsToJSON(value?: CreateStallBookResponseBookingStats | null): any {
	if (value == null) return value;
	return {
		'visits': value.visits,
		'offers': value.offers,
	};
}
