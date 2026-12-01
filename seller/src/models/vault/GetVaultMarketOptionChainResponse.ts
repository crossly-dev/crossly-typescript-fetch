import { GetVaultMarketOptionChainResponseExpiries, GetVaultMarketOptionChainResponseExpiriesFromJSON, GetVaultMarketOptionChainResponseExpiriesToJSON } from './GetVaultMarketOptionChainResponseExpiries.ts';
import { GetVaultMarketOptionChainResponseRows, GetVaultMarketOptionChainResponseRowsFromJSON, GetVaultMarketOptionChainResponseRowsToJSON } from './GetVaultMarketOptionChainResponseRows.ts';
import { GetVaultMarketOptionChainResponseSeries, GetVaultMarketOptionChainResponseSeriesFromJSON, GetVaultMarketOptionChainResponseSeriesToJSON } from './GetVaultMarketOptionChainResponseSeries.ts';
import { GetVaultMarketOptionChainResponseUnderlying, GetVaultMarketOptionChainResponseUnderlyingFromJSON, GetVaultMarketOptionChainResponseUnderlyingToJSON } from './GetVaultMarketOptionChainResponseUnderlying.ts';
import { GetVaultMarketOptionChainResponseVenue, GetVaultMarketOptionChainResponseVenueFromJSON, GetVaultMarketOptionChainResponseVenueToJSON } from './GetVaultMarketOptionChainResponseVenue.ts';
export interface GetVaultMarketOptionChainResponse {
	underlying: GetVaultMarketOptionChainResponseUnderlying;
	series: GetVaultMarketOptionChainResponseSeries;
	venue: GetVaultMarketOptionChainResponseVenue;
	rate: number;
	expiries: Array<GetVaultMarketOptionChainResponseExpiries>;
	expiry: string;
	rows: Array<GetVaultMarketOptionChainResponseRows>;
	ivLabel: string;
}
export function GetVaultMarketOptionChainResponseFromJSON(json: any): GetVaultMarketOptionChainResponse {
	return GetVaultMarketOptionChainResponseFromJSONTyped(json, false);
}
export function GetVaultMarketOptionChainResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionChainResponse {
	if (json == null) return json;
	return {
		'underlying': GetVaultMarketOptionChainResponseUnderlyingFromJSON(json['underlying']),
		'series': GetVaultMarketOptionChainResponseSeriesFromJSON(json['series']),
		'venue': GetVaultMarketOptionChainResponseVenueFromJSON(json['venue']),
		'rate': json['rate'],
		'expiries': ((json['expiries'] as Array<any>).map(GetVaultMarketOptionChainResponseExpiriesFromJSON)),
		'expiry': json['expiry'],
		'rows': ((json['rows'] as Array<any>).map(GetVaultMarketOptionChainResponseRowsFromJSON)),
		'ivLabel': json['ivLabel'],
	};
}
export function GetVaultMarketOptionChainResponseToJSON(value?: GetVaultMarketOptionChainResponse | null): any {
	if (value == null) return value;
	return {
		'underlying': GetVaultMarketOptionChainResponseUnderlyingToJSON(value.underlying),
		'series': GetVaultMarketOptionChainResponseSeriesToJSON(value.series),
		'venue': GetVaultMarketOptionChainResponseVenueToJSON(value.venue),
		'rate': value.rate,
		'expiries': ((value.expiries as Array<any>).map(GetVaultMarketOptionChainResponseExpiriesToJSON)),
		'expiry': value.expiry,
		'rows': ((value.rows as Array<any>).map(GetVaultMarketOptionChainResponseRowsToJSON)),
		'ivLabel': value.ivLabel,
	};
}
