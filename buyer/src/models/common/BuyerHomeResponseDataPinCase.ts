export interface BuyerHomeResponseDataPinCase {
	pin: string;
	colour: string;
	rarityPct: number;
}
export function BuyerHomeResponseDataPinCaseFromJSON(json: any): BuyerHomeResponseDataPinCase {
	return BuyerHomeResponseDataPinCaseFromJSONTyped(json, false);
}
export function BuyerHomeResponseDataPinCaseFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerHomeResponseDataPinCase {
	if (json == null) return json;
	return {
		'pin': json['pin'],
		'colour': json['colour'],
		'rarityPct': json['rarityPct'],
	};
}
export function BuyerHomeResponseDataPinCaseToJSON(value?: BuyerHomeResponseDataPinCase | null): any {
	if (value == null) return value;
	return {
		'pin': value.pin,
		'colour': value.colour,
		'rarityPct': value.rarityPct,
	};
}
