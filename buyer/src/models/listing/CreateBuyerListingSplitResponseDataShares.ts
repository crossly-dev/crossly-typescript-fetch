export interface CreateBuyerListingSplitResponseDataShares {
	token: string;
	shareCents: number;
	position: number;
}
export function CreateBuyerListingSplitResponseDataSharesFromJSON(json: any): CreateBuyerListingSplitResponseDataShares {
	return CreateBuyerListingSplitResponseDataSharesFromJSONTyped(json, false);
}
export function CreateBuyerListingSplitResponseDataSharesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerListingSplitResponseDataShares {
	if (json == null) return json;
	return {
		'token': json['token'],
		'shareCents': json['shareCents'],
		'position': json['position'],
	};
}
export function CreateBuyerListingSplitResponseDataSharesToJSON(value?: CreateBuyerListingSplitResponseDataShares | null): any {
	if (value == null) return value;
	return {
		'token': value.token,
		'shareCents': value.shareCents,
		'position': value.position,
	};
}
