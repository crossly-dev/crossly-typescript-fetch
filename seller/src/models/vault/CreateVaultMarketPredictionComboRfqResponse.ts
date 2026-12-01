import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketPredictionComboRfqsItemLegs,
  ListVaultMarketPredictionComboRfqsItemLegsFromJSON,
  ListVaultMarketPredictionComboRfqsItemLegsFromJSONTyped,
  ListVaultMarketPredictionComboRfqsItemLegsToJSON,
} from './ListVaultMarketPredictionComboRfqsItemLegs.ts';
import {
  ListVaultMarketPredictionComboRfqsItemQuotes,
  ListVaultMarketPredictionComboRfqsItemQuotesFromJSON,
  ListVaultMarketPredictionComboRfqsItemQuotesFromJSONTyped,
  ListVaultMarketPredictionComboRfqsItemQuotesToJSON,
} from './ListVaultMarketPredictionComboRfqsItemQuotes.ts';

export interface CreateVaultMarketPredictionComboRfqResponse {
  words: string;
  id: string;
  venue: CreateVaultMarketPredictionComboRfqResponseVenueEnum;
  playMoney: boolean;
  legs: Array<ListVaultMarketPredictionComboRfqsItemLegs>;
  contracts: number;
  fairBps?: number | null;
  status: string;
  expiresAt: string;
  comboId?: string | null;
  mine: boolean;
  limitCents?: number | null;
  quotes: Array<ListVaultMarketPredictionComboRfqsItemQuotes>;
  createdAt: string;
}

export enum CreateVaultMarketPredictionComboRfqResponseVenueEnum {
  Self = 'self',
  Partner = 'partner',
  Paper = 'paper'
}

export function CreateVaultMarketPredictionComboRfqResponseFromJSON(json: any): CreateVaultMarketPredictionComboRfqResponse {
  return CreateVaultMarketPredictionComboRfqResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketPredictionComboRfqResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionComboRfqResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'words': json['words'],
    'id': json['id'],
    'venue': json['venue'],
    'playMoney': json['playMoney'],
    'legs': ((json['legs'] as Array<any>).map(ListVaultMarketPredictionComboRfqsItemLegsFromJSON)),
    'contracts': json['contracts'],
    'fairBps': !exists(json, 'fairBps') ? undefined : json['fairBps'],
    'status': json['status'],
    'expiresAt': json['expiresAt'],
    'comboId': !exists(json, 'comboId') ? undefined : json['comboId'],
    'mine': json['mine'],
    'limitCents': !exists(json, 'limitCents') ? undefined : json['limitCents'],
    'quotes': ((json['quotes'] as Array<any>).map(ListVaultMarketPredictionComboRfqsItemQuotesFromJSON)),
    'createdAt': json['createdAt'],
  };
}

export function CreateVaultMarketPredictionComboRfqResponseToJSON(value?: CreateVaultMarketPredictionComboRfqResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'words': value.words,
    'id': value.id,
    'venue': value.venue,
    'playMoney': value.playMoney,
    'legs': ((value.legs as Array<any>).map(ListVaultMarketPredictionComboRfqsItemLegsToJSON)),
    'contracts': value.contracts,
    'fairBps': value.fairBps,
    'status': value.status,
    'expiresAt': value.expiresAt,
    'comboId': value.comboId,
    'mine': value.mine,
    'limitCents': value.limitCents,
    'quotes': ((value.quotes as Array<any>).map(ListVaultMarketPredictionComboRfqsItemQuotesToJSON)),
    'createdAt': value.createdAt,
  };
}

