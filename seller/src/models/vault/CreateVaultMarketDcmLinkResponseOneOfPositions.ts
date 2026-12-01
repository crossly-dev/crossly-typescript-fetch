export interface CreateVaultMarketDcmLinkResponseOneOfPositions {
	symbol: string;
	side: CreateVaultMarketDcmLinkResponseOneOfPositionsSideEnum;
	contracts: number;
	entryPrice?: number | null;
	markPrice?: number | null;
	unrealizedPnlCents?: number | null;
	marginCents?: number | null;
	liquidationPrice?: number | null;
	kind?: string | null;
	indexSlug?: string | null;
	notionalCents?: number | null;
}
export enum CreateVaultMarketDcmLinkResponseOneOfPositionsSideEnum {
	Short = 'short',
	Long = 'long'
}
export function CreateVaultMarketDcmLinkResponseOneOfPositionsFromJSON(json: any): CreateVaultMarketDcmLinkResponseOneOfPositions {
	return CreateVaultMarketDcmLinkResponseOneOfPositionsFromJSONTyped(json, false);
}
export function CreateVaultMarketDcmLinkResponseOneOfPositionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketDcmLinkResponseOneOfPositions {
	if (json == null) return json;
	return {
		'symbol': json['symbol'],
		'side': json['side'],
		'contracts': json['contracts'],
		'entryPrice': json['entryPrice'] ?? undefined,
		'markPrice': json['markPrice'] ?? undefined,
		'unrealizedPnlCents': json['unrealizedPnlCents'] ?? undefined,
		'marginCents': json['marginCents'] ?? undefined,
		'liquidationPrice': json['liquidationPrice'] ?? undefined,
		'kind': json['kind'] ?? undefined,
		'indexSlug': json['indexSlug'] ?? undefined,
		'notionalCents': json['notionalCents'] ?? undefined,
	};
}
export function CreateVaultMarketDcmLinkResponseOneOfPositionsToJSON(value?: CreateVaultMarketDcmLinkResponseOneOfPositions | null): any {
	if (value == null) return value;
	return {
		'symbol': value.symbol,
		'side': value.side,
		'contracts': value.contracts,
		'entryPrice': value.entryPrice,
		'markPrice': value.markPrice,
		'unrealizedPnlCents': value.unrealizedPnlCents,
		'marginCents': value.marginCents,
		'liquidationPrice': value.liquidationPrice,
		'kind': value.kind,
		'indexSlug': value.indexSlug,
		'notionalCents': value.notionalCents,
	};
}
