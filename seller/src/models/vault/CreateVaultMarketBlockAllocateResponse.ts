import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketBlocksItem,
  ListVaultMarketBlocksItemFromJSON,
  ListVaultMarketBlocksItemFromJSONTyped,
  ListVaultMarketBlocksItemToJSON,
} from './ListVaultMarketBlocksItem.ts';

export interface CreateVaultMarketBlockAllocateResponse {
  outcome: CreateVaultMarketBlockAllocateResponseOutcomeEnum;
  block: ListVaultMarketBlocksItem;
}

export enum CreateVaultMarketBlockAllocateResponseOutcomeEnum {
  None = 'none',
  Waiting = 'waiting',
  Allocated = 'allocated',
  NothingFilled = 'nothing_filled'
}

export function CreateVaultMarketBlockAllocateResponseFromJSON(json: any): CreateVaultMarketBlockAllocateResponse {
  return CreateVaultMarketBlockAllocateResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketBlockAllocateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketBlockAllocateResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'outcome': json['outcome'],
    'block': ListVaultMarketBlocksItemFromJSON(json['block']),
  };
}

export function CreateVaultMarketBlockAllocateResponseToJSON(value?: CreateVaultMarketBlockAllocateResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'outcome': value.outcome,
    'block': ListVaultMarketBlocksItemToJSON(value.block),
  };
}

