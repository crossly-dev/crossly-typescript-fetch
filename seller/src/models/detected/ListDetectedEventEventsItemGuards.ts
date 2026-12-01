import { exists, mapValues } from '../../runtime.ts';
import {
  ListDetectedEventEventsItemGuardsHeldItem,
  ListDetectedEventEventsItemGuardsHeldItemFromJSON,
  ListDetectedEventEventsItemGuardsHeldItemFromJSONTyped,
  ListDetectedEventEventsItemGuardsHeldItemToJSON,
} from './ListDetectedEventEventsItemGuardsHeldItem.ts';

export interface ListDetectedEventEventsItemGuards {
  guard: ListDetectedEventEventsItemGuardsGuardEnum;
  message: string;
  /**
   * Actions the guard held back (moved into an ask, or dropped).
   */
  held: Array<ListDetectedEventEventsItemGuardsHeldItem>;
  /**
   * The rule field that loosens it; null when it never loosens.
   */
  loosen?: ListDetectedEventEventsItemGuardsLoosenEnum;
}

export enum ListDetectedEventEventsItemGuardsGuardEnum {
  Backfill = 'backfill',
  SelfEcho = 'self_echo',
  StaleCatchUp = 'stale_catch_up',
  WeakEvidence = 'weak_evidence',
  PaidOrder = 'paid_order',
  Conflict = 'conflict'
}/**
*/
export enum ListDetectedEventEventsItemGuardsLoosenEnum {
  AllowWeakEvidence = 'allowWeakEvidence',
  LoosenBackfill = 'loosen.backfill',
  LoosenStaleCatchUp = 'loosen.staleCatchUp'
}

export function ListDetectedEventEventsItemGuardsFromJSON(json: any): ListDetectedEventEventsItemGuards {
  return ListDetectedEventEventsItemGuardsFromJSONTyped(json, false);
}

export function ListDetectedEventEventsItemGuardsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDetectedEventEventsItemGuards {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'guard': json['guard'],
    'message': json['message'],
    'held': ((json['held'] as Array<any>).map(ListDetectedEventEventsItemGuardsHeldItemFromJSON)),
    'loosen': !exists(json, 'loosen') ? undefined : json['loosen'],
  };
}

export function ListDetectedEventEventsItemGuardsToJSON(value?: ListDetectedEventEventsItemGuards | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'guard': value.guard,
    'message': value.message,
    'held': ((value.held as Array<any>).map(ListDetectedEventEventsItemGuardsHeldItemToJSON)),
    'loosen': value.loosen,
  };
}

