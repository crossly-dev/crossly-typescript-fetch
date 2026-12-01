import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketShareCardsItemChange {
  bps?: number | null;
  /**
   * What the % is measured from.
   */
  since?: ListVaultMarketShareCardsItemChangeSinceEnum;
  sinceAt?: string | null;
  state: ListVaultMarketShareCardsItemChangeStateEnum;
  side?: ListVaultMarketShareCardsItemChangeSideEnum;
}

export enum ListVaultMarketShareCardsItemChangeSinceEnum {
  Fill = 'fill',
  Entry = 'entry',
  Cost = 'cost',
  Inception = 'inception'
}/**
*/
export enum ListVaultMarketShareCardsItemChangeStateEnum {
  Live = 'live',
  Open = 'open',
  Closed = 'closed',
  Sold = 'sold',
  Held = 'held',
  Gone = 'gone'
}/**
*/
export enum ListVaultMarketShareCardsItemChangeSideEnum {
  Short = 'short',
  Long = 'long',
  Own = 'own'
}

export function ListVaultMarketShareCardsItemChangeFromJSON(json: any): ListVaultMarketShareCardsItemChange {
  return ListVaultMarketShareCardsItemChangeFromJSONTyped(json, false);
}

export function ListVaultMarketShareCardsItemChangeFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareCardsItemChange {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bps': !exists(json, 'bps') ? undefined : json['bps'],
    'since': !exists(json, 'since') ? undefined : json['since'],
    'sinceAt': !exists(json, 'sinceAt') ? undefined : json['sinceAt'],
    'state': json['state'],
    'side': !exists(json, 'side') ? undefined : json['side'],
  };
}

export function ListVaultMarketShareCardsItemChangeToJSON(value?: ListVaultMarketShareCardsItemChange | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bps': value.bps,
    'since': value.since,
    'sinceAt': value.sinceAt,
    'state': value.state,
    'side': value.side,
  };
}

