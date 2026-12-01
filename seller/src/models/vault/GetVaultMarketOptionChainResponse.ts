import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketOptionChainResponseExpiries,
  GetVaultMarketOptionChainResponseExpiriesFromJSON,
  GetVaultMarketOptionChainResponseExpiriesFromJSONTyped,
  GetVaultMarketOptionChainResponseExpiriesToJSON,
} from './GetVaultMarketOptionChainResponseExpiries.ts';
import {
  GetVaultMarketOptionChainResponseRows,
  GetVaultMarketOptionChainResponseRowsFromJSON,
  GetVaultMarketOptionChainResponseRowsFromJSONTyped,
  GetVaultMarketOptionChainResponseRowsToJSON,
} from './GetVaultMarketOptionChainResponseRows.ts';
import {
  GetVaultMarketOptionChainResponseSeries,
  GetVaultMarketOptionChainResponseSeriesFromJSON,
  GetVaultMarketOptionChainResponseSeriesFromJSONTyped,
  GetVaultMarketOptionChainResponseSeriesToJSON,
} from './GetVaultMarketOptionChainResponseSeries.ts';
import {
  GetVaultMarketOptionChainResponseUnderlying,
  GetVaultMarketOptionChainResponseUnderlyingFromJSON,
  GetVaultMarketOptionChainResponseUnderlyingFromJSONTyped,
  GetVaultMarketOptionChainResponseUnderlyingToJSON,
} from './GetVaultMarketOptionChainResponseUnderlying.ts';
import {
  GetVaultMarketOptionChainResponseVenue,
  GetVaultMarketOptionChainResponseVenueFromJSON,
  GetVaultMarketOptionChainResponseVenueFromJSONTyped,
  GetVaultMarketOptionChainResponseVenueToJSON,
} from './GetVaultMarketOptionChainResponseVenue.ts';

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
  if ((json === undefined) || (json === null)) {
    return json;
  }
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
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

