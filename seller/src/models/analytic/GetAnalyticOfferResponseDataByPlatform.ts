export interface GetAnalyticOfferResponseDataByPlatform {
	platform: string;
	sent: number;
	/** Median minutes from received to the first answer, over offers that carry both. */
	medianResponseMinutes?: number | null;
	received: number;
	accepted: number;
	declined: number;
	countered: number;
	expired: number;
	open: number;
	/** accepted + declined + countered + expired. */
	decided: number;
	converted: number;
	acceptRate?: number | null;
	convertRate?: number | null;
	avgPctOfAsk?: number | null;
	grossCents: number;
	netProfitCents: number;
	discountGivenCents: number;
}
export function GetAnalyticOfferResponseDataByPlatformFromJSON(json: any): GetAnalyticOfferResponseDataByPlatform {
	return GetAnalyticOfferResponseDataByPlatformFromJSONTyped(json, false);
}
export function GetAnalyticOfferResponseDataByPlatformFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticOfferResponseDataByPlatform {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'sent': json['sent'],
		'medianResponseMinutes': json['medianResponseMinutes'] ?? undefined,
		'received': json['received'],
		'accepted': json['accepted'],
		'declined': json['declined'],
		'countered': json['countered'],
		'expired': json['expired'],
		'open': json['open'],
		'decided': json['decided'],
		'converted': json['converted'],
		'acceptRate': json['acceptRate'] ?? undefined,
		'convertRate': json['convertRate'] ?? undefined,
		'avgPctOfAsk': json['avgPctOfAsk'] ?? undefined,
		'grossCents': json['grossCents'],
		'netProfitCents': json['netProfitCents'],
		'discountGivenCents': json['discountGivenCents'],
	};
}
export function GetAnalyticOfferResponseDataByPlatformToJSON(value?: GetAnalyticOfferResponseDataByPlatform | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'sent': value.sent,
		'medianResponseMinutes': value.medianResponseMinutes,
		'received': value.received,
		'accepted': value.accepted,
		'declined': value.declined,
		'countered': value.countered,
		'expired': value.expired,
		'open': value.open,
		'decided': value.decided,
		'converted': value.converted,
		'acceptRate': value.acceptRate,
		'convertRate': value.convertRate,
		'avgPctOfAsk': value.avgPctOfAsk,
		'grossCents': value.grossCents,
		'netProfitCents': value.netProfitCents,
		'discountGivenCents': value.discountGivenCents,
	};
}
