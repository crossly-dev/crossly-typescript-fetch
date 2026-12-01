export interface GetVaultMarketRiskReportResponsePartnerDcmPositions {
	symbol: string;
	kind?: string | null;
	indexSlug?: string | null;
	categorySlug?: string | null;
	side: GetVaultMarketRiskReportResponsePartnerDcmPositionsSideEnum;
	contracts: number;
	markPrice?: number | null;
	/** Long +, short -, at the partner's mark; null for options or without a spec. */
	signedNotionalCents?: number | null;
	marginCents?: number | null;
	unrealizedPnlCents?: number | null;
	liquidationPrice?: number | null;
	/** How far the mark is from liquidation, in bps of the mark; null when the partner gives no price. */
	toLiquidationBps?: number | null;
	/** P&L if its index moved by the category scenario; null when not in the scenario. */
	scenarioPnlCents?: number | null;
}
export enum GetVaultMarketRiskReportResponsePartnerDcmPositionsSideEnum {
	Short = 'short',
	Long = 'long'
}
export function GetVaultMarketRiskReportResponsePartnerDcmPositionsFromJSON(json: any): GetVaultMarketRiskReportResponsePartnerDcmPositions {
	return GetVaultMarketRiskReportResponsePartnerDcmPositionsFromJSONTyped(json, false);
}
export function GetVaultMarketRiskReportResponsePartnerDcmPositionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskReportResponsePartnerDcmPositions {
	if (json == null) return json;
	return {
		'symbol': json['symbol'],
		'kind': json['kind'] ?? undefined,
		'indexSlug': json['indexSlug'] ?? undefined,
		'categorySlug': json['categorySlug'] ?? undefined,
		'side': json['side'],
		'contracts': json['contracts'],
		'markPrice': json['markPrice'] ?? undefined,
		'signedNotionalCents': json['signedNotionalCents'] ?? undefined,
		'marginCents': json['marginCents'] ?? undefined,
		'unrealizedPnlCents': json['unrealizedPnlCents'] ?? undefined,
		'liquidationPrice': json['liquidationPrice'] ?? undefined,
		'toLiquidationBps': json['toLiquidationBps'] ?? undefined,
		'scenarioPnlCents': json['scenarioPnlCents'] ?? undefined,
	};
}
export function GetVaultMarketRiskReportResponsePartnerDcmPositionsToJSON(value?: GetVaultMarketRiskReportResponsePartnerDcmPositions | null): any {
	if (value == null) return value;
	return {
		'symbol': value.symbol,
		'kind': value.kind,
		'indexSlug': value.indexSlug,
		'categorySlug': value.categorySlug,
		'side': value.side,
		'contracts': value.contracts,
		'markPrice': value.markPrice,
		'signedNotionalCents': value.signedNotionalCents,
		'marginCents': value.marginCents,
		'unrealizedPnlCents': value.unrealizedPnlCents,
		'liquidationPrice': value.liquidationPrice,
		'toLiquidationBps': value.toLiquidationBps,
		'scenarioPnlCents': value.scenarioPnlCents,
	};
}
