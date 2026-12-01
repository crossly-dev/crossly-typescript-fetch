import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketPaperFillsItem,
  ListVaultMarketPaperFillsItemFromJSON,
  ListVaultMarketPaperFillsItemFromJSONTyped,
  ListVaultMarketPaperFillsItemToJSON,
} from './ListVaultMarketPaperFillsItem.ts';
import {
  ListVaultMarketPaperOrdersItem,
  ListVaultMarketPaperOrdersItemFromJSON,
  ListVaultMarketPaperOrdersItemFromJSONTyped,
  ListVaultMarketPaperOrdersItemToJSON,
} from './ListVaultMarketPaperOrdersItem.ts';

export interface CreateVaultMarketPaperOrderResponse {
  playMoney: boolean;
  label: string;
  order: ListVaultMarketPaperOrdersItem;
  fills: Array<ListVaultMarketPaperFillsItem>;
}

export function CreateVaultMarketPaperOrderResponseFromJSON(json: any): CreateVaultMarketPaperOrderResponse {
  return CreateVaultMarketPaperOrderResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketPaperOrderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPaperOrderResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'playMoney': json['playMoney'],
    'label': json['label'],
    'order': ListVaultMarketPaperOrdersItemFromJSON(json['order']),
    'fills': ((json['fills'] as Array<any>).map(ListVaultMarketPaperFillsItemFromJSON)),
  };
}

export function CreateVaultMarketPaperOrderResponseToJSON(value?: CreateVaultMarketPaperOrderResponse | null): any {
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
    'fills': ((value.fills as Array<any>).map(ListVaultMarketPaperFillsItemToJSON)),
  };
}

