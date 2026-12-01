import { GetBuyerVaultMarketOptionChainResponseExpiries, GetBuyerVaultMarketOptionChainResponseExpiriesFromJSON, GetBuyerVaultMarketOptionChainResponseExpiriesToJSON } from './GetBuyerVaultMarketOptionChainResponseExpiries.ts';
import { GetBuyerVaultMarketOptionChainResponseRows, GetBuyerVaultMarketOptionChainResponseRowsFromJSON, GetBuyerVaultMarketOptionChainResponseRowsToJSON } from './GetBuyerVaultMarketOptionChainResponseRows.ts';
import { GetBuyerVaultMarketOptionChainResponseSeries, GetBuyerVaultMarketOptionChainResponseSeriesFromJSON, GetBuyerVaultMarketOptionChainResponseSeriesToJSON } from './GetBuyerVaultMarketOptionChainResponseSeries.ts';
import { GetBuyerVaultMarketOptionChainResponseUnderlying, GetBuyerVaultMarketOptionChainResponseUnderlyingFromJSON, GetBuyerVaultMarketOptionChainResponseUnderlyingToJSON } from './GetBuyerVaultMarketOptionChainResponseUnderlying.ts';
import { GetBuyerVaultMarketOptionChainResponseVenue, GetBuyerVaultMarketOptionChainResponseVenueFromJSON, GetBuyerVaultMarketOptionChainResponseVenueToJSON } from './GetBuyerVaultMarketOptionChainResponseVenue.ts';
export interface GetBuyerVaultMarketOptionChainResponse {
	underlying: GetBuyerVaultMarketOptionChainResponseUnderlying;
	series: GetBuyerVaultMarketOptionChainResponseSeries;
	venue: GetBuyerVaultMarketOptionChainResponseVenue;
	rate: number;
	expiries: Array<GetBuyerVaultMarketOptionChainResponseExpiries>;
	expiry: string;
	rows: Array<GetBuyerVaultMarketOptionChainResponseRows>;
	ivLabel: string;
}
export function GetBuyerVaultMarketOptionChainResponseFromJSON(json: any): GetBuyerVaultMarketOptionChainResponse {
	return GetBuyerVaultMarketOptionChainResponseFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketOptionChainResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionChainResponse {
	if (json == null) return json;
	return {
		'underlying': GetBuyerVaultMarketOptionChainResponseUnderlyingFromJSON(json['underlying']),
		'series': GetBuyerVaultMarketOptionChainResponseSeriesFromJSON(json['series']),
		'venue': GetBuyerVaultMarketOptionChainResponseVenueFromJSON(json['venue']),
		'rate': json['rate'],
		'expiries': ((json['expiries'] as Array<any>).map(GetBuyerVaultMarketOptionChainResponseExpiriesFromJSON)),
		'expiry': json['expiry'],
		'rows': ((json['rows'] as Array<any>).map(GetBuyerVaultMarketOptionChainResponseRowsFromJSON)),
		'ivLabel': json['ivLabel'],
	};
}
export function GetBuyerVaultMarketOptionChainResponseToJSON(value?: GetBuyerVaultMarketOptionChainResponse | null): any {
	if (value == null) return value;
	return {
		'underlying': GetBuyerVaultMarketOptionChainResponseUnderlyingToJSON(value.underlying),
		'series': GetBuyerVaultMarketOptionChainResponseSeriesToJSON(value.series),
		'venue': GetBuyerVaultMarketOptionChainResponseVenueToJSON(value.venue),
		'rate': value.rate,
		'expiries': ((value.expiries as Array<any>).map(GetBuyerVaultMarketOptionChainResponseExpiriesToJSON)),
		'expiry': value.expiry,
		'rows': ((value.rows as Array<any>).map(GetBuyerVaultMarketOptionChainResponseRowsToJSON)),
		'ivLabel': value.ivLabel,
	};
}
