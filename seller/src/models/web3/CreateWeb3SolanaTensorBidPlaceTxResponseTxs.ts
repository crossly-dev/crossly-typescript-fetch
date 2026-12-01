export interface CreateWeb3SolanaTensorBidPlaceTxResponseTxs {
	tx?: string | null;
	txV0: string;
	lastValidBlockHeight?: number | null;
}
export function CreateWeb3SolanaTensorBidPlaceTxResponseTxsFromJSON(json: any): CreateWeb3SolanaTensorBidPlaceTxResponseTxs {
	return CreateWeb3SolanaTensorBidPlaceTxResponseTxsFromJSONTyped(json, false);
}
export function CreateWeb3SolanaTensorBidPlaceTxResponseTxsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3SolanaTensorBidPlaceTxResponseTxs {
	if (json == null) return json;
	return {
		'tx': json['tx'] ?? undefined,
		'txV0': json['txV0'],
		'lastValidBlockHeight': json['lastValidBlockHeight'] ?? undefined,
	};
}
export function CreateWeb3SolanaTensorBidPlaceTxResponseTxsToJSON(value?: CreateWeb3SolanaTensorBidPlaceTxResponseTxs | null): any {
	if (value == null) return value;
	return {
		'tx': value.tx,
		'txV0': value.txV0,
		'lastValidBlockHeight': value.lastValidBlockHeight,
	};
}
