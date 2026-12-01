import { exists } from '../../runtime.ts';
export interface GetVaultMarketTaxResponseSales {
	vaultItemId: string;
	title?: string | null;
	bookKey?: string | null;
	how: GetVaultMarketTaxResponseSalesHowEnum;
	acquiredAt?: Date | null;
	disposedAt: Date;
	proceedsCents: number;
	/** Cost including grading; null = not known. */
	basisCents?: number | null;
	gainCents?: number | null;
	term?: GetVaultMarketTaxResponseSalesTermEnum;
}
export enum GetVaultMarketTaxResponseSalesHowEnum {
	Buy = 'buy',
	Sell = 'sell',
	Pack = 'pack',
	Donate = 'donate',
	GiftIn = 'gift_in',
	SwapIn = 'swap_in',
	LoanReturn = 'loan_return',
	GradingIn = 'grading_in',
	OtherIn = 'other_in',
	SwapOut = 'swap_out',
	LoanCash = 'loan_cash',
	Buyback = 'buyback',
	GiftOut = 'gift_out',
	LentOut = 'lent_out',
	OtherOut = 'other_out'
}/**
*/
export enum GetVaultMarketTaxResponseSalesTermEnum {
	Short = 'short',
	Long = 'long'
}
export function GetVaultMarketTaxResponseSalesFromJSON(json: any): GetVaultMarketTaxResponseSales {
	return GetVaultMarketTaxResponseSalesFromJSONTyped(json, false);
}
export function GetVaultMarketTaxResponseSalesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTaxResponseSales {
	if (json == null) return json;
	return {
		'vaultItemId': json['vaultItemId'],
		'title': json['title'] ?? undefined,
		'bookKey': json['bookKey'] ?? undefined,
		'how': json['how'],
		'acquiredAt': !exists(json, 'acquiredAt') ? undefined : (json['acquiredAt'] === null ? null : new Date(json['acquiredAt'])),
		'disposedAt': (new Date(json['disposedAt'])),
		'proceedsCents': json['proceedsCents'],
		'basisCents': json['basisCents'] ?? undefined,
		'gainCents': json['gainCents'] ?? undefined,
		'term': json['term'] ?? undefined,
	};
}
export function GetVaultMarketTaxResponseSalesToJSON(value?: GetVaultMarketTaxResponseSales | null): any {
	if (value == null) return value;
	return {
		'vaultItemId': value.vaultItemId,
		'title': value.title,
		'bookKey': value.bookKey,
		'how': value.how,
		'acquiredAt': value.acquiredAt === undefined ? undefined : (value.acquiredAt === null ? null : value.acquiredAt.toISOString()),
		'disposedAt': (value.disposedAt.toISOString()),
		'proceedsCents': value.proceedsCents,
		'basisCents': value.basisCents,
		'gainCents': value.gainCents,
		'term': value.term,
	};
}
