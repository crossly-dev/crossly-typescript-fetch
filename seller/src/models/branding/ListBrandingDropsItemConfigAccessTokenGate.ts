export interface ListBrandingDropsItemConfigAccessTokenGate {
	chain: string;
	contract: string;
	minBalance: number;
}
export function ListBrandingDropsItemConfigAccessTokenGateFromJSON(json: any): ListBrandingDropsItemConfigAccessTokenGate {
	return ListBrandingDropsItemConfigAccessTokenGateFromJSONTyped(json, false);
}
export function ListBrandingDropsItemConfigAccessTokenGateFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfigAccessTokenGate {
	if (json == null) return json;
	return {
		'chain': json['chain'],
		'contract': json['contract'],
		'minBalance': json['minBalance'],
	};
}
export function ListBrandingDropsItemConfigAccessTokenGateToJSON(value?: ListBrandingDropsItemConfigAccessTokenGate | null): any {
	if (value == null) return value;
	return {
		'chain': value.chain,
		'contract': value.contract,
		'minBalance': value.minBalance,
	};
}
