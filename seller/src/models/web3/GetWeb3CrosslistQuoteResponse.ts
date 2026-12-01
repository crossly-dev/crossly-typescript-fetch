import { exists, mapValues } from '../../runtime.ts';
import {
  GetWeb3CrosslistQuoteResponseCrossly,
  GetWeb3CrosslistQuoteResponseCrosslyFromJSON,
  GetWeb3CrosslistQuoteResponseCrosslyFromJSONTyped,
  GetWeb3CrosslistQuoteResponseCrosslyToJSON,
} from './GetWeb3CrosslistQuoteResponseCrossly.ts';
import {
  GetWeb3CrosslistQuoteResponseOpensea,
  GetWeb3CrosslistQuoteResponseOpenseaFromJSON,
  GetWeb3CrosslistQuoteResponseOpenseaFromJSONTyped,
  GetWeb3CrosslistQuoteResponseOpenseaToJSON,
} from './GetWeb3CrosslistQuoteResponseOpensea.ts';
import {
  GetWeb3CrosslistQuoteResponseRarible,
  GetWeb3CrosslistQuoteResponseRaribleFromJSON,
  GetWeb3CrosslistQuoteResponseRaribleFromJSONTyped,
  GetWeb3CrosslistQuoteResponseRaribleToJSON,
} from './GetWeb3CrosslistQuoteResponseRarible.ts';
import {
  GetWeb3CrosslistQuoteResponseTensor,
  GetWeb3CrosslistQuoteResponseTensorFromJSON,
  GetWeb3CrosslistQuoteResponseTensorFromJSONTyped,
  GetWeb3CrosslistQuoteResponseTensorToJSON,
} from './GetWeb3CrosslistQuoteResponseTensor.ts';

export interface GetWeb3CrosslistQuoteResponse {
  chain: GetWeb3CrosslistQuoteResponseChainEnum;
  crossly: GetWeb3CrosslistQuoteResponseCrossly;
  opensea: GetWeb3CrosslistQuoteResponseOpensea;
  tensor: GetWeb3CrosslistQuoteResponseTensor;
  magicEden: GetWeb3CrosslistQuoteResponseTensor;
  rarible: GetWeb3CrosslistQuoteResponseRarible;
}

export enum GetWeb3CrosslistQuoteResponseChainEnum {
  Ethereum = 'ethereum',
  Base = 'base',
  Polygon = 'polygon',
  Arbitrum = 'arbitrum',
  Optimism = 'optimism',
  Solana = 'solana'
}

export function GetWeb3CrosslistQuoteResponseFromJSON(json: any): GetWeb3CrosslistQuoteResponse {
  return GetWeb3CrosslistQuoteResponseFromJSONTyped(json, false);
}

export function GetWeb3CrosslistQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CrosslistQuoteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': json['chain'],
    'crossly': GetWeb3CrosslistQuoteResponseCrosslyFromJSON(json['crossly']),
    'opensea': GetWeb3CrosslistQuoteResponseOpenseaFromJSON(json['opensea']),
    'tensor': GetWeb3CrosslistQuoteResponseTensorFromJSON(json['tensor']),
    'magicEden': GetWeb3CrosslistQuoteResponseTensorFromJSON(json['magicEden']),
    'rarible': GetWeb3CrosslistQuoteResponseRaribleFromJSON(json['rarible']),
  };
}

export function GetWeb3CrosslistQuoteResponseToJSON(value?: GetWeb3CrosslistQuoteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'chain': value.chain,
    'crossly': GetWeb3CrosslistQuoteResponseCrosslyToJSON(value.crossly),
    'opensea': GetWeb3CrosslistQuoteResponseOpenseaToJSON(value.opensea),
    'tensor': GetWeb3CrosslistQuoteResponseTensorToJSON(value.tensor),
    'magicEden': GetWeb3CrosslistQuoteResponseTensorToJSON(value.magicEden),
    'rarible': GetWeb3CrosslistQuoteResponseRaribleToJSON(value.rarible),
  };
}

