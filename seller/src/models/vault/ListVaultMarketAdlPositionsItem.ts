export interface ListVaultMarketAdlPositionsItem {
	positionId: string;
	bookKey: string;
	kind: ListVaultMarketAdlPositionsItemKindEnum;
	status: string;
	/** 5 = first in line, 1 = last, 0 = not in the queue (not in profit, or no mark). */
	lights: number;
	/** 1 = first in line; null when not in the queue. */
	rank?: number | null;
	/** How many positions are in this key's queue on this side. */
	of: number;
	pnlBps?: number | null;
	effLeverageX100?: number | null;
	markCents?: number | null;
	text: string;
}
export enum ListVaultMarketAdlPositionsItemKindEnum {
	Short = 'short',
	Long = 'long'
}
export function ListVaultMarketAdlPositionsItemFromJSON(json: any): ListVaultMarketAdlPositionsItem {
	return ListVaultMarketAdlPositionsItemFromJSONTyped(json, false);
}
export function ListVaultMarketAdlPositionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketAdlPositionsItem {
	if (json == null) return json;
	return {
		'positionId': json['positionId'],
		'bookKey': json['bookKey'],
		'kind': json['kind'],
		'status': json['status'],
		'lights': json['lights'],
		'rank': json['rank'] ?? undefined,
		'of': json['of'],
		'pnlBps': json['pnlBps'] ?? undefined,
		'effLeverageX100': json['effLeverageX100'] ?? undefined,
		'markCents': json['markCents'] ?? undefined,
		'text': json['text'],
	};
}
export function ListVaultMarketAdlPositionsItemToJSON(value?: ListVaultMarketAdlPositionsItem | null): any {
	if (value == null) return value;
	return {
		'positionId': value.positionId,
		'bookKey': value.bookKey,
		'kind': value.kind,
		'status': value.status,
		'lights': value.lights,
		'rank': value.rank,
		'of': value.of,
		'pnlBps': value.pnlBps,
		'effLeverageX100': value.effLeverageX100,
		'markCents': value.markCents,
		'text': value.text,
	};
}
