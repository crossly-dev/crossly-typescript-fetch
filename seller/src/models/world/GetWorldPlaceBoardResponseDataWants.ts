export interface GetWorldPlaceBoardResponseDataWants {
	name: string;
	bidders: number;
	bestBidCents: number;
}
export function GetWorldPlaceBoardResponseDataWantsFromJSON(json: any): GetWorldPlaceBoardResponseDataWants {
	return GetWorldPlaceBoardResponseDataWantsFromJSONTyped(json, false);
}
export function GetWorldPlaceBoardResponseDataWantsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlaceBoardResponseDataWants {
	if (json == null) return json;
	return {
		'name': json['name'],
		'bidders': json['bidders'],
		'bestBidCents': json['bestBidCents'],
	};
}
export function GetWorldPlaceBoardResponseDataWantsToJSON(value?: GetWorldPlaceBoardResponseDataWants | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'bidders': value.bidders,
		'bestBidCents': value.bestBidCents,
	};
}
