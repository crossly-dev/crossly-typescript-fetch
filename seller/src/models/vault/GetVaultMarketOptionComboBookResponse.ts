import { GetVaultMarketOptionComboBookResponseTrades, GetVaultMarketOptionComboBookResponseTradesFromJSON, GetVaultMarketOptionComboBookResponseTradesToJSON } from './GetVaultMarketOptionComboBookResponseTrades.ts';
import { GetVaultMarketOptionContractBookResponseBids, GetVaultMarketOptionContractBookResponseBidsFromJSON, GetVaultMarketOptionContractBookResponseBidsToJSON } from './GetVaultMarketOptionContractBookResponseBids.ts';
export interface GetVaultMarketOptionComboBookResponse {
	comboKey: string;
	bids: Array<GetVaultMarketOptionContractBookResponseBids>;
	asks: Array<GetVaultMarketOptionContractBookResponseBids>;
	bestBidCents: number;
	bestAskCents: number;
	trades: Array<GetVaultMarketOptionComboBookResponseTrades>;
}
export function GetVaultMarketOptionComboBookResponseFromJSON(json: any): GetVaultMarketOptionComboBookResponse {
	return GetVaultMarketOptionComboBookResponseFromJSONTyped(json, false);
}
export function GetVaultMarketOptionComboBookResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionComboBookResponse {
	if (json == null) return json;
	return {
		'comboKey': json['comboKey'],
		'bids': ((json['bids'] as Array<any>).map(GetVaultMarketOptionContractBookResponseBidsFromJSON)),
		'asks': ((json['asks'] as Array<any>).map(GetVaultMarketOptionContractBookResponseBidsFromJSON)),
		'bestBidCents': json['bestBidCents'],
		'bestAskCents': json['bestAskCents'],
		'trades': ((json['trades'] as Array<any>).map(GetVaultMarketOptionComboBookResponseTradesFromJSON)),
	};
}
export function GetVaultMarketOptionComboBookResponseToJSON(value?: GetVaultMarketOptionComboBookResponse | null): any {
	if (value == null) return value;
	return {
		'comboKey': value.comboKey,
		'bids': ((value.bids as Array<any>).map(GetVaultMarketOptionContractBookResponseBidsToJSON)),
		'asks': ((value.asks as Array<any>).map(GetVaultMarketOptionContractBookResponseBidsToJSON)),
		'bestBidCents': value.bestBidCents,
		'bestAskCents': value.bestAskCents,
		'trades': ((value.trades as Array<any>).map(GetVaultMarketOptionComboBookResponseTradesToJSON)),
	};
}
