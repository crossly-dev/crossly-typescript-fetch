export interface ListVaultMarketIndexMembersItem {
	bookKey: string;
	markCents?: number | null;
	prevCents?: number | null;
	shares?: number | null;
	weightBps: number;
	returnBps?: number | null;
	contributionBps: number;
	effectiveFrom?: string | null;
	effectiveTo?: string | null;
	gradeKey?: string | null;
	condition?: string | null;
	name?: string | null;
	label?: string | null;
	imageUrl?: string | null;
}
export function ListVaultMarketIndexMembersItemFromJSON(json: any): ListVaultMarketIndexMembersItem {
	return ListVaultMarketIndexMembersItemFromJSONTyped(json, false);
}
export function ListVaultMarketIndexMembersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketIndexMembersItem {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'markCents': json['markCents'] ?? undefined,
		'prevCents': json['prevCents'] ?? undefined,
		'shares': json['shares'] ?? undefined,
		'weightBps': json['weightBps'],
		'returnBps': json['returnBps'] ?? undefined,
		'contributionBps': json['contributionBps'],
		'effectiveFrom': json['effectiveFrom'] ?? undefined,
		'effectiveTo': json['effectiveTo'] ?? undefined,
		'gradeKey': json['gradeKey'] ?? undefined,
		'condition': json['condition'] ?? undefined,
		'name': json['name'] ?? undefined,
		'label': json['label'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
	};
}
export function ListVaultMarketIndexMembersItemToJSON(value?: ListVaultMarketIndexMembersItem | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'markCents': value.markCents,
		'prevCents': value.prevCents,
		'shares': value.shares,
		'weightBps': value.weightBps,
		'returnBps': value.returnBps,
		'contributionBps': value.contributionBps,
		'effectiveFrom': value.effectiveFrom,
		'effectiveTo': value.effectiveTo,
		'gradeKey': value.gradeKey,
		'condition': value.condition,
		'name': value.name,
		'label': value.label,
		'imageUrl': value.imageUrl,
	};
}
