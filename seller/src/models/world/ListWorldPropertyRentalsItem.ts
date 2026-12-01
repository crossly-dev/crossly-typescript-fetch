import { exists } from '../../runtime.ts';
import { IdName, IdNameFromJSON, IdNameToJSON } from '../common/IdName.ts';
export interface ListWorldPropertyRentalsItem {
	leaseId: string;
	plotId: string;
	label: string;
	street: string;
	number: number;
	status: ListWorldPropertyRentalsItemStatusEnum;
	rentWeeklyCents: number;
	paidThrough?: string | null;
	/** When the next week is due (paid-through), and when an unpaid lease ends (paid-through + one week). */
	nextDueAt?: string | null;
	endsIfUnpaidAt?: string | null;
	termsFrozenAt?: string | null;
	createdAt: string;
	endedAt?: string | null;
	endReason?: string | null;
	rail?: ListWorldPropertyRentalsItemRailEnum;
	autopay: boolean;
	/** Renting out: who rents it. Renting: who owns it. Display name only. */
	counterparty?: string | null;
	showroom?: IdName | null;
}
export enum ListWorldPropertyRentalsItemStatusEnum {
	Active = 'active',
	Ended = 'ended',
	Offered = 'offered'
}/**
*/
export enum ListWorldPropertyRentalsItemRailEnum {
	Cash = 'cash',
	Cbx = 'cbx'
}
export function ListWorldPropertyRentalsItemFromJSON(json: any): ListWorldPropertyRentalsItem {
	return ListWorldPropertyRentalsItemFromJSONTyped(json, false);
}
export function ListWorldPropertyRentalsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldPropertyRentalsItem {
	if (json == null) return json;
	return {
		'leaseId': json['leaseId'],
		'plotId': json['plotId'],
		'label': json['label'],
		'street': json['street'],
		'number': json['number'],
		'status': json['status'],
		'rentWeeklyCents': json['rentWeeklyCents'],
		'paidThrough': json['paidThrough'] ?? undefined,
		'nextDueAt': json['nextDueAt'] ?? undefined,
		'endsIfUnpaidAt': json['endsIfUnpaidAt'] ?? undefined,
		'termsFrozenAt': json['termsFrozenAt'] ?? undefined,
		'createdAt': json['createdAt'],
		'endedAt': json['endedAt'] ?? undefined,
		'endReason': json['endReason'] ?? undefined,
		'rail': json['rail'] ?? undefined,
		'autopay': json['autopay'],
		'counterparty': json['counterparty'] ?? undefined,
		'showroom': !exists(json, 'showroom') ? undefined : IdNameFromJSON(json['showroom']),
	};
}
export function ListWorldPropertyRentalsItemToJSON(value?: ListWorldPropertyRentalsItem | null): any {
	if (value == null) return value;
	return {
		'leaseId': value.leaseId,
		'plotId': value.plotId,
		'label': value.label,
		'street': value.street,
		'number': value.number,
		'status': value.status,
		'rentWeeklyCents': value.rentWeeklyCents,
		'paidThrough': value.paidThrough,
		'nextDueAt': value.nextDueAt,
		'endsIfUnpaidAt': value.endsIfUnpaidAt,
		'termsFrozenAt': value.termsFrozenAt,
		'createdAt': value.createdAt,
		'endedAt': value.endedAt,
		'endReason': value.endReason,
		'rail': value.rail,
		'autopay': value.autopay,
		'counterparty': value.counterparty,
		'showroom': IdNameToJSON(value.showroom),
	};
}
