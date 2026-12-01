import { exists, mapValues } from '../../runtime.ts';
/**
 * An NFT collection (a chain + address), or a COSM design: `{ chain: 'cosm', address: <cosmetic id> }`.
 */
export interface ListWorldCapabilityDeclarationsItemDeclarationCollection {
  chain: ListWorldCapabilityDeclarationsItemDeclarationCollectionChainEnum;
  address: string;
}

export enum ListWorldCapabilityDeclarationsItemDeclarationCollectionChainEnum {
  Ethereum = 'ethereum',
  Base = 'base',
  Polygon = 'polygon',
  Arbitrum = 'arbitrum',
  Optimism = 'optimism',
  Solana = 'solana',
  Cosm = 'cosm'
}

export function ListWorldCapabilityDeclarationsItemDeclarationCollectionFromJSON(json: any): ListWorldCapabilityDeclarationsItemDeclarationCollection {
  return ListWorldCapabilityDeclarationsItemDeclarationCollectionFromJSONTyped(json, false);
}

export function ListWorldCapabilityDeclarationsItemDeclarationCollectionFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldCapabilityDeclarationsItemDeclarationCollection {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': json['chain'],
    'address': json['address'],
  };
}

export function ListWorldCapabilityDeclarationsItemDeclarationCollectionToJSON(value?: ListWorldCapabilityDeclarationsItemDeclarationCollection | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'chain': value.chain,
    'address': value.address,
  };
}

