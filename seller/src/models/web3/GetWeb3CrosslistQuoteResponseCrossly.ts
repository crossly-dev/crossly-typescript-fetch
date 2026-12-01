import { exists, mapValues } from '../../runtime.ts';
/**
 * EVM: the Seaport book (needs the fee recipient). Solana: Crossly's Auction House (needs the house); `pnft` = it can settle programmable NFTs.
 */
export interface GetWeb3CrosslistQuoteResponseCrossly {
  available: boolean;
  feeRecipient?: string | null;
  feeBps: number;
  pnft?: boolean | null;
}

export function GetWeb3CrosslistQuoteResponseCrosslyFromJSON(json: any): GetWeb3CrosslistQuoteResponseCrossly {
  return GetWeb3CrosslistQuoteResponseCrosslyFromJSONTyped(json, false);
}

export function GetWeb3CrosslistQuoteResponseCrosslyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CrosslistQuoteResponseCrossly {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'available': json['available'],
    'feeRecipient': !exists(json, 'feeRecipient') ? undefined : json['feeRecipient'],
    'feeBps': json['feeBps'],
    'pnft': !exists(json, 'pnft') ? undefined : json['pnft'],
  };
}

export function GetWeb3CrosslistQuoteResponseCrosslyToJSON(value?: GetWeb3CrosslistQuoteResponseCrossly | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'available': value.available,
    'feeRecipient': value.feeRecipient,
    'feeBps': value.feeBps,
    'pnft': value.pnft,
  };
}

