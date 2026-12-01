import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3DropRemindResponse {
  remindMe: boolean;
}

export function CreateWeb3DropRemindResponseFromJSON(json: any): CreateWeb3DropRemindResponse {
  return CreateWeb3DropRemindResponseFromJSONTyped(json, false);
}

export function CreateWeb3DropRemindResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3DropRemindResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'remindMe': json['remindMe'],
  };
}

export function CreateWeb3DropRemindResponseToJSON(value?: CreateWeb3DropRemindResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'remindMe': value.remindMe,
  };
}

