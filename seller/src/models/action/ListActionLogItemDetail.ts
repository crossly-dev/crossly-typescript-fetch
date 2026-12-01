import { exists, mapValues } from '../../runtime.ts';
import {
  ListActionLogItemDetailChanges,
  ListActionLogItemDetailChangesFromJSON,
  ListActionLogItemDetailChangesFromJSONTyped,
  ListActionLogItemDetailChangesToJSON,
} from './ListActionLogItemDetailChanges.ts';
import {
  ListActionLogItemDetailInitiatedBy,
  ListActionLogItemDetailInitiatedByFromJSON,
  ListActionLogItemDetailInitiatedByFromJSONTyped,
  ListActionLogItemDetailInitiatedByToJSON,
} from './ListActionLogItemDetailInitiatedBy.ts';
import {
  ListActionLogItemDetailSubject,
  ListActionLogItemDetailSubjectFromJSON,
  ListActionLogItemDetailSubjectFromJSONTyped,
  ListActionLogItemDetailSubjectToJSON,
} from './ListActionLogItemDetailSubject.ts';

/**
 * The typed per-action detail (ActivityDetailV1), native fields mapped back in. Null on events written before it.
 */
export interface ListActionLogItemDetail {
  detailV: number;
  subject?: ListActionLogItemDetailSubject | null;
  initiatedBy?: ListActionLogItemDetailInitiatedBy | null;
  /**
   * The bulk job / rule run event this one is part of (D10).
   */
  parentEventId?: string | null;
  visibility?: ListActionLogItemDetailVisibilityEnum;
  /**
   * Old → new values (≤ 20 in detail; Watchtower allows 50).
   */
  changes?: Array<ListActionLogItemDetailChanges> | null;
  /**
   * Currency for money-like change values (price, cost) and bare-number money fields. Default USD.
   */
  currency?: string | null;
}

export enum ListActionLogItemDetailVisibilityEnum {
  Seller = 'seller',
  Internal = 'internal'
}

export function ListActionLogItemDetailFromJSON(json: any): ListActionLogItemDetail {
  return ListActionLogItemDetailFromJSONTyped(json, false);
}

export function ListActionLogItemDetailFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListActionLogItemDetail {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'detailV': json['detail_v'],
    'subject': !exists(json, 'subject') ? undefined : ListActionLogItemDetailSubjectFromJSON(json['subject']),
    'initiatedBy': !exists(json, 'initiatedBy') ? undefined : ListActionLogItemDetailInitiatedByFromJSON(json['initiatedBy']),
    'parentEventId': !exists(json, 'parentEventId') ? undefined : json['parentEventId'],
    'visibility': !exists(json, 'visibility') ? undefined : json['visibility'],
    'changes': !exists(json, 'changes') ? undefined : (json['changes'] === null ? null : (json['changes'] as Array<any>).map(ListActionLogItemDetailChangesFromJSON)),
    'currency': !exists(json, 'currency') ? undefined : json['currency'],
  };
}

export function ListActionLogItemDetailToJSON(value?: ListActionLogItemDetail | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'detail_v': value.detailV,
    'subject': ListActionLogItemDetailSubjectToJSON(value.subject),
    'initiatedBy': ListActionLogItemDetailInitiatedByToJSON(value.initiatedBy),
    'parentEventId': value.parentEventId,
    'visibility': value.visibility,
    'changes': value.changes === undefined ? undefined : (value.changes === null ? null : (value.changes as Array<any>).map(ListActionLogItemDetailChangesToJSON)),
    'currency': value.currency,
  };
}

