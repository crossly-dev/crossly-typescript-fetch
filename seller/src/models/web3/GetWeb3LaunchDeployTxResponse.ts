export interface GetWeb3LaunchDeployTxResponse {
	chain: string;
	from: string;
	data?: string;
	collection?: string;
	transactionBase64?: string;
	lastValidBlockHeight?: number;
}
export function GetWeb3LaunchDeployTxResponseFromJSON(json: any): GetWeb3LaunchDeployTxResponse {
	return GetWeb3LaunchDeployTxResponseFromJSONTyped(json, false);
}
export function GetWeb3LaunchDeployTxResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3LaunchDeployTxResponse {
	if (json == null) return json;
	return {
		'chain': json['chain'],
		'from': json['from'],
		'data': json['data'] ?? undefined,
		'collection': json['collection'] ?? undefined,
		'transactionBase64': json['transactionBase64'] ?? undefined,
		'lastValidBlockHeight': json['lastValidBlockHeight'] ?? undefined,
	};
}
export function GetWeb3LaunchDeployTxResponseToJSON(value?: GetWeb3LaunchDeployTxResponse | null): any {
	if (value == null) return value;
	return {
		'chain': value.chain,
		'from': value.from,
		'data': value.data,
		'collection': value.collection,
		'transactionBase64': value.transactionBase64,
		'lastValidBlockHeight': value.lastValidBlockHeight,
	};
}
