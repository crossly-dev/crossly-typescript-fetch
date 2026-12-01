import { exists, mapValues } from '../../runtime.ts';
import {
  GetBookNexusResponseDataStatesByChannel,
  GetBookNexusResponseDataStatesByChannelFromJSON,
  GetBookNexusResponseDataStatesByChannelFromJSONTyped,
  GetBookNexusResponseDataStatesByChannelToJSON,
} from './GetBookNexusResponseDataStatesByChannel.ts';
import {
  GetBookNexusResponseDataStatesThreshold,
  GetBookNexusResponseDataStatesThresholdFromJSON,
  GetBookNexusResponseDataStatesThresholdFromJSONTyped,
  GetBookNexusResponseDataStatesThresholdToJSON,
} from './GetBookNexusResponseDataStatesThreshold.ts';
import {
  GetBookNexusResponseDataStatesTrailing12,
  GetBookNexusResponseDataStatesTrailing12FromJSON,
  GetBookNexusResponseDataStatesTrailing12FromJSONTyped,
  GetBookNexusResponseDataStatesTrailing12ToJSON,
} from './GetBookNexusResponseDataStatesTrailing12.ts';

export interface GetBookNexusResponseDataStates {
  state: string;
  name: string;
  threshold?: GetBookNexusResponseDataStatesThreshold | null;
  /**
   * The seller's own state (tax profile): usually registered already.
   */
  homeState: boolean;
  trailing12: GetBookNexusResponseDataStatesTrailing12;
  calendarYear: GetBookNexusResponseDataStatesTrailing12;
  /**
   * The worse of the two windows.
   */
  status: GetBookNexusResponseDataStatesStatusEnum;
  progress: number;
  byChannel: GetBookNexusResponseDataStatesByChannel;
  /**
   * Trailing 12 months: sales to buyers with a resale (or other) exemption, left out of the totals above.
   */
  exemptSalesCents: number;
  exemptTransactions: number;
}

export enum GetBookNexusResponseDataStatesStatusEnum {
  Below = 'below',
  Approaching = 'approaching',
  Over = 'over'
}

export function GetBookNexusResponseDataStatesFromJSON(json: any): GetBookNexusResponseDataStates {
  return GetBookNexusResponseDataStatesFromJSONTyped(json, false);
}

export function GetBookNexusResponseDataStatesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookNexusResponseDataStates {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'state': json['state'],
    'name': json['name'],
    'threshold': !exists(json, 'threshold') ? undefined : GetBookNexusResponseDataStatesThresholdFromJSON(json['threshold']),
    'homeState': json['homeState'],
    'trailing12': GetBookNexusResponseDataStatesTrailing12FromJSON(json['trailing12']),
    'calendarYear': GetBookNexusResponseDataStatesTrailing12FromJSON(json['calendarYear']),
    'status': json['status'],
    'progress': json['progress'],
    'byChannel': GetBookNexusResponseDataStatesByChannelFromJSON(json['byChannel']),
    'exemptSalesCents': json['exemptSalesCents'],
    'exemptTransactions': json['exemptTransactions'],
  };
}

export function GetBookNexusResponseDataStatesToJSON(value?: GetBookNexusResponseDataStates | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'state': value.state,
    'name': value.name,
    'threshold': GetBookNexusResponseDataStatesThresholdToJSON(value.threshold),
    'homeState': value.homeState,
    'trailing12': GetBookNexusResponseDataStatesTrailing12ToJSON(value.trailing12),
    'calendarYear': GetBookNexusResponseDataStatesTrailing12ToJSON(value.calendarYear),
    'status': value.status,
    'progress': value.progress,
    'byChannel': GetBookNexusResponseDataStatesByChannelToJSON(value.byChannel),
    'exemptSalesCents': value.exemptSalesCents,
    'exemptTransactions': value.exemptTransactions,
  };
}

