import { exists, mapValues } from '../../runtime.ts';
export interface GetGameEventSummaryResponseDataOneOfWinners {
  place: number;
  name: string;
  finishedAt: string;
}

export function GetGameEventSummaryResponseDataOneOfWinnersFromJSON(json: any): GetGameEventSummaryResponseDataOneOfWinners {
  return GetGameEventSummaryResponseDataOneOfWinnersFromJSONTyped(json, false);
}

export function GetGameEventSummaryResponseDataOneOfWinnersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGameEventSummaryResponseDataOneOfWinners {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'place': json['place'],
    'name': json['name'],
    'finishedAt': json['finishedAt'],
  };
}

export function GetGameEventSummaryResponseDataOneOfWinnersToJSON(value?: GetGameEventSummaryResponseDataOneOfWinners | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'place': value.place,
    'name': value.name,
    'finishedAt': value.finishedAt,
  };
}

