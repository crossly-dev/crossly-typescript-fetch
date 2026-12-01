export interface CreateWeb3LaunchAirdropResponse {
	txs: any | null;
	blockhash?: string;
	lastValidBlockHeight?: number;
	chain: string;
	recipients: number;
	from?: string;
}
export function CreateWeb3LaunchAirdropResponseFromJSON(json: any): CreateWeb3LaunchAirdropResponse {
	return CreateWeb3LaunchAirdropResponseFromJSONTyped(json, false);
}
export function CreateWeb3LaunchAirdropResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3LaunchAirdropResponse {
	if (json == null) return json;
	return {
		'txs': json['txs'],
		'blockhash': json['blockhash'] ?? undefined,
		'lastValidBlockHeight': json['lastValidBlockHeight'] ?? undefined,
		'chain': json['chain'],
		'recipients': json['recipients'],
		'from': json['from'] ?? undefined,
	};
}
export function CreateWeb3LaunchAirdropResponseToJSON(value?: CreateWeb3LaunchAirdropResponse | null): any {
	if (value == null) return value;
	return {
		'txs': value.txs,
		'blockhash': value.blockhash,
		'lastValidBlockHeight': value.lastValidBlockHeight,
		'chain': value.chain,
		'recipients': value.recipients,
		'from': value.from,
	};
}
