import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketRfqItem,
  ListVaultMarketRfqItemFromJSON,
  ListVaultMarketRfqItemFromJSONTyped,
  ListVaultMarketRfqItemToJSON,
} from './ListVaultMarketRfqItem.ts';

export interface CreateVaultMarketRfqAcceptResponse {
  rfq: ListVaultMarketRfqItem;
  blockId?: string | null;
  filled: number;
  tradeIds: Array<string>;
  reason?: string | null;
}

export function CreateVaultMarketRfqAcceptResponseFromJSON(json: any): CreateVaultMarketRfqAcceptResponse {
  return CreateVaultMarketRfqAcceptResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketRfqAcceptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketRfqAcceptResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rfq': ListVaultMarketRfqItemFromJSON(json['rfq']),
    'blockId': !exists(json, 'blockId') ? undefined : json['blockId'],
    'filled': json['filled'],
    'tradeIds': json['tradeIds'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function CreateVaultMarketRfqAcceptResponseToJSON(value?: CreateVaultMarketRfqAcceptResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rfq': ListVaultMarketRfqItemToJSON(value.rfq),
    'blockId': value.blockId,
    'filled': value.filled,
    'tradeIds': value.tradeIds,
    'reason': value.reason,
  };
}

