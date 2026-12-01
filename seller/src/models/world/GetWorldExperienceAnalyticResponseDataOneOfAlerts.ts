import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceAnalyticResponseDataOneOfAlerts {
  id: string;
  kind: string;
  severity: string;
  message: string;
  firedAt: string;
}

export function GetWorldExperienceAnalyticResponseDataOneOfAlertsFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOfAlerts {
  return GetWorldExperienceAnalyticResponseDataOneOfAlertsFromJSONTyped(json, false);
}

export function GetWorldExperienceAnalyticResponseDataOneOfAlertsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOfAlerts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'severity': json['severity'],
    'message': json['message'],
    'firedAt': json['firedAt'],
  };
}

export function GetWorldExperienceAnalyticResponseDataOneOfAlertsToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOfAlerts | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'severity': value.severity,
    'message': value.message,
    'firedAt': value.firedAt,
  };
}

