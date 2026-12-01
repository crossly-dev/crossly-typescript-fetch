export interface ListVaultMarketSetGoalsItemBasket {
	id: string;
	status: ListVaultMarketSetGoalsItemBasketStatusEnum;
	budgetCents: number;
	committedCents: number;
	spentCents: number;
	working: number;
	filled: number;
}
export enum ListVaultMarketSetGoalsItemBasketStatusEnum {
	Completed = 'completed',
	Cancelled = 'cancelled',
	Ended = 'ended',
	Working = 'working'
}
export function ListVaultMarketSetGoalsItemBasketFromJSON(json: any): ListVaultMarketSetGoalsItemBasket {
	return ListVaultMarketSetGoalsItemBasketFromJSONTyped(json, false);
}
export function ListVaultMarketSetGoalsItemBasketFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketSetGoalsItemBasket {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
		'budgetCents': json['budgetCents'],
		'committedCents': json['committedCents'],
		'spentCents': json['spentCents'],
		'working': json['working'],
		'filled': json['filled'],
	};
}
export function ListVaultMarketSetGoalsItemBasketToJSON(value?: ListVaultMarketSetGoalsItemBasket | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
		'budgetCents': value.budgetCents,
		'committedCents': value.committedCents,
		'spentCents': value.spentCents,
		'working': value.working,
		'filled': value.filled,
	};
}
