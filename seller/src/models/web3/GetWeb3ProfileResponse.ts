import { exists, mapValues } from '../../runtime.ts';
import {
  GetWeb3ProfileResponseListings,
  GetWeb3ProfileResponseListingsFromJSON,
  GetWeb3ProfileResponseListingsFromJSONTyped,
  GetWeb3ProfileResponseListingsToJSON,
} from './GetWeb3ProfileResponseListings.ts';
import {
  GetWeb3ProfileResponseNfts,
  GetWeb3ProfileResponseNftsFromJSON,
  GetWeb3ProfileResponseNftsFromJSONTyped,
  GetWeb3ProfileResponseNftsToJSON,
} from './GetWeb3ProfileResponseNfts.ts';
import {
  ListWeb3ActivityItem,
  ListWeb3ActivityItemFromJSON,
  ListWeb3ActivityItemFromJSONTyped,
  ListWeb3ActivityItemToJSON,
} from './ListWeb3ActivityItem.ts';

export interface GetWeb3ProfileResponse {
  address: string;
  family: GetWeb3ProfileResponseFamilyEnum;
  /**
   * Linked to a Crossly account (never says which).
   */
  onCrossly: boolean;
  nfts: Array<GetWeb3ProfileResponseNfts>;
  listings: Array<GetWeb3ProfileResponseListings>;
  activity: Array<ListWeb3ActivityItem>;
}

export enum GetWeb3ProfileResponseFamilyEnum {
  Solana = 'solana',
  Evm = 'evm'
}

export function GetWeb3ProfileResponseFromJSON(json: any): GetWeb3ProfileResponse {
  return GetWeb3ProfileResponseFromJSONTyped(json, false);
}

export function GetWeb3ProfileResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3ProfileResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'address': json['address'],
    'family': json['family'],
    'onCrossly': json['onCrossly'],
    'nfts': ((json['nfts'] as Array<any>).map(GetWeb3ProfileResponseNftsFromJSON)),
    'listings': ((json['listings'] as Array<any>).map(GetWeb3ProfileResponseListingsFromJSON)),
    'activity': ((json['activity'] as Array<any>).map(ListWeb3ActivityItemFromJSON)),
  };
}

export function GetWeb3ProfileResponseToJSON(value?: GetWeb3ProfileResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'address': value.address,
    'family': value.family,
    'onCrossly': value.onCrossly,
    'nfts': ((value.nfts as Array<any>).map(GetWeb3ProfileResponseNftsToJSON)),
    'listings': ((value.listings as Array<any>).map(GetWeb3ProfileResponseListingsToJSON)),
    'activity': ((value.activity as Array<any>).map(ListWeb3ActivityItemToJSON)),
  };
}

