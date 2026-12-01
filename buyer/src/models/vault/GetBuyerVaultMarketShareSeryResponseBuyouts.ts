import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerVaultMarketShareSeryResponseBuyoutsMyVote,
  GetBuyerVaultMarketShareSeryResponseBuyoutsMyVoteFromJSON,
  GetBuyerVaultMarketShareSeryResponseBuyoutsMyVoteFromJSONTyped,
  GetBuyerVaultMarketShareSeryResponseBuyoutsMyVoteToJSON,
} from './GetBuyerVaultMarketShareSeryResponseBuyoutsMyVote.ts';

export interface GetBuyerVaultMarketShareSeryResponseBuyouts {
  myVote?: GetBuyerVaultMarketShareSeryResponseBuyoutsMyVote | null;
  id: string;
  seriesId: string;
  kind: GetBuyerVaultMarketShareSeryResponseBuyoutsKindEnum;
  offerCents: number;
  markCents?: number | null;
  status: string;
  mine: boolean;
  totalShares: number;
  yesShares: number;
  noShares: number;
  opensAt?: string | null;
  closesAt?: string | null;
  fundBy?: string | null;
  decidedAt?: string | null;
  decision?: string | null;
  createdAt: string;
}

export enum GetBuyerVaultMarketShareSeryResponseBuyoutsKindEnum {
  Offer = 'offer',
  Reserve = 'reserve'
}

export function GetBuyerVaultMarketShareSeryResponseBuyoutsFromJSON(json: any): GetBuyerVaultMarketShareSeryResponseBuyouts {
  return GetBuyerVaultMarketShareSeryResponseBuyoutsFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketShareSeryResponseBuyoutsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareSeryResponseBuyouts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'myVote': !exists(json, 'myVote') ? undefined : GetBuyerVaultMarketShareSeryResponseBuyoutsMyVoteFromJSON(json['myVote']),
    'id': json['id'],
    'seriesId': json['seriesId'],
    'kind': json['kind'],
    'offerCents': json['offerCents'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'status': json['status'],
    'mine': json['mine'],
    'totalShares': json['totalShares'],
    'yesShares': json['yesShares'],
    'noShares': json['noShares'],
    'opensAt': !exists(json, 'opensAt') ? undefined : json['opensAt'],
    'closesAt': !exists(json, 'closesAt') ? undefined : json['closesAt'],
    'fundBy': !exists(json, 'fundBy') ? undefined : json['fundBy'],
    'decidedAt': !exists(json, 'decidedAt') ? undefined : json['decidedAt'],
    'decision': !exists(json, 'decision') ? undefined : json['decision'],
    'createdAt': json['createdAt'],
  };
}

export function GetBuyerVaultMarketShareSeryResponseBuyoutsToJSON(value?: GetBuyerVaultMarketShareSeryResponseBuyouts | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'myVote': GetBuyerVaultMarketShareSeryResponseBuyoutsMyVoteToJSON(value.myVote),
    'id': value.id,
    'seriesId': value.seriesId,
    'kind': value.kind,
    'offerCents': value.offerCents,
    'markCents': value.markCents,
    'status': value.status,
    'mine': value.mine,
    'totalShares': value.totalShares,
    'yesShares': value.yesShares,
    'noShares': value.noShares,
    'opensAt': value.opensAt,
    'closesAt': value.closesAt,
    'fundBy': value.fundBy,
    'decidedAt': value.decidedAt,
    'decision': value.decision,
    'createdAt': value.createdAt,
  };
}

