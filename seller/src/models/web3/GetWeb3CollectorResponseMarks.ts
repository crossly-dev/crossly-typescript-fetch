import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3CollectorResponseMarks {
  chain: string;
  contract: string;
  tokenId: string;
  source: GetWeb3CollectorResponseMarksSourceEnum;
  boughtAt: string;
  /**
   * The relist reward is still to be earned on its first Crossly-book sale.
   */
  relistReward: boolean;
}

export enum GetWeb3CollectorResponseMarksSourceEnum {
  Crossly = 'crossly',
  Card = 'card',
  Rarible = 'rarible',
  MagicEden = 'magic_eden',
  Tensor = 'tensor'
}

export function GetWeb3CollectorResponseMarksFromJSON(json: any): GetWeb3CollectorResponseMarks {
  return GetWeb3CollectorResponseMarksFromJSONTyped(json, false);
}

export function GetWeb3CollectorResponseMarksFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CollectorResponseMarks {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': json['chain'],
    'contract': json['contract'],
    'tokenId': json['tokenId'],
    'source': json['source'],
    'boughtAt': json['boughtAt'],
    'relistReward': json['relistReward'],
  };
}

export function GetWeb3CollectorResponseMarksToJSON(value?: GetWeb3CollectorResponseMarks | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'chain': value.chain,
    'contract': value.contract,
    'tokenId': value.tokenId,
    'source': value.source,
    'boughtAt': value.boughtAt,
    'relistReward': value.relistReward,
  };
}

