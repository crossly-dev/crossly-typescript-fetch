import { CreateVaultMarketSharePaperSeryOrderResponse, CreateVaultMarketSharePaperSeryOrderResponseFromJSON, CreateVaultMarketSharePaperSeryOrderResponseToJSON } from './CreateVaultMarketSharePaperSeryOrderResponse.ts';
import { GetVaultMarketSharePaperResponseHoldings, GetVaultMarketSharePaperResponseHoldingsFromJSON, GetVaultMarketSharePaperResponseHoldingsToJSON } from './GetVaultMarketSharePaperResponseHoldings.ts';
export interface GetVaultMarketSharePaperResponse {
	note: string;
	holdingsValueCents: number;
	startingCents: number;
	holdings: Array<GetVaultMarketSharePaperResponseHoldings>;
	openOrders: Array<CreateVaultMarketSharePaperSeryOrderResponse>;
}
export function GetVaultMarketSharePaperResponseFromJSON(json: any): GetVaultMarketSharePaperResponse {
	return GetVaultMarketSharePaperResponseFromJSONTyped(json, false);
}
export function GetVaultMarketSharePaperResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSharePaperResponse {
	if (json == null) return json;
	return {
		'note': json['note'],
		'holdingsValueCents': json['holdingsValueCents'],
		'startingCents': json['startingCents'],
		'holdings': ((json['holdings'] as Array<any>).map(GetVaultMarketSharePaperResponseHoldingsFromJSON)),
		'openOrders': ((json['openOrders'] as Array<any>).map(CreateVaultMarketSharePaperSeryOrderResponseFromJSON)),
	};
}
export function GetVaultMarketSharePaperResponseToJSON(value?: GetVaultMarketSharePaperResponse | null): any {
	if (value == null) return value;
	return {
		'note': value.note,
		'holdingsValueCents': value.holdingsValueCents,
		'startingCents': value.startingCents,
		'holdings': ((value.holdings as Array<any>).map(GetVaultMarketSharePaperResponseHoldingsToJSON)),
		'openOrders': ((value.openOrders as Array<any>).map(CreateVaultMarketSharePaperSeryOrderResponseToJSON)),
	};
}
