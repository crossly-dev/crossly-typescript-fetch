import { exists } from '../../runtime.ts';
import { GetWorldPropertyRentalResponseDataPayments, GetWorldPropertyRentalResponseDataPaymentsFromJSON, GetWorldPropertyRentalResponseDataPaymentsToJSON } from './GetWorldPropertyRentalResponseDataPayments.ts';
import { GetWorldPropertyRentalResponseDataPhoto, GetWorldPropertyRentalResponseDataPhotoFromJSON, GetWorldPropertyRentalResponseDataPhotoToJSON } from './GetWorldPropertyRentalResponseDataPhoto.ts';
import { GetWorldPropertyRentalResponseDataRender, GetWorldPropertyRentalResponseDataRenderFromJSON, GetWorldPropertyRentalResponseDataRenderToJSON } from './GetWorldPropertyRentalResponseDataRender.ts';
import { GetWorldPropertyRentalResponseDataTerms, GetWorldPropertyRentalResponseDataTermsFromJSON, GetWorldPropertyRentalResponseDataTermsToJSON } from './GetWorldPropertyRentalResponseDataTerms.ts';
import { IdName, IdNameFromJSON, IdNameToJSON } from '../common/IdName.ts';
import { NameObject3, NameObject3FromJSON, NameObject3ToJSON } from '../common/NameObject3.ts';
export interface GetWorldPropertyRentalResponseData {
	payments: Array<GetWorldPropertyRentalResponseDataPayments>;
	terms: GetWorldPropertyRentalResponseDataTerms;
	/** The next week's rent, due at nextDueAt (null once the lease ended or before a tenant took it). */
	nextPaymentCents?: number | null;
	/** Weeks paid so far (from the payments). */
	weeksPaid: number;
	render: GetWorldPropertyRentalResponseDataRender;
	photo: GetWorldPropertyRentalResponseDataPhoto;
	standing?: NameObject3 | null;
	leaseId: string;
	plotId: string;
	label: string;
	street: string;
	number: number;
	status: GetWorldPropertyRentalResponseDataStatusEnum;
	rentWeeklyCents: number;
	paidThrough?: string | null;
	/** When the next week is due (paid-through), and when an unpaid lease ends (paid-through + one week). */
	nextDueAt?: string | null;
	endsIfUnpaidAt?: string | null;
	termsFrozenAt?: string | null;
	createdAt: string;
	endedAt?: string | null;
	endReason?: string | null;
	rail?: GetWorldPropertyRentalResponseDataRailEnum;
	autopay: boolean;
	/** Renting out: who rents it. Renting: who owns it. Display name only. */
	counterparty?: string | null;
	showroom?: IdName | null;
}
export enum GetWorldPropertyRentalResponseDataStatusEnum {
	Active = 'active',
	Ended = 'ended',
	Offered = 'offered'
}/**
*/
export enum GetWorldPropertyRentalResponseDataRailEnum {
	Cash = 'cash',
	Cbx = 'cbx'
}
export function GetWorldPropertyRentalResponseDataFromJSON(json: any): GetWorldPropertyRentalResponseData {
	return GetWorldPropertyRentalResponseDataFromJSONTyped(json, false);
}
export function GetWorldPropertyRentalResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPropertyRentalResponseData {
	if (json == null) return json;
	return {
		'payments': ((json['payments'] as Array<any>).map(GetWorldPropertyRentalResponseDataPaymentsFromJSON)),
		'terms': GetWorldPropertyRentalResponseDataTermsFromJSON(json['terms']),
		'nextPaymentCents': json['nextPaymentCents'] ?? undefined,
		'weeksPaid': json['weeksPaid'],
		'render': GetWorldPropertyRentalResponseDataRenderFromJSON(json['render']),
		'photo': GetWorldPropertyRentalResponseDataPhotoFromJSON(json['photo']),
		'standing': !exists(json, 'standing') ? undefined : NameObject3FromJSON(json['standing']),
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
export function GetWorldPropertyRentalResponseDataToJSON(value?: GetWorldPropertyRentalResponseData | null): any {
	if (value == null) return value;
	return {
		'payments': ((value.payments as Array<any>).map(GetWorldPropertyRentalResponseDataPaymentsToJSON)),
		'terms': GetWorldPropertyRentalResponseDataTermsToJSON(value.terms),
		'nextPaymentCents': value.nextPaymentCents,
		'weeksPaid': value.weeksPaid,
		'render': GetWorldPropertyRentalResponseDataRenderToJSON(value.render),
		'photo': GetWorldPropertyRentalResponseDataPhotoToJSON(value.photo),
		'standing': NameObject3ToJSON(value.standing),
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
