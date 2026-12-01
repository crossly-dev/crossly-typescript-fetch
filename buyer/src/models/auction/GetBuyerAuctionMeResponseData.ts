export interface GetBuyerAuctionMeResponseData {
	bidding: boolean;
	myMaxCents?: number | null;
	leading?: boolean | null;
	won?: boolean | null;
	/** Won, and the charge at close did not go through — call pay. */
	needsPayment?: boolean | null;
}
export function GetBuyerAuctionMeResponseDataFromJSON(json: any): GetBuyerAuctionMeResponseData {
	return GetBuyerAuctionMeResponseDataFromJSONTyped(json, false);
}
export function GetBuyerAuctionMeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerAuctionMeResponseData {
	if (json == null) return json;
	return {
		'bidding': json['bidding'],
		'myMaxCents': json['myMaxCents'] ?? undefined,
		'leading': json['leading'] ?? undefined,
		'won': json['won'] ?? undefined,
		'needsPayment': json['needsPayment'] ?? undefined,
	};
}
export function GetBuyerAuctionMeResponseDataToJSON(value?: GetBuyerAuctionMeResponseData | null): any {
	if (value == null) return value;
	return {
		'bidding': value.bidding,
		'myMaxCents': value.myMaxCents,
		'leading': value.leading,
		'won': value.won,
		'needsPayment': value.needsPayment,
	};
}
