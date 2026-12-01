import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWeb3CrosslistRequestOrders,
  CreateWeb3CrosslistRequestOrdersFromJSON,
  CreateWeb3CrosslistRequestOrdersFromJSONTyped,
  CreateWeb3CrosslistRequestOrdersToJSON,
} from './CreateWeb3CrosslistRequestOrders.ts';

export interface CreateWeb3CrosslistRequest {
  chain: CreateWeb3CrosslistRequestChainEnum;
  orders: Array<CreateWeb3CrosslistRequestOrders>;
}

export enum CreateWeb3CrosslistRequestChainEnum {
  Ethereum = 'ethereum',
  Base = 'base',
  Polygon = 'polygon',
  Arbitrum = 'arbitrum',
  Optimism = 'optimism',
  Solana = 'solana'
}

export function CreateWeb3CrosslistRequestFromJSON(json: any): CreateWeb3CrosslistRequest {
  return CreateWeb3CrosslistRequestFromJSONTyped(json, false);
}

export function CreateWeb3CrosslistRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3CrosslistRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': json['chain'],
    'orders': ((json['orders'] as Array<any>).map(CreateWeb3CrosslistRequestOrdersFromJSON)),
  };
}

export function CreateWeb3CrosslistRequestToJSON(value?: CreateWeb3CrosslistRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'chain': value.chain,
    'orders': ((value.orders as Array<any>).map(CreateWeb3CrosslistRequestOrdersToJSON)),
  };
}

