import { exists, mapValues } from '../../runtime.ts';
import {
  GetDaoSubjectParticipationResponseDataPower,
  GetDaoSubjectParticipationResponseDataPowerFromJSON,
  GetDaoSubjectParticipationResponseDataPowerFromJSONTyped,
  GetDaoSubjectParticipationResponseDataPowerToJSON,
} from './GetDaoSubjectParticipationResponseDataPower.ts';
import {
  GetDaoSubjectParticipationResponseDataSummary,
  GetDaoSubjectParticipationResponseDataSummaryFromJSON,
  GetDaoSubjectParticipationResponseDataSummaryFromJSONTyped,
  GetDaoSubjectParticipationResponseDataSummaryToJSON,
} from './GetDaoSubjectParticipationResponseDataSummary.ts';
import {
  GetDaoSubjectParticipationResponseDataVotes,
  GetDaoSubjectParticipationResponseDataVotesFromJSON,
  GetDaoSubjectParticipationResponseDataVotesFromJSONTyped,
  GetDaoSubjectParticipationResponseDataVotesToJSON,
} from './GetDaoSubjectParticipationResponseDataVotes.ts';

export interface GetDaoSubjectParticipationResponseData {
  summary: GetDaoSubjectParticipationResponseDataSummary;
  votes: Array<GetDaoSubjectParticipationResponseDataVotes>;
  power: Array<GetDaoSubjectParticipationResponseDataPower>;
}

export function GetDaoSubjectParticipationResponseDataFromJSON(json: any): GetDaoSubjectParticipationResponseData {
  return GetDaoSubjectParticipationResponseDataFromJSONTyped(json, false);
}

export function GetDaoSubjectParticipationResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDaoSubjectParticipationResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'summary': GetDaoSubjectParticipationResponseDataSummaryFromJSON(json['summary']),
    'votes': ((json['votes'] as Array<any>).map(GetDaoSubjectParticipationResponseDataVotesFromJSON)),
    'power': ((json['power'] as Array<any>).map(GetDaoSubjectParticipationResponseDataPowerFromJSON)),
  };
}

export function GetDaoSubjectParticipationResponseDataToJSON(value?: GetDaoSubjectParticipationResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'summary': GetDaoSubjectParticipationResponseDataSummaryToJSON(value.summary),
    'votes': ((value.votes as Array<any>).map(GetDaoSubjectParticipationResponseDataVotesToJSON)),
    'power': ((value.power as Array<any>).map(GetDaoSubjectParticipationResponseDataPowerToJSON)),
  };
}

