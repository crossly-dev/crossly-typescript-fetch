import { exists, mapValues } from '../../runtime.ts';
import {
  ListBuyerPackOpeningsItemProofTierWeights,
  ListBuyerPackOpeningsItemProofTierWeightsFromJSON,
  ListBuyerPackOpeningsItemProofTierWeightsFromJSONTyped,
  ListBuyerPackOpeningsItemProofTierWeightsToJSON,
} from './ListBuyerPackOpeningsItemProofTierWeights.ts';

export interface ListBuyerPackOpeningsItemProof {
  serverSeedHash: string;
  serverSeed?: string | null;
  clientSeed: string;
  nonce: number;
  tierItemIds?: Array<string> | null;
  tierWeights?: Array<ListBuyerPackOpeningsItemProofTierWeights> | null;
  tierId?: string | null;
  poolItemId?: string | null;
}

export function ListBuyerPackOpeningsItemProofFromJSON(json: any): ListBuyerPackOpeningsItemProof {
  return ListBuyerPackOpeningsItemProofFromJSONTyped(json, false);
}

export function ListBuyerPackOpeningsItemProofFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerPackOpeningsItemProof {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'serverSeedHash': json['serverSeedHash'],
    'serverSeed': !exists(json, 'serverSeed') ? undefined : json['serverSeed'],
    'clientSeed': json['clientSeed'],
    'nonce': json['nonce'],
    'tierItemIds': !exists(json, 'tierItemIds') ? undefined : json['tierItemIds'],
    'tierWeights': !exists(json, 'tierWeights') ? undefined : (json['tierWeights'] === null ? null : (json['tierWeights'] as Array<any>).map(ListBuyerPackOpeningsItemProofTierWeightsFromJSON)),
    'tierId': !exists(json, 'tierId') ? undefined : json['tierId'],
    'poolItemId': !exists(json, 'poolItemId') ? undefined : json['poolItemId'],
  };
}

export function ListBuyerPackOpeningsItemProofToJSON(value?: ListBuyerPackOpeningsItemProof | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'serverSeedHash': value.serverSeedHash,
    'serverSeed': value.serverSeed,
    'clientSeed': value.clientSeed,
    'nonce': value.nonce,
    'tierItemIds': value.tierItemIds,
    'tierWeights': value.tierWeights === undefined ? undefined : (value.tierWeights === null ? null : (value.tierWeights as Array<any>).map(ListBuyerPackOpeningsItemProofTierWeightsToJSON)),
    'tierId': value.tierId,
    'poolItemId': value.poolItemId,
  };
}

