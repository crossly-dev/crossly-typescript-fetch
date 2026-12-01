import { exists, mapValues } from '../../runtime.ts';
export interface ListingProposalResponseDataCounts {
  pending: number;
  failed: number;
  applied: number;
  rejected: number;
  blocked: number;
  total: number;
}

export function ListingProposalResponseDataCountsFromJSON(json: any): ListingProposalResponseDataCounts {
  return ListingProposalResponseDataCountsFromJSONTyped(json, false);
}

export function ListingProposalResponseDataCountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListingProposalResponseDataCounts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pending': json['pending'],
    'failed': json['failed'],
    'applied': json['applied'],
    'rejected': json['rejected'],
    'blocked': json['blocked'],
    'total': json['total'],
  };
}

export function ListingProposalResponseDataCountsToJSON(value?: ListingProposalResponseDataCounts | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'pending': value.pending,
    'failed': value.failed,
    'applied': value.applied,
    'rejected': value.rejected,
    'blocked': value.blocked,
    'total': value.total,
  };
}

