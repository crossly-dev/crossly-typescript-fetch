import { exists, mapValues } from '../../runtime.ts';
import {
  ListTcgGamesItemStarters,
  ListTcgGamesItemStartersFromJSON,
  ListTcgGamesItemStartersFromJSONTyped,
  ListTcgGamesItemStartersToJSON,
} from './ListTcgGamesItemStarters.ts';
import {
  MinMax,
  MinMaxFromJSON,
  MinMaxFromJSONTyped,
  MinMaxToJSON,
} from '../common/MinMax.ts';

export interface ListTcgGamesItem {
  id: string;
  name: string;
  seats: MinMax;
  cards: number;
  starters: Array<ListTcgGamesItemStarters>;
}

export function ListTcgGamesItemFromJSON(json: any): ListTcgGamesItem {
  return ListTcgGamesItemFromJSONTyped(json, false);
}

export function ListTcgGamesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTcgGamesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'seats': MinMaxFromJSON(json['seats']),
    'cards': json['cards'],
    'starters': ((json['starters'] as Array<any>).map(ListTcgGamesItemStartersFromJSON)),
  };
}

export function ListTcgGamesItemToJSON(value?: ListTcgGamesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'seats': MinMaxToJSON(value.seats),
    'cards': value.cards,
    'starters': ((value.starters as Array<any>).map(ListTcgGamesItemStartersToJSON)),
  };
}

