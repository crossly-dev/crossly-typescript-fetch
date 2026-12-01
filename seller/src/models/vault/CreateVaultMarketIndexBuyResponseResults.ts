import { exists } from '../../runtime.ts';
import { CreateVaultMarketIndexBuyResponseResultsOrder, CreateVaultMarketIndexBuyResponseResultsOrderFromJSON, CreateVaultMarketIndexBuyResponseResultsOrderToJSON } from './CreateVaultMarketIndexBuyResponseResultsOrder.ts';
export interface CreateVaultMarketIndexBuyResponseResults {
	bookKey: string;
	ok: boolean;
	markCents?: number | null;
	limitCents?: number | null;
	units: number;
	error?: string | null;
	code?: string | null;
	order?: CreateVaultMarketIndexBuyResponseResultsOrder | null;
}
export function CreateVaultMarketIndexBuyResponseResultsFromJSON(json: any): CreateVaultMarketIndexBuyResponseResults {
	return CreateVaultMarketIndexBuyResponseResultsFromJSONTyped(json, false);
}
export function CreateVaultMarketIndexBuyResponseResultsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketIndexBuyResponseResults {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'ok': json['ok'],
		'markCents': json['markCents'] ?? undefined,
		'limitCents': json['limitCents'] ?? undefined,
		'units': json['units'],
		'error': json['error'] ?? undefined,
		'code': json['code'] ?? undefined,
		'order': !exists(json, 'order') ? undefined : CreateVaultMarketIndexBuyResponseResultsOrderFromJSON(json['order']),
	};
}
export function CreateVaultMarketIndexBuyResponseResultsToJSON(value?: CreateVaultMarketIndexBuyResponseResults | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'ok': value.ok,
		'markCents': value.markCents,
		'limitCents': value.limitCents,
		'units': value.units,
		'error': value.error,
		'code': value.code,
		'order': CreateVaultMarketIndexBuyResponseResultsOrderToJSON(value.order),
	};
}
