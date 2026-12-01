export interface GetVaultMarketTcaByOrderIdResponseArrival {
	markCents?: number | null;
	markQuality?: string | null;
	source: string;
	bidCents?: number | null;
	askCents?: number | null;
	midCents?: number | null;
}
export function GetVaultMarketTcaByOrderIdResponseArrivalFromJSON(json: any): GetVaultMarketTcaByOrderIdResponseArrival {
	return GetVaultMarketTcaByOrderIdResponseArrivalFromJSONTyped(json, false);
}
export function GetVaultMarketTcaByOrderIdResponseArrivalFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTcaByOrderIdResponseArrival {
	if (json == null) return json;
	return {
		'markCents': json['markCents'] ?? undefined,
		'markQuality': json['markQuality'] ?? undefined,
		'source': json['source'],
		'bidCents': json['bidCents'] ?? undefined,
		'askCents': json['askCents'] ?? undefined,
		'midCents': json['midCents'] ?? undefined,
	};
}
export function GetVaultMarketTcaByOrderIdResponseArrivalToJSON(value?: GetVaultMarketTcaByOrderIdResponseArrival | null): any {
	if (value == null) return value;
	return {
		'markCents': value.markCents,
		'markQuality': value.markQuality,
		'source': value.source,
		'bidCents': value.bidCents,
		'askCents': value.askCents,
		'midCents': value.midCents,
	};
}
