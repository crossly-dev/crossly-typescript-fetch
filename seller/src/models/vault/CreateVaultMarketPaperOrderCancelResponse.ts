import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketPaperOrdersItem,
  ListVaultMarketPaperOrdersItemFromJSON,
  ListVaultMarketPaperOrdersItemFromJSONTyped,
  ListVaultMarketPaperOrdersItemToJSON,
} from './ListVaultMarketPaperOrdersItem.ts';

export interface CreateVaultMarketPaperOrderCancelResponse {
  playMoney: boolean;
  label: string;
  order: ListVaultMarketPaperOrdersItem;
}

export function CreateVaultMarketPaperOrderCancelResponseFromJSON(json: any): CreateVaultMarketPaperOrderCancelResponse {
  return CreateVaultMarketPaperOrderCancelResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketPaperOrderCancelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPaperOrderCancelResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'playMoney': json['playMoney'],
    'label': json['label'],
    'order': ListVaultMarketPaperOrdersItemFromJSON(json['order']),
  };
}

export function CreateVaultMarketPaperOrderCancelResponseToJSON(value?: CreateVaultMarketPaperOrderCancelResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'playMoney': value.playMoney,
    'label': value.label,
    'order': ListVaultMarketPaperOrdersItemToJSON(value.order),
  };
}

