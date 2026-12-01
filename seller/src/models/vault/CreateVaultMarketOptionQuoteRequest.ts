export interface CreateVaultMarketOptionQuoteRequest {
	contractId: string;
	side: CreateVaultMarketOptionQuoteRequestSideEnum;
	quantity: number;
	quoteMode?: CreateVaultMarketOptionQuoteRequestQuoteModeEnum;
	priceCents?: number;
	iv?: number;
	subaccountId?: string | null;
}
export enum CreateVaultMarketOptionQuoteRequestSideEnum {
	Buy = 'buy',
	Sell = 'sell'
}/**
*/
export enum CreateVaultMarketOptionQuoteRequestQuoteModeEnum {
	Price = 'price',
	Iv = 'iv'
}
export function CreateVaultMarketOptionQuoteRequestFromJSON(json: any): CreateVaultMarketOptionQuoteRequest {
	return CreateVaultMarketOptionQuoteRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketOptionQuoteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionQuoteRequest {
	if (json == null) return json;
	return {
		'contractId': json['contractId'],
		'side': json['side'],
		'quantity': json['quantity'],
		'quoteMode': json['quoteMode'] ?? undefined,
		'priceCents': json['priceCents'] ?? undefined,
		'iv': json['iv'] ?? undefined,
		'subaccountId': json['subaccountId'] ?? undefined,
	};
}
export function CreateVaultMarketOptionQuoteRequestToJSON(value?: CreateVaultMarketOptionQuoteRequest | null): any {
	if (value == null) return value;
	return {
		'contractId': value.contractId,
		'side': value.side,
		'quantity': value.quantity,
		'quoteMode': value.quoteMode,
		'priceCents': value.priceCents,
		'iv': value.iv,
		'subaccountId': value.subaccountId,
	};
}
