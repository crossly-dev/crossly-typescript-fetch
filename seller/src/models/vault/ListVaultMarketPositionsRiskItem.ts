export interface ListVaultMarketPositionsRiskItem {
	/** Signed move from the mark to the liquidation mark (a short's is up, a long's down). */
	distanceToLiquidationBps?: number | null;
	provisional: boolean;
	/** The mark at which the position is called (below maintenance). */
	callCents?: number | null;
	/** The mark at which it goes straight to a buy-in / sell-off (half the floor, no grace). */
	liquidationCents?: number | null;
	/** A short is liquidated when the mark rises to it; a long when it falls to it. */
	direction: ListVaultMarketPositionsRiskItemDirectionEnum;
	positionId: string;
	kind: ListVaultMarketPositionsRiskItemKindEnum;
	status: string;
	bookKey: string;
	tier: ListVaultMarketPositionsRiskItemTierEnum;
	markCents?: number | null;
	healthBps?: number | null;
	marginState?: ListVaultMarketPositionsRiskItemMarginStateEnum;
	maintenanceBps: number;
}
export enum ListVaultMarketPositionsRiskItemDirectionEnum {
	Above = 'at_or_above',
	Below = 'at_or_below'
}/**
*/
export enum ListVaultMarketPositionsRiskItemKindEnum {
	Short = 'short',
	Long = 'long'
}/**
*/
export enum ListVaultMarketPositionsRiskItemTierEnum {
	Closed = 'closed',
	Standard = 'standard',
	Deep = 'deep',
	Thin = 'thin'
}/**
*/
export enum ListVaultMarketPositionsRiskItemMarginStateEnum {
	Healthy = 'healthy',
	Call = 'call',
	BuyIn = 'buy_in'
}
export function ListVaultMarketPositionsRiskItemFromJSON(json: any): ListVaultMarketPositionsRiskItem {
	return ListVaultMarketPositionsRiskItemFromJSONTyped(json, false);
}
export function ListVaultMarketPositionsRiskItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPositionsRiskItem {
	if (json == null) return json;
	return {
		'distanceToLiquidationBps': json['distanceToLiquidationBps'] ?? undefined,
		'provisional': json['provisional'],
		'callCents': json['callCents'] ?? undefined,
		'liquidationCents': json['liquidationCents'] ?? undefined,
		'direction': json['direction'],
		'positionId': json['positionId'],
		'kind': json['kind'],
		'status': json['status'],
		'bookKey': json['bookKey'],
		'tier': json['tier'],
		'markCents': json['markCents'] ?? undefined,
		'healthBps': json['healthBps'] ?? undefined,
		'marginState': json['marginState'] ?? undefined,
		'maintenanceBps': json['maintenanceBps'],
	};
}
export function ListVaultMarketPositionsRiskItemToJSON(value?: ListVaultMarketPositionsRiskItem | null): any {
	if (value == null) return value;
	return {
		'distanceToLiquidationBps': value.distanceToLiquidationBps,
		'provisional': value.provisional,
		'callCents': value.callCents,
		'liquidationCents': value.liquidationCents,
		'direction': value.direction,
		'positionId': value.positionId,
		'kind': value.kind,
		'status': value.status,
		'bookKey': value.bookKey,
		'tier': value.tier,
		'markCents': value.markCents,
		'healthBps': value.healthBps,
		'marginState': value.marginState,
		'maintenanceBps': value.maintenanceBps,
	};
}
