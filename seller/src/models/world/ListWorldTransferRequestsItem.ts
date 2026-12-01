import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldTransferRequestsItemActionsItem,
  ListWorldTransferRequestsItemActionsItemFromJSON,
  ListWorldTransferRequestsItemActionsItemFromJSONTyped,
  ListWorldTransferRequestsItemActionsItemToJSON,
} from './ListWorldTransferRequestsItemActionsItem.ts';
import {
  ListWorldTransferRequestsItemFrom,
  ListWorldTransferRequestsItemFromFromJSON,
  ListWorldTransferRequestsItemFromFromJSONTyped,
  ListWorldTransferRequestsItemFromToJSON,
} from './ListWorldTransferRequestsItemFrom.ts';

export interface ListWorldTransferRequestsItem {
  id: string;
  experienceId: string;
  gameName: string;
  /**
   * incoming = you were asked; outgoing = you asked.
   */
  direction: ListWorldTransferRequestsItemDirectionEnum;
  from: ListWorldTransferRequestsItemFrom;
  to: ListWorldTransferRequestsItemFrom;
  /**
   * The effective status (a lapsed pending request reads as expired).
   */
  status: ListWorldTransferRequestsItemStatusEnum;
  note: string;
  createdAt: string;
  expiresAt: string;
  decidedAt?: string | null;
  /**
   * What the caller may do now.
   */
  actions: Array<ListWorldTransferRequestsItemActionsItem>;
}

export enum ListWorldTransferRequestsItemDirectionEnum {
  Incoming = 'incoming',
  Outgoing = 'outgoing'
}/**
*/
export enum ListWorldTransferRequestsItemStatusEnum {
  Expired = 'expired',
  Pending = 'pending',
  Cancelled = 'cancelled',
  Accepted = 'accepted',
  Declined = 'declined'
}

export function ListWorldTransferRequestsItemFromJSON(json: any): ListWorldTransferRequestsItem {
  return ListWorldTransferRequestsItemFromJSONTyped(json, false);
}

export function ListWorldTransferRequestsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldTransferRequestsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'experienceId': json['experienceId'],
    'gameName': json['gameName'],
    'direction': json['direction'],
    'from': ListWorldTransferRequestsItemFromFromJSON(json['from']),
    'to': ListWorldTransferRequestsItemFromFromJSON(json['to']),
    'status': json['status'],
    'note': json['note'],
    'createdAt': json['createdAt'],
    'expiresAt': json['expiresAt'],
    'decidedAt': !exists(json, 'decidedAt') ? undefined : json['decidedAt'],
    'actions': ((json['actions'] as Array<any>).map(ListWorldTransferRequestsItemActionsItemFromJSON)),
  };
}

export function ListWorldTransferRequestsItemToJSON(value?: ListWorldTransferRequestsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'experienceId': value.experienceId,
    'gameName': value.gameName,
    'direction': value.direction,
    'from': ListWorldTransferRequestsItemFromToJSON(value.from),
    'to': ListWorldTransferRequestsItemFromToJSON(value.to),
    'status': value.status,
    'note': value.note,
    'createdAt': value.createdAt,
    'expiresAt': value.expiresAt,
    'decidedAt': value.decidedAt,
    'actions': ((value.actions as Array<any>).map(ListWorldTransferRequestsItemActionsItemToJSON)),
  };
}

