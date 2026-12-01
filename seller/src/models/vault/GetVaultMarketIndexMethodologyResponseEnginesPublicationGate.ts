export interface GetVaultMarketIndexMethodologyResponseEnginesPublicationGate {
	trades: number;
	keys: number;
	counterparties: number;
}
export function GetVaultMarketIndexMethodologyResponseEnginesPublicationGateFromJSON(json: any): GetVaultMarketIndexMethodologyResponseEnginesPublicationGate {
	return GetVaultMarketIndexMethodologyResponseEnginesPublicationGateFromJSONTyped(json, false);
}
export function GetVaultMarketIndexMethodologyResponseEnginesPublicationGateFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexMethodologyResponseEnginesPublicationGate {
	if (json == null) return json;
	return {
		'trades': json['trades'],
		'keys': json['keys'],
		'counterparties': json['counterparties'],
	};
}
export function GetVaultMarketIndexMethodologyResponseEnginesPublicationGateToJSON(value?: GetVaultMarketIndexMethodologyResponseEnginesPublicationGate | null): any {
	if (value == null) return value;
	return {
		'trades': value.trades,
		'keys': value.keys,
		'counterparties': value.counterparties,
	};
}
