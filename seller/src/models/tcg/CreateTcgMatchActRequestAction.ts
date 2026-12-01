import { exists, mapValues } from '../../runtime.ts';
export interface CreateTcgMatchActRequestAction {
  t: string;
}

export function CreateTcgMatchActRequestActionFromJSON(json: any): CreateTcgMatchActRequestAction {
  return CreateTcgMatchActRequestActionFromJSONTyped(json, false);
}

export function CreateTcgMatchActRequestActionFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgMatchActRequestAction {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    't': json['t'],
  };
}

export function CreateTcgMatchActRequestActionToJSON(value?: CreateTcgMatchActRequestAction | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    't': value.t,
  };
}

