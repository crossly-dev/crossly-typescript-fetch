import { GetVaultMarketFeeQuoteResponseMaker, GetVaultMarketFeeQuoteResponseMakerFromJSON, GetVaultMarketFeeQuoteResponseMakerToJSON } from './GetVaultMarketFeeQuoteResponseMaker.ts';
import { GetVaultMarketFeeQuoteResponsePrograms, GetVaultMarketFeeQuoteResponseProgramsFromJSON, GetVaultMarketFeeQuoteResponseProgramsToJSON } from './GetVaultMarketFeeQuoteResponsePrograms.ts';
export interface GetVaultMarketFeeQuoteResponse {
	bookKey: string;
	side: GetVaultMarketFeeQuoteResponseSideEnum;
	priceCents: number;
	quantity: number;
	maker: GetVaultMarketFeeQuoteResponseMaker;
	taker: GetVaultMarketFeeQuoteResponseMaker;
	floorBps: number;
	/** True for a buyer: the fee is added to the price. A seller's comes out of the proceeds. */
	paidOnTop: boolean;
	programs: GetVaultMarketFeeQuoteResponsePrograms;
}
export enum GetVaultMarketFeeQuoteResponseSideEnum {
	Buy = 'buy',
	Sell = 'sell'
}
export function GetVaultMarketFeeQuoteResponseFromJSON(json: any): GetVaultMarketFeeQuoteResponse {
	return GetVaultMarketFeeQuoteResponseFromJSONTyped(json, false);
}
export function GetVaultMarketFeeQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketFeeQuoteResponse {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'side': json['side'],
		'priceCents': json['priceCents'],
		'quantity': json['quantity'],
		'maker': GetVaultMarketFeeQuoteResponseMakerFromJSON(json['maker']),
		'taker': GetVaultMarketFeeQuoteResponseMakerFromJSON(json['taker']),
		'floorBps': json['floorBps'],
		'paidOnTop': json['paidOnTop'],
		'programs': GetVaultMarketFeeQuoteResponseProgramsFromJSON(json['programs']),
	};
}
export function GetVaultMarketFeeQuoteResponseToJSON(value?: GetVaultMarketFeeQuoteResponse | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'side': value.side,
		'priceCents': value.priceCents,
		'quantity': value.quantity,
		'maker': GetVaultMarketFeeQuoteResponseMakerToJSON(value.maker),
		'taker': GetVaultMarketFeeQuoteResponseMakerToJSON(value.taker),
		'floorBps': value.floorBps,
		'paidOnTop': value.paidOnTop,
		'programs': GetVaultMarketFeeQuoteResponseProgramsToJSON(value.programs),
	};
}
