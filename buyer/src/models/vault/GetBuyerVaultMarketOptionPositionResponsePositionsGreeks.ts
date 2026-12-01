export interface GetBuyerVaultMarketOptionPositionResponsePositionsGreeks {
	delta: number;
	gamma: number;
	vegaPerPoint: number;
	thetaPerDay: number;
}
export function GetBuyerVaultMarketOptionPositionResponsePositionsGreeksFromJSON(json: any): GetBuyerVaultMarketOptionPositionResponsePositionsGreeks {
	return GetBuyerVaultMarketOptionPositionResponsePositionsGreeksFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketOptionPositionResponsePositionsGreeksFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionPositionResponsePositionsGreeks {
	if (json == null) return json;
	return {
		'delta': json['delta'],
		'gamma': json['gamma'],
		'vegaPerPoint': json['vegaPerPoint'],
		'thetaPerDay': json['thetaPerDay'],
	};
}
export function GetBuyerVaultMarketOptionPositionResponsePositionsGreeksToJSON(value?: GetBuyerVaultMarketOptionPositionResponsePositionsGreeks | null): any {
	if (value == null) return value;
	return {
		'delta': value.delta,
		'gamma': value.gamma,
		'vegaPerPoint': value.vegaPerPoint,
		'thetaPerDay': value.thetaPerDay,
	};
}
