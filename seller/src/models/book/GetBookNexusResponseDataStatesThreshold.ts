/** Null where there is no general sales tax (DE, MT, NH, OR). */
export interface GetBookNexusResponseDataStatesThreshold {
	/** Gross sales into the state, in cents. */
	salesCents: number;
	/** Separate transaction-count test; null where the state has none. */
	transactions?: number | null;
	/** True where BOTH tests must be met (Connecticut, New York); otherwise either one is enough. */
	requireBoth: boolean;
	/** Alaska: a local-tax (ARSSTC) threshold, not a state sales tax. */
	localOnly?: boolean | null;
}
export function GetBookNexusResponseDataStatesThresholdFromJSON(json: any): GetBookNexusResponseDataStatesThreshold {
	return GetBookNexusResponseDataStatesThresholdFromJSONTyped(json, false);
}
export function GetBookNexusResponseDataStatesThresholdFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookNexusResponseDataStatesThreshold {
	if (json == null) return json;
	return {
		'salesCents': json['salesCents'],
		'transactions': json['transactions'] ?? undefined,
		'requireBoth': json['requireBoth'],
		'localOnly': json['localOnly'] ?? undefined,
	};
}
export function GetBookNexusResponseDataStatesThresholdToJSON(value?: GetBookNexusResponseDataStatesThreshold | null): any {
	if (value == null) return value;
	return {
		'salesCents': value.salesCents,
		'transactions': value.transactions,
		'requireBoth': value.requireBoth,
		'localOnly': value.localOnly,
	};
}
