import { exists, mapValues } from '../../runtime.ts';
export interface CreateAccountRequest {
  platform: string;
  label?: string;
  acceptOverage?: boolean;
}

export function CreateAccountRequestFromJSON(json: any): CreateAccountRequest {
  return CreateAccountRequestFromJSONTyped(json, false);
}

export function CreateAccountRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAccountRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'acceptOverage': !exists(json, 'acceptOverage') ? undefined : json['acceptOverage'],
  };
}

export function CreateAccountRequestToJSON(value?: CreateAccountRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'label': value.label,
    'acceptOverage': value.acceptOverage,
  };
}

