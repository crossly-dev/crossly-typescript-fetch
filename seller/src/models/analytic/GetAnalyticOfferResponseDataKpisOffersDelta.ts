export interface GetAnalyticOfferResponseDataKpisOffersDelta {
	state: GetAnalyticOfferResponseDataKpisOffersDeltaStateEnum;
	pct?: number | null;
	pp?: number | null;
	prev?: number | null;
	good?: boolean | null;
}
export enum GetAnalyticOfferResponseDataKpisOffersDeltaStateEnum {
	Flat = 'flat',
	None = 'none',
	Up = 'up',
	Down = 'down',
	New = 'new',
	Insufficient = 'insufficient'
}
export function GetAnalyticOfferResponseDataKpisOffersDeltaFromJSON(json: any): GetAnalyticOfferResponseDataKpisOffersDelta {
	return GetAnalyticOfferResponseDataKpisOffersDeltaFromJSONTyped(json, false);
}
export function GetAnalyticOfferResponseDataKpisOffersDeltaFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticOfferResponseDataKpisOffersDelta {
	if (json == null) return json;
	return {
		'state': json['state'],
		'pct': json['pct'] ?? undefined,
		'pp': json['pp'] ?? undefined,
		'prev': json['prev'] ?? undefined,
		'good': json['good'] ?? undefined,
	};
}
export function GetAnalyticOfferResponseDataKpisOffersDeltaToJSON(value?: GetAnalyticOfferResponseDataKpisOffersDelta | null): any {
	if (value == null) return value;
	return {
		'state': value.state,
		'pct': value.pct,
		'pp': value.pp,
		'prev': value.prev,
		'good': value.good,
	};
}
