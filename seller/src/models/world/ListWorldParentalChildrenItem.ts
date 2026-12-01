import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldParentalChildrenItemControls,
  ListWorldParentalChildrenItemControlsFromJSON,
  ListWorldParentalChildrenItemControlsFromJSONTyped,
  ListWorldParentalChildrenItemControlsToJSON,
} from './ListWorldParentalChildrenItemControls.ts';
import {
  ListWorldParentalChildrenItemPlaytime,
  ListWorldParentalChildrenItemPlaytimeFromJSON,
  ListWorldParentalChildrenItemPlaytimeFromJSONTyped,
  ListWorldParentalChildrenItemPlaytimeToJSON,
} from './ListWorldParentalChildrenItemPlaytime.ts';

export interface ListWorldParentalChildrenItem {
  userId: string;
  name: string;
  ageYears?: number | null;
  /**
   * Controls stop at 18.
   */
  applies: boolean;
  linkedAt?: string | null;
  controls: ListWorldParentalChildrenItemControls;
  spentThisMonthCents: number;
  pinLocked: boolean;
  playtime: ListWorldParentalChildrenItemPlaytime;
}

export function ListWorldParentalChildrenItemFromJSON(json: any): ListWorldParentalChildrenItem {
  return ListWorldParentalChildrenItemFromJSONTyped(json, false);
}

export function ListWorldParentalChildrenItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldParentalChildrenItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userId': json['userId'],
    'name': json['name'],
    'ageYears': !exists(json, 'ageYears') ? undefined : json['ageYears'],
    'applies': json['applies'],
    'linkedAt': !exists(json, 'linkedAt') ? undefined : json['linkedAt'],
    'controls': ListWorldParentalChildrenItemControlsFromJSON(json['controls']),
    'spentThisMonthCents': json['spentThisMonthCents'],
    'pinLocked': json['pinLocked'],
    'playtime': ListWorldParentalChildrenItemPlaytimeFromJSON(json['playtime']),
  };
}

export function ListWorldParentalChildrenItemToJSON(value?: ListWorldParentalChildrenItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'userId': value.userId,
    'name': value.name,
    'ageYears': value.ageYears,
    'applies': value.applies,
    'linkedAt': value.linkedAt,
    'controls': ListWorldParentalChildrenItemControlsToJSON(value.controls),
    'spentThisMonthCents': value.spentThisMonthCents,
    'pinLocked': value.pinLocked,
    'playtime': ListWorldParentalChildrenItemPlaytimeToJSON(value.playtime),
  };
}

