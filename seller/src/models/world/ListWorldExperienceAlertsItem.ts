import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldExperienceAlertsItem {
  id: string;
  kind: string;
  severity: string;
  message: string;
  data: { [key: string]: any; };
  firedAt: string;
  delivered: boolean;
  suppressed?: string | null;
  acknowledgedAt?: string | null;
}

export function ListWorldExperienceAlertsItemFromJSON(json: any): ListWorldExperienceAlertsItem {
  return ListWorldExperienceAlertsItemFromJSONTyped(json, false);
}

export function ListWorldExperienceAlertsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceAlertsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'severity': json['severity'],
    'message': json['message'],
    'data': json['data'],
    'firedAt': json['firedAt'],
    'delivered': json['delivered'],
    'suppressed': !exists(json, 'suppressed') ? undefined : json['suppressed'],
    'acknowledgedAt': !exists(json, 'acknowledgedAt') ? undefined : json['acknowledgedAt'],
  };
}

export function ListWorldExperienceAlertsItemToJSON(value?: ListWorldExperienceAlertsItem | null): any {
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
    'data': value.data,
    'firedAt': value.firedAt,
    'delivered': value.delivered,
    'suppressed': value.suppressed,
    'acknowledgedAt': value.acknowledgedAt,
  };
}

