import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceAnalyticResponseDataOneOf6Totals {
  servers: number;
  crashes: number;
  sessions: number;
  errorSessions: number;
  crashRate?: number | null;
  errorSessionRate?: number | null;
  tickP95?: number | null;
}

export function GetWorldExperienceAnalyticResponseDataOneOf6TotalsFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOf6Totals {
  return GetWorldExperienceAnalyticResponseDataOneOf6TotalsFromJSONTyped(json, false);
}

export function GetWorldExperienceAnalyticResponseDataOneOf6TotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOf6Totals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'servers': json['servers'],
    'crashes': json['crashes'],
    'sessions': json['sessions'],
    'errorSessions': json['errorSessions'],
    'crashRate': !exists(json, 'crashRate') ? undefined : json['crashRate'],
    'errorSessionRate': !exists(json, 'errorSessionRate') ? undefined : json['errorSessionRate'],
    'tickP95': !exists(json, 'tickP95') ? undefined : json['tickP95'],
  };
}

export function GetWorldExperienceAnalyticResponseDataOneOf6TotalsToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOf6Totals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'servers': value.servers,
    'crashes': value.crashes,
    'sessions': value.sessions,
    'errorSessions': value.errorSessions,
    'crashRate': value.crashRate,
    'errorSessionRate': value.errorSessionRate,
    'tickP95': value.tickP95,
  };
}

