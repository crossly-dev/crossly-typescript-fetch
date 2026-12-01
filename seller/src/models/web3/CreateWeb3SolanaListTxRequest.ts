export interface CreateWeb3SolanaListTxRequest {
	mint: string;
	owner: string;
	priceSol: string;
	blockhash: string;
	expireInDays?: any | null;
}
export function CreateWeb3SolanaListTxRequestFromJSON(json: any): CreateWeb3SolanaListTxRequest {
	return CreateWeb3SolanaListTxRequestFromJSONTyped(json, false);
}
export function CreateWeb3SolanaListTxRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3SolanaListTxRequest {
	if (json == null) return json;
	return {
		'mint': json['mint'],
		'owner': json['owner'],
		'priceSol': json['priceSol'],
		'blockhash': json['blockhash'],
		'expireInDays': json['expireInDays'] ?? undefined,
	};
}
export function CreateWeb3SolanaListTxRequestToJSON(value?: CreateWeb3SolanaListTxRequest | null): any {
	if (value == null) return value;
	return {
		'mint': value.mint,
		'owner': value.owner,
		'priceSol': value.priceSol,
		'blockhash': value.blockhash,
		'expireInDays': value.expireInDays,
	};
}
