export interface GetVaultMarketPortfolioResponseHoldings {
	bookKey?: string | null;
	markCents?: number | null;
	markQuality: GetVaultMarketPortfolioResponseHoldingsMarkQualityEnum;
	markConfidenceBps?: number | null;
	pnlCents?: number | null;
	onLien: boolean;
	situation: string;
	tradable: boolean;
	id: string;
	status: string;
	variantId?: string | null;
	condition: string;
	gradeKey?: string | null;
	lendEnabled: boolean;
	minAprBps?: number | null;
	lien?: string | null;
	loanId?: string | null;
	storageCents: number;
	declaredValueCents?: number | null;
	insuredValueCents?: number | null;
	skuId: string;
	skuName?: string | null;
	imageUrl?: string | null;
	variantLabel?: string | null;
	costCents?: number | null;
}
export enum GetVaultMarketPortfolioResponseHoldingsMarkQualityEnum {
	None = 'none',
	C = 'C',
	A = 'A',
	B = 'B'
}
export function GetVaultMarketPortfolioResponseHoldingsFromJSON(json: any): GetVaultMarketPortfolioResponseHoldings {
	return GetVaultMarketPortfolioResponseHoldingsFromJSONTyped(json, false);
}
export function GetVaultMarketPortfolioResponseHoldingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPortfolioResponseHoldings {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'] ?? undefined,
		'markCents': json['markCents'] ?? undefined,
		'markQuality': json['markQuality'],
		'markConfidenceBps': json['markConfidenceBps'] ?? undefined,
		'pnlCents': json['pnlCents'] ?? undefined,
		'onLien': json['onLien'],
		'situation': json['situation'],
		'tradable': json['tradable'],
		'id': json['id'],
		'status': json['status'],
		'variantId': json['variantId'] ?? undefined,
		'condition': json['condition'],
		'gradeKey': json['gradeKey'] ?? undefined,
		'lendEnabled': json['lendEnabled'],
		'minAprBps': json['minAprBps'] ?? undefined,
		'lien': json['lien'] ?? undefined,
		'loanId': json['loanId'] ?? undefined,
		'storageCents': json['storageCents'],
		'declaredValueCents': json['declaredValueCents'] ?? undefined,
		'insuredValueCents': json['insuredValueCents'] ?? undefined,
		'skuId': json['skuId'],
		'skuName': json['skuName'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'variantLabel': json['variantLabel'] ?? undefined,
		'costCents': json['costCents'] ?? undefined,
	};
}
export function GetVaultMarketPortfolioResponseHoldingsToJSON(value?: GetVaultMarketPortfolioResponseHoldings | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'markCents': value.markCents,
		'markQuality': value.markQuality,
		'markConfidenceBps': value.markConfidenceBps,
		'pnlCents': value.pnlCents,
		'onLien': value.onLien,
		'situation': value.situation,
		'tradable': value.tradable,
		'id': value.id,
		'status': value.status,
		'variantId': value.variantId,
		'condition': value.condition,
		'gradeKey': value.gradeKey,
		'lendEnabled': value.lendEnabled,
		'minAprBps': value.minAprBps,
		'lien': value.lien,
		'loanId': value.loanId,
		'storageCents': value.storageCents,
		'declaredValueCents': value.declaredValueCents,
		'insuredValueCents': value.insuredValueCents,
		'skuId': value.skuId,
		'skuName': value.skuName,
		'imageUrl': value.imageUrl,
		'variantLabel': value.variantLabel,
		'costCents': value.costCents,
	};
}
