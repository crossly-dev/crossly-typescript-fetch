import { exists, mapValues } from '../../runtime.ts';
import {
  AmountCurrency,
  AmountCurrencyFromJSON,
  AmountCurrencyFromJSONTyped,
  AmountCurrencyToJSON,
} from '../common/AmountCurrency.ts';
import {
  ListEmailEventsItemCandidates,
  ListEmailEventsItemCandidatesFromJSON,
  ListEmailEventsItemCandidatesFromJSONTyped,
  ListEmailEventsItemCandidatesToJSON,
} from './ListEmailEventsItemCandidates.ts';

export interface ListEmailEventsItem {
  id: string;
  platform?: string | null;
  event?: string | null;
  /**
   * What the email said, for the card line ("Possible sale on Grailed: <title>, $15").
   */
  title?: string | null;
  price?: AmountCurrency | null;
  detail?: string | null;
  createdAt: string;
  /**
   * The seller's listings it could be about. One = obvious; several = the seller picks.
   */
  candidates: Array<ListEmailEventsItemCandidates>;
  /**
   * The detected event the email was reported as (email_events.detected_event_id): the card's "Open in History".
   */
  detectedEventId?: string | null;
}

export function ListEmailEventsItemFromJSON(json: any): ListEmailEventsItem {
  return ListEmailEventsItemFromJSONTyped(json, false);
}

export function ListEmailEventsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListEmailEventsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'platform': !exists(json, 'platform') ? undefined : json['platform'],
    'event': !exists(json, 'event') ? undefined : json['event'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'price': !exists(json, 'price') ? undefined : AmountCurrencyFromJSON(json['price']),
    'detail': !exists(json, 'detail') ? undefined : json['detail'],
    'createdAt': json['createdAt'],
    'candidates': ((json['candidates'] as Array<any>).map(ListEmailEventsItemCandidatesFromJSON)),
    'detectedEventId': !exists(json, 'detectedEventId') ? undefined : json['detectedEventId'],
  };
}

export function ListEmailEventsItemToJSON(value?: ListEmailEventsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'platform': value.platform,
    'event': value.event,
    'title': value.title,
    'price': AmountCurrencyToJSON(value.price),
    'detail': value.detail,
    'createdAt': value.createdAt,
    'candidates': ((value.candidates as Array<any>).map(ListEmailEventsItemCandidatesToJSON)),
    'detectedEventId': value.detectedEventId,
  };
}

