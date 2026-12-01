import { exists, mapValues } from '../../runtime.ts';
import {
  ListChannelAccountsItemCapabilitiesOutOfStockActionsItem,
  ListChannelAccountsItemCapabilitiesOutOfStockActionsItemFromJSON,
  ListChannelAccountsItemCapabilitiesOutOfStockActionsItemFromJSONTyped,
  ListChannelAccountsItemCapabilitiesOutOfStockActionsItemToJSON,
} from './ListChannelAccountsItemCapabilitiesOutOfStockActionsItem.ts';

export interface ListChannelAccountsItemCapabilities {
  outOfStockActions: Array<ListChannelAccountsItemCapabilitiesOutOfStockActionsItem>;
  nativeQuantity: boolean;
}

export function ListChannelAccountsItemCapabilitiesFromJSON(json: any): ListChannelAccountsItemCapabilities {
  return ListChannelAccountsItemCapabilitiesFromJSONTyped(json, false);
}

export function ListChannelAccountsItemCapabilitiesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListChannelAccountsItemCapabilities {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'outOfStockActions': ((json['outOfStockActions'] as Array<any>).map(ListChannelAccountsItemCapabilitiesOutOfStockActionsItemFromJSON)),
    'nativeQuantity': json['nativeQuantity'],
  };
}

export function ListChannelAccountsItemCapabilitiesToJSON(value?: ListChannelAccountsItemCapabilities | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'outOfStockActions': ((value.outOfStockActions as Array<any>).map(ListChannelAccountsItemCapabilitiesOutOfStockActionsItemToJSON)),
    'nativeQuantity': value.nativeQuantity,
  };
}

