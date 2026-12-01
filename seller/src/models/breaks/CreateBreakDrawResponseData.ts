import { exists, mapValues } from '../../runtime.ts';
export interface CreateBreakDrawResponseData {
  assigned: number;
}

export function CreateBreakDrawResponseDataFromJSON(json: any): CreateBreakDrawResponseData {
  return CreateBreakDrawResponseDataFromJSONTyped(json, false);
}

export function CreateBreakDrawResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBreakDrawResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'assigned': json['assigned'],
  };
}

export function CreateBreakDrawResponseDataToJSON(value?: CreateBreakDrawResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'assigned': value.assigned,
  };
}

