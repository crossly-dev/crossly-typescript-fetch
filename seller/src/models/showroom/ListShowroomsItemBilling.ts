export interface ListShowroomsItemBilling {
	status: ListShowroomsItemBillingStatusEnum;
	rail?: ListShowroomsItemBillingRailEnum;
	monthlyCents: number;
	paidThrough?: string | null;
}
export enum ListShowroomsItemBillingStatusEnum {
	Active = 'active',
	Cancelled = 'cancelled',
	Included = 'included',
	PastDue = 'past_due'
}/**
*/
export enum ListShowroomsItemBillingRailEnum {
	Cash = 'cash',
	Cbx = 'cbx'
}
export function ListShowroomsItemBillingFromJSON(json: any): ListShowroomsItemBilling {
	return ListShowroomsItemBillingFromJSONTyped(json, false);
}
export function ListShowroomsItemBillingFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListShowroomsItemBilling {
	if (json == null) return json;
	return {
		'status': json['status'],
		'rail': json['rail'] ?? undefined,
		'monthlyCents': json['monthlyCents'],
		'paidThrough': json['paidThrough'] ?? undefined,
	};
}
export function ListShowroomsItemBillingToJSON(value?: ListShowroomsItemBilling | null): any {
	if (value == null) return value;
	return {
		'status': value.status,
		'rail': value.rail,
		'monthlyCents': value.monthlyCents,
		'paidThrough': value.paidThrough,
	};
}
