import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketOptionComboRfqResponseAnswers,
  GetVaultMarketOptionComboRfqResponseAnswersFromJSON,
  GetVaultMarketOptionComboRfqResponseAnswersFromJSONTyped,
  GetVaultMarketOptionComboRfqResponseAnswersToJSON,
} from './GetVaultMarketOptionComboRfqResponseAnswers.ts';
import {
  ListVaultMarketOptionCombosItemLegs,
  ListVaultMarketOptionCombosItemLegsFromJSON,
  ListVaultMarketOptionCombosItemLegsFromJSONTyped,
  ListVaultMarketOptionCombosItemLegsToJSON,
} from './ListVaultMarketOptionCombosItemLegs.ts';

export interface GetVaultMarketOptionComboRfqResponse {
  id: string;
  strategy: string;
  comboKey: string;
  legs: Array<ListVaultMarketOptionCombosItemLegs>;
  side: GetVaultMarketOptionComboRfqResponseSideEnum;
  qtyMilli: number;
  status: GetVaultMarketOptionComboRfqResponseStatusEnum;
  expiresAt: string;
  mine: boolean;
  limitCents?: number | null;
  answers: Array<GetVaultMarketOptionComboRfqResponseAnswers>;
}

export enum GetVaultMarketOptionComboRfqResponseSideEnum {
  Buy = 'buy',
  Sell = 'sell'
}/**
*/
export enum GetVaultMarketOptionComboRfqResponseStatusEnum {
  Expired = 'expired',
  Cancelled = 'cancelled',
  Open = 'open',
  Filled = 'filled'
}

export function GetVaultMarketOptionComboRfqResponseFromJSON(json: any): GetVaultMarketOptionComboRfqResponse {
  return GetVaultMarketOptionComboRfqResponseFromJSONTyped(json, false);
}

export function GetVaultMarketOptionComboRfqResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionComboRfqResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'strategy': json['strategy'],
    'comboKey': json['comboKey'],
    'legs': ((json['legs'] as Array<any>).map(ListVaultMarketOptionCombosItemLegsFromJSON)),
    'side': json['side'],
    'qtyMilli': json['qtyMilli'],
    'status': json['status'],
    'expiresAt': json['expiresAt'],
    'mine': json['mine'],
    'limitCents': !exists(json, 'limitCents') ? undefined : json['limitCents'],
    'answers': ((json['answers'] as Array<any>).map(GetVaultMarketOptionComboRfqResponseAnswersFromJSON)),
  };
}

export function GetVaultMarketOptionComboRfqResponseToJSON(value?: GetVaultMarketOptionComboRfqResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'strategy': value.strategy,
    'comboKey': value.comboKey,
    'legs': ((value.legs as Array<any>).map(ListVaultMarketOptionCombosItemLegsToJSON)),
    'side': value.side,
    'qtyMilli': value.qtyMilli,
    'status': value.status,
    'expiresAt': value.expiresAt,
    'mine': value.mine,
    'limitCents': value.limitCents,
    'answers': ((value.answers as Array<any>).map(GetVaultMarketOptionComboRfqResponseAnswersToJSON)),
  };
}

