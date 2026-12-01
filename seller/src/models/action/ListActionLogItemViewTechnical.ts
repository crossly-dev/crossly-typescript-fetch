import { exists, mapValues } from '../../runtime.ts';
export interface ListActionLogItemViewTechnical {
  label: string;
  value: string;
}

export function ListActionLogItemViewTechnicalFromJSON(json: any): ListActionLogItemViewTechnical {
  return ListActionLogItemViewTechnicalFromJSONTyped(json, false);
}

export function ListActionLogItemViewTechnicalFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListActionLogItemViewTechnical {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'label': json['label'],
    'value': json['value'],
  };
}

export function ListActionLogItemViewTechnicalToJSON(value?: ListActionLogItemViewTechnical | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'label': value.label,
    'value': value.value,
  };
}

