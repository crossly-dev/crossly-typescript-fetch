import { exists, mapValues } from '../../runtime.ts';
import {
  IdName,
  IdNameFromJSON,
  IdNameFromJSONTyped,
  IdNameToJSON,
} from '../common/IdName.ts';

export interface ListWorldPropertyRentalsItem {
  leaseId: string;
  plotId: string;
  label: string;
  street: string;
  number: number;
  status: ListWorldPropertyRentalsItemStatusEnum;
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
  rail?: ListWorldPropertyRentalsItemRailEnum;
  autopay: boolean;
  /**
   * Renting out: who rents it. Renting: who owns it. Display name only.
   */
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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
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

export function ListWorldPropertyRentalsItemToJSON(value?: ListWorldPropertyRentalsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

