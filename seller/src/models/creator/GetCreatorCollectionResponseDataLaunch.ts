import { exists, mapValues } from '../../runtime.ts';
import {
  ContractName,
  ContractNameFromJSON,
  ContractNameFromJSONTyped,
  ContractNameToJSON,
} from '../common/ContractName.ts';
import {
  NameObject2,
  NameObject2FromJSON,
  NameObject2FromJSONTyped,
  NameObject2ToJSON,
} from '../common/NameObject2.ts';

export interface GetCreatorCollectionResponseDataLaunch {
  id: string;
  chain: GetCreatorCollectionResponseDataLaunchChainEnum;
  contract?: string | null;
  status: GetCreatorCollectionResponseDataLaunchStatusEnum;
  name: string;
  symbol: string;
  description?: string | null;
  imageUrl?: string | null;
  maxSupply: number;
  minted: number;
  priceWei: string;
  holderStart?: string | null;
  publicStart: string;
  endTime?: string | null;
  holderGate?: ContractName | null;
  maxPerWallet: number;
  royaltyBps: number;
  platformBps: number;
  phase: GetCreatorCollectionResponseDataLaunchPhaseEnum;
  creator: NameObject2;
  /**
   * Card checkout (Crossmint) is set up and the collection is verified there.
   */
  card: boolean;
  /**
   * The creator set an early-phase allowlist (check a wallet with /launch/:id/allowlist/:address).
   */
  allowlist: boolean;
  /**
   * Per-token art has been revealed.
   */
  revealed: boolean;
  /**
   * Creator Studio (migration 1163): the card set this collection takes on chain, and the creations it mints.
   */
  cardSetId?: string | null;
  creationRefs?: Array<string> | null;
  /**
   * Migration 1178 (R-studio-15): what holding a token gets you, decided at mint (shared/creator/holder-perks).
   */
  holderPerks?: Array<any> | null;
}

export enum GetCreatorCollectionResponseDataLaunchChainEnum {
  Ethereum = 'ethereum',
  Base = 'base',
  Polygon = 'polygon',
  Arbitrum = 'arbitrum',
  Optimism = 'optimism',
  Solana = 'solana'
}/**
*/
export enum GetCreatorCollectionResponseDataLaunchStatusEnum {
  Draft = 'draft',
  Live = 'live',
  Failed = 'failed',
  Deploying = 'deploying'
}/**
*/
export enum GetCreatorCollectionResponseDataLaunchPhaseEnum {
  Upcoming = 'upcoming',
  Public = 'public',
  Ended = 'ended',
  Holder = 'holder',
  SoldOut = 'sold_out'
}

export function GetCreatorCollectionResponseDataLaunchFromJSON(json: any): GetCreatorCollectionResponseDataLaunch {
  return GetCreatorCollectionResponseDataLaunchFromJSONTyped(json, false);
}

export function GetCreatorCollectionResponseDataLaunchFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCollectionResponseDataLaunch {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'chain': json['chain'],
    'contract': !exists(json, 'contract') ? undefined : json['contract'],
    'status': json['status'],
    'name': json['name'],
    'symbol': json['symbol'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'maxSupply': json['maxSupply'],
    'minted': json['minted'],
    'priceWei': json['priceWei'],
    'holderStart': !exists(json, 'holderStart') ? undefined : json['holderStart'],
    'publicStart': json['publicStart'],
    'endTime': !exists(json, 'endTime') ? undefined : json['endTime'],
    'holderGate': !exists(json, 'holderGate') ? undefined : ContractNameFromJSON(json['holderGate']),
    'maxPerWallet': json['maxPerWallet'],
    'royaltyBps': json['royaltyBps'],
    'platformBps': json['platformBps'],
    'phase': json['phase'],
    'creator': NameObject2FromJSON(json['creator']),
    'card': json['card'],
    'allowlist': json['allowlist'],
    'revealed': json['revealed'],
    'cardSetId': !exists(json, 'cardSetId') ? undefined : json['cardSetId'],
    'creationRefs': !exists(json, 'creationRefs') ? undefined : json['creationRefs'],
    'holderPerks': !exists(json, 'holderPerks') ? undefined : json['holderPerks'],
  };
}

export function GetCreatorCollectionResponseDataLaunchToJSON(value?: GetCreatorCollectionResponseDataLaunch | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'chain': value.chain,
    'contract': value.contract,
    'status': value.status,
    'name': value.name,
    'symbol': value.symbol,
    'description': value.description,
    'imageUrl': value.imageUrl,
    'maxSupply': value.maxSupply,
    'minted': value.minted,
    'priceWei': value.priceWei,
    'holderStart': value.holderStart,
    'publicStart': value.publicStart,
    'endTime': value.endTime,
    'holderGate': ContractNameToJSON(value.holderGate),
    'maxPerWallet': value.maxPerWallet,
    'royaltyBps': value.royaltyBps,
    'platformBps': value.platformBps,
    'phase': value.phase,
    'creator': NameObject2ToJSON(value.creator),
    'card': value.card,
    'allowlist': value.allowlist,
    'revealed': value.revealed,
    'cardSetId': value.cardSetId,
    'creationRefs': value.creationRefs,
    'holderPerks': value.holderPerks,
  };
}

