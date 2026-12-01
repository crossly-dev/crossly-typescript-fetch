import { TxV0Object, TxV0ObjectFromJSON, TxV0ObjectToJSON } from '../common/TxV0Object.ts';
export interface CreateWeb3SolanaOrderBuyTxResponse {
	/** Base64 transactions (v0 or legacy), to be signed and sent in order. */
	txs: Array<TxV0Object>;
	priceLamports: string;
	marketplace: string;
}
export function CreateWeb3SolanaOrderBuyTxResponseFromJSON(json: any): CreateWeb3SolanaOrderBuyTxResponse {
	return CreateWeb3SolanaOrderBuyTxResponseFromJSONTyped(json, false);
}
export function CreateWeb3SolanaOrderBuyTxResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3SolanaOrderBuyTxResponse {
	if (json == null) return json;
	return {
		'txs': ((json['txs'] as Array<any>).map(TxV0ObjectFromJSON)),
		'priceLamports': json['priceLamports'],
		'marketplace': json['marketplace'],
	};
}
export function CreateWeb3SolanaOrderBuyTxResponseToJSON(value?: CreateWeb3SolanaOrderBuyTxResponse | null): any {
	if (value == null) return value;
	return {
		'txs': ((value.txs as Array<any>).map(TxV0ObjectToJSON)),
		'priceLamports': value.priceLamports,
		'marketplace': value.marketplace,
	};
}
