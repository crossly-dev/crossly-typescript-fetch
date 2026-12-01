import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3ResolveResponse {
  chain: GetWeb3ResolveResponseChainEnum;
  contract: string;
  slug: string;
}

export enum GetWeb3ResolveResponseChainEnum {
  Ethereum = 'ethereum',
  Base = 'base',
  Polygon = 'polygon',
  Arbitrum = 'arbitrum',
  Optimism = 'optimism',
  Solana = 'solana'
}

export function GetWeb3ResolveResponseFromJSON(json: any): GetWeb3ResolveResponse {
  return GetWeb3ResolveResponseFromJSONTyped(json, false);
}

export function GetWeb3ResolveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3ResolveResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': json['chain'],
    'contract': json['contract'],
    'slug': json['slug'],
  };
}

export function GetWeb3ResolveResponseToJSON(value?: GetWeb3ResolveResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'chain': value.chain,
    'contract': value.contract,
    'slug': value.slug,
  };
}

