import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldPropertyRentalResponseDataPayments,
  GetWorldPropertyRentalResponseDataPaymentsFromJSON,
  GetWorldPropertyRentalResponseDataPaymentsFromJSONTyped,
  GetWorldPropertyRentalResponseDataPaymentsToJSON,
} from './GetWorldPropertyRentalResponseDataPayments.ts';
import {
  GetWorldPropertyRentalResponseDataPhoto,
  GetWorldPropertyRentalResponseDataPhotoFromJSON,
  GetWorldPropertyRentalResponseDataPhotoFromJSONTyped,
  GetWorldPropertyRentalResponseDataPhotoToJSON,
} from './GetWorldPropertyRentalResponseDataPhoto.ts';
import {
  GetWorldPropertyRentalResponseDataRender,
  GetWorldPropertyRentalResponseDataRenderFromJSON,
  GetWorldPropertyRentalResponseDataRenderFromJSONTyped,
  GetWorldPropertyRentalResponseDataRenderToJSON,
} from './GetWorldPropertyRentalResponseDataRender.ts';
import {
  GetWorldPropertyRentalResponseDataTerms,
  GetWorldPropertyRentalResponseDataTermsFromJSON,
  GetWorldPropertyRentalResponseDataTermsFromJSONTyped,
  GetWorldPropertyRentalResponseDataTermsToJSON,
} from './GetWorldPropertyRentalResponseDataTerms.ts';
import {
  IdName,
  IdNameFromJSON,
  IdNameFromJSONTyped,
  IdNameToJSON,
} from '../common/IdName.ts';
import {
  NameObject3,
  NameObject3FromJSON,
  NameObject3FromJSONTyped,
  NameObject3ToJSON,
} from '../common/NameObject3.ts';

export interface GetWorldPropertyRentalResponseData {
  payments: Array<GetWorldPropertyRentalResponseDataPayments>;
  terms: GetWorldPropertyRentalResponseDataTerms;
  /**
   * The next week's rent, due at nextDueAt (null once the lease ended or before a tenant took it).
   */
  nextPaymentCents?: number | null;
  /**
   * Weeks paid so far (from the payments).
   */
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
  /**
   * When the next week is due (paid-through), and when an unpaid lease ends (paid-through + one week).
   */
  nextDueAt?: string | null;
  endsIfUnpaidAt?: string | null;
  termsFrozenAt?: string | null;
  createdAt: string;
  endedAt?: string | null;
  endReason?: string | null;
  rail?: GetWorldPropertyRentalResponseDataRailEnum;
  autopay: boolean;
  /**
   * Renting out: who rents it. Renting: who owns it. Display name only.
   */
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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'payments': ((json['payments'] as Array<any>).map(GetWorldPropertyRentalResponseDataPaymentsFromJSON)),
    'terms': GetWorldPropertyRentalResponseDataTermsFromJSON(json['terms']),
    'nextPaymentCents': !exists(json, 'nextPaymentCents') ? undefined : json['nextPaymentCents'],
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
    'paidThrough': !exists(json, 'paidThrough') ? undefined : json['paidThrough'],
    'nextDueAt': !exists(json, 'nextDueAt') ? undefined : json['nextDueAt'],
    'endsIfUnpaidAt': !exists(json, 'endsIfUnpaidAt') ? undefined : json['endsIfUnpaidAt'],
    'termsFrozenAt': !exists(json, 'termsFrozenAt') ? undefined : json['termsFrozenAt'],
    'createdAt': json['createdAt'],
    'endedAt': !exists(json, 'endedAt') ? undefined : json['endedAt'],
    'endReason': !exists(json, 'endReason') ? undefined : json['endReason'],
    'rail': !exists(json, 'rail') ? undefined : json['rail'],
    'autopay': json['autopay'],
    'counterparty': !exists(json, 'counterparty') ? undefined : json['counterparty'],
    'showroom': !exists(json, 'showroom') ? undefined : IdNameFromJSON(json['showroom']),
  };
}

export function GetWorldPropertyRentalResponseDataToJSON(value?: GetWorldPropertyRentalResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

