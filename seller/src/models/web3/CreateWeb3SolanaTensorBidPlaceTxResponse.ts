import { CreateWeb3SolanaTensorBidPlaceTxResponseTxs, CreateWeb3SolanaTensorBidPlaceTxResponseTxsFromJSON, CreateWeb3SolanaTensorBidPlaceTxResponseTxsToJSON } from './CreateWeb3SolanaTensorBidPlaceTxResponseTxs.ts';
export interface CreateWeb3SolanaTensorBidPlaceTxResponse {
	txs: Array<CreateWeb3SolanaTensorBidPlaceTxResponseTxs>;
}
export function CreateWeb3SolanaTensorBidPlaceTxResponseFromJSON(json: any): CreateWeb3SolanaTensorBidPlaceTxResponse {
	return CreateWeb3SolanaTensorBidPlaceTxResponseFromJSONTyped(json, false);
}
export function CreateWeb3SolanaTensorBidPlaceTxResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3SolanaTensorBidPlaceTxResponse {
	if (json == null) return json;
	return {
		'txs': ((json['txs'] as Array<any>).map(CreateWeb3SolanaTensorBidPlaceTxResponseTxsFromJSON)),
	};
}
export function CreateWeb3SolanaTensorBidPlaceTxResponseToJSON(value?: CreateWeb3SolanaTensorBidPlaceTxResponse | null): any {
	if (value == null) return value;
	return {
		'txs': ((value.txs as Array<any>).map(CreateWeb3SolanaTensorBidPlaceTxResponseTxsToJSON)),
	};
}
