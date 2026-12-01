import { exists, mapValues } from '../../runtime.ts';
export interface GetDaoSubjectParticipationResponseDataPower {
  proposalId: string;
  title: string;
  /**
   * When the snapshot froze: the proposal's open (its row's creation as a fallback).
   */
  at: string;
  weight: string;
  totalVotingPower: string;
  /**
   * weight / total in bps; null when the total is 0.
   */
  shareBps?: number | null;
}

export function GetDaoSubjectParticipationResponseDataPowerFromJSON(json: any): GetDaoSubjectParticipationResponseDataPower {
  return GetDaoSubjectParticipationResponseDataPowerFromJSONTyped(json, false);
}

export function GetDaoSubjectParticipationResponseDataPowerFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDaoSubjectParticipationResponseDataPower {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'proposalId': json['proposalId'],
    'title': json['title'],
    'at': json['at'],
    'weight': json['weight'],
    'totalVotingPower': json['totalVotingPower'],
    'shareBps': !exists(json, 'shareBps') ? undefined : json['shareBps'],
  };
}

export function GetDaoSubjectParticipationResponseDataPowerToJSON(value?: GetDaoSubjectParticipationResponseDataPower | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'proposalId': value.proposalId,
    'title': value.title,
    'at': value.at,
    'weight': value.weight,
    'totalVotingPower': value.totalVotingPower,
    'shareBps': value.shareBps,
  };
}

