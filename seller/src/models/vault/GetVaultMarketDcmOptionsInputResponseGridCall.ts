export interface GetVaultMarketDcmOptionsInputResponseGridCall {
	price: number;
	delta: number;
	gamma: number;
	/** Per 1 volatility point (1%). */
	vega: number;
	/** Per calendar day. */
	theta: number;
}
export function GetVaultMarketDcmOptionsInputResponseGridCallFromJSON(json: any): GetVaultMarketDcmOptionsInputResponseGridCall {
	return GetVaultMarketDcmOptionsInputResponseGridCallFromJSONTyped(json, false);
}
export function GetVaultMarketDcmOptionsInputResponseGridCallFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketDcmOptionsInputResponseGridCall {
	if (json == null) return json;
	return {
		'price': json['price'],
		'delta': json['delta'],
		'gamma': json['gamma'],
		'vega': json['vega'],
		'theta': json['theta'],
	};
}
export function GetVaultMarketDcmOptionsInputResponseGridCallToJSON(value?: GetVaultMarketDcmOptionsInputResponseGridCall | null): any {
	if (value == null) return value;
	return {
		'price': value.price,
		'delta': value.delta,
		'gamma': value.gamma,
		'vega': value.vega,
		'theta': value.theta,
	};
}
