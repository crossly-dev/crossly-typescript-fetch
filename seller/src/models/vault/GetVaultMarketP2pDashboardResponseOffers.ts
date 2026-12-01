export interface GetVaultMarketP2pDashboardResponseOffers {
	open: number;
	loansLeft: number;
	cashOfferedCents: number;
}
export function GetVaultMarketP2pDashboardResponseOffersFromJSON(json: any): GetVaultMarketP2pDashboardResponseOffers {
	return GetVaultMarketP2pDashboardResponseOffersFromJSONTyped(json, false);
}
export function GetVaultMarketP2pDashboardResponseOffersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketP2pDashboardResponseOffers {
	if (json == null) return json;
	return {
		'open': json['open'],
		'loansLeft': json['loansLeft'],
		'cashOfferedCents': json['cashOfferedCents'],
	};
}
export function GetVaultMarketP2pDashboardResponseOffersToJSON(value?: GetVaultMarketP2pDashboardResponseOffers | null): any {
	if (value == null) return value;
	return {
		'open': value.open,
		'loansLeft': value.loansLeft,
		'cashOfferedCents': value.cashOfferedCents,
	};
}
