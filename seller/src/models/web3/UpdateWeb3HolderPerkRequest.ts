import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWeb3HolderPerkRequest {
  chain: UpdateWeb3HolderPerkRequestChainEnum;
  contract: string;
  percentOffBps: number;
  active?: boolean;
}

export enum UpdateWeb3HolderPerkRequestChainEnum {
  Ethereum = 'ethereum',
  Base = 'base',
  Polygon = 'polygon',
  Arbitrum = 'arbitrum',
  Optimism = 'optimism',
  Solana = 'solana'
}

export function UpdateWeb3HolderPerkRequestFromJSON(json: any): UpdateWeb3HolderPerkRequest {
  return UpdateWeb3HolderPerkRequestFromJSONTyped(json, false);
}

export function UpdateWeb3HolderPerkRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWeb3HolderPerkRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': json['chain'],
    'contract': json['contract'],
    'percentOffBps': json['percentOffBps'],
    'active': !exists(json, 'active') ? undefined : json['active'],
  };
}

export function UpdateWeb3HolderPerkRequestToJSON(value?: UpdateWeb3HolderPerkRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'chain': value.chain,
    'contract': value.contract,
    'percentOffBps': value.percentOffBps,
    'active': value.active,
  };
}

