import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWeb3OrderRequestComponents,
  CreateWeb3OrderRequestComponentsFromJSON,
  CreateWeb3OrderRequestComponentsFromJSONTyped,
  CreateWeb3OrderRequestComponentsToJSON,
} from './CreateWeb3OrderRequestComponents.ts';
import {
  CreateWeb3OrderRequestCriteria,
  CreateWeb3OrderRequestCriteriaFromJSON,
  CreateWeb3OrderRequestCriteriaFromJSONTyped,
  CreateWeb3OrderRequestCriteriaToJSON,
} from './CreateWeb3OrderRequestCriteria.ts';

export interface CreateWeb3OrderRequest {
  chain: CreateWeb3OrderRequestChainEnum;
  signature: string;
  components: CreateWeb3OrderRequestComponents;
  criteria?: CreateWeb3OrderRequestCriteria;
  /**
   * A private listing: the one wallet that may buy it.
   */
  reservedFor?: string;
}

export enum CreateWeb3OrderRequestChainEnum {
  Ethereum = 'ethereum',
  Base = 'base',
  Polygon = 'polygon',
  Arbitrum = 'arbitrum',
  Optimism = 'optimism',
  Solana = 'solana'
}

export function CreateWeb3OrderRequestFromJSON(json: any): CreateWeb3OrderRequest {
  return CreateWeb3OrderRequestFromJSONTyped(json, false);
}

export function CreateWeb3OrderRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3OrderRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': json['chain'],
    'signature': json['signature'],
    'components': CreateWeb3OrderRequestComponentsFromJSON(json['components']),
    'criteria': !exists(json, 'criteria') ? undefined : CreateWeb3OrderRequestCriteriaFromJSON(json['criteria']),
    'reservedFor': !exists(json, 'reservedFor') ? undefined : json['reservedFor'],
  };
}

export function CreateWeb3OrderRequestToJSON(value?: CreateWeb3OrderRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'chain': value.chain,
    'signature': value.signature,
    'components': CreateWeb3OrderRequestComponentsToJSON(value.components),
    'criteria': CreateWeb3OrderRequestCriteriaToJSON(value.criteria),
    'reservedFor': value.reservedFor,
  };
}

