import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketIndexCommitteeMinutesItemDecisions {
  decision: string;
  vote?: string | null;
}

export function ListVaultMarketIndexCommitteeMinutesItemDecisionsFromJSON(json: any): ListVaultMarketIndexCommitteeMinutesItemDecisions {
  return ListVaultMarketIndexCommitteeMinutesItemDecisionsFromJSONTyped(json, false);
}

export function ListVaultMarketIndexCommitteeMinutesItemDecisionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketIndexCommitteeMinutesItemDecisions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'decision': json['decision'],
    'vote': !exists(json, 'vote') ? undefined : json['vote'],
  };
}

export function ListVaultMarketIndexCommitteeMinutesItemDecisionsToJSON(value?: ListVaultMarketIndexCommitteeMinutesItemDecisions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'decision': value.decision,
    'vote': value.vote,
  };
}

