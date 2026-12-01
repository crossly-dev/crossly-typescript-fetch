export interface GetWeb3LaunchToolResponseAllowlist {
	count: number;
	root?: string | null;
	onchainRoot?: string | null;
	needsRootTx: boolean;
}
export function GetWeb3LaunchToolResponseAllowlistFromJSON(json: any): GetWeb3LaunchToolResponseAllowlist {
	return GetWeb3LaunchToolResponseAllowlistFromJSONTyped(json, false);
}
export function GetWeb3LaunchToolResponseAllowlistFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3LaunchToolResponseAllowlist {
	if (json == null) return json;
	return {
		'count': json['count'],
		'root': json['root'] ?? undefined,
		'onchainRoot': json['onchainRoot'] ?? undefined,
		'needsRootTx': json['needsRootTx'],
	};
}
export function GetWeb3LaunchToolResponseAllowlistToJSON(value?: GetWeb3LaunchToolResponseAllowlist | null): any {
	if (value == null) return value;
	return {
		'count': value.count,
		'root': value.root,
		'onchainRoot': value.onchainRoot,
		'needsRootTx': value.needsRootTx,
	};
}
