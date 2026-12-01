import { exists, mapValues } from '../../runtime.ts';
export interface GetDetectedEventRuleResponseDataSituationChoices {
  id: string;
  label: string;
  description: string;
  recommended: boolean;
  body: { [key: string]: any; };
}

export function GetDetectedEventRuleResponseDataSituationChoicesFromJSON(json: any): GetDetectedEventRuleResponseDataSituationChoices {
  return GetDetectedEventRuleResponseDataSituationChoicesFromJSONTyped(json, false);
}

export function GetDetectedEventRuleResponseDataSituationChoicesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDetectedEventRuleResponseDataSituationChoices {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'label': json['label'],
    'description': json['description'],
    'recommended': json['recommended'],
    'body': json['body'],
  };
}

export function GetDetectedEventRuleResponseDataSituationChoicesToJSON(value?: GetDetectedEventRuleResponseDataSituationChoices | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'label': value.label,
    'description': value.description,
    'recommended': value.recommended,
    'body': value.body,
  };
}

