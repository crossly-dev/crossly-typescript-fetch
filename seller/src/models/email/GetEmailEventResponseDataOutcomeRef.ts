import { exists, mapValues } from '../../runtime.ts';
export interface GetEmailEventResponseDataOutcomeRef {
  type: string;
  id: string;
}

export function GetEmailEventResponseDataOutcomeRefFromJSON(json: any): GetEmailEventResponseDataOutcomeRef {
  return GetEmailEventResponseDataOutcomeRefFromJSONTyped(json, false);
}

export function GetEmailEventResponseDataOutcomeRefFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetEmailEventResponseDataOutcomeRef {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'type': json['type'],
    'id': json['id'],
  };
}

export function GetEmailEventResponseDataOutcomeRefToJSON(value?: GetEmailEventResponseDataOutcomeRef | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'type': value.type,
    'id': value.id,
  };
}

