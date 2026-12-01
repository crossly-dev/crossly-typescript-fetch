export interface GetBuyerLoyaltyRewardResponseDataItems {
	id: string;
	perkType: string;
	label: string;
	pointsCost: number;
	left?: number | null;
	canRedeem: boolean;
	why?: string | null;
}
export function GetBuyerLoyaltyRewardResponseDataItemsFromJSON(json: any): GetBuyerLoyaltyRewardResponseDataItems {
	return GetBuyerLoyaltyRewardResponseDataItemsFromJSONTyped(json, false);
}
export function GetBuyerLoyaltyRewardResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerLoyaltyRewardResponseDataItems {
	if (json == null) return json;
	return {
		'id': json['id'],
		'perkType': json['perkType'],
		'label': json['label'],
		'pointsCost': json['pointsCost'],
		'left': json['left'] ?? undefined,
		'canRedeem': json['canRedeem'],
		'why': json['why'] ?? undefined,
	};
}
export function GetBuyerLoyaltyRewardResponseDataItemsToJSON(value?: GetBuyerLoyaltyRewardResponseDataItems | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'perkType': value.perkType,
		'label': value.label,
		'pointsCost': value.pointsCost,
		'left': value.left,
		'canRedeem': value.canRedeem,
		'why': value.why,
	};
}
