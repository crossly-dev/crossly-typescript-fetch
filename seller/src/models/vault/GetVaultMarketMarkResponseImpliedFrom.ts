export interface GetVaultMarketMarkResponseImpliedFrom {
	relatedKey: string;
	relation: string;
	label?: string | null;
	ratio: number;
	impliedCents: number;
}
export function GetVaultMarketMarkResponseImpliedFromFromJSON(json: any): GetVaultMarketMarkResponseImpliedFrom {
	return GetVaultMarketMarkResponseImpliedFromFromJSONTyped(json, false);
}
export function GetVaultMarketMarkResponseImpliedFromFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketMarkResponseImpliedFrom {
	if (json == null) return json;
	return {
		'relatedKey': json['relatedKey'],
		'relation': json['relation'],
		'label': json['label'] ?? undefined,
		'ratio': json['ratio'],
		'impliedCents': json['impliedCents'],
	};
}
export function GetVaultMarketMarkResponseImpliedFromToJSON(value?: GetVaultMarketMarkResponseImpliedFrom | null): any {
	if (value == null) return value;
	return {
		'relatedKey': value.relatedKey,
		'relation': value.relation,
		'label': value.label,
		'ratio': value.ratio,
		'impliedCents': value.impliedCents,
	};
}
