import { exists, mapValues } from '../../runtime.ts';
export interface CreateReturnDeclineRequest {
  reason: string;
}

export function CreateReturnDeclineRequestFromJSON(json: any): CreateReturnDeclineRequest {
  return CreateReturnDeclineRequestFromJSONTyped(json, false);
}

export function CreateReturnDeclineRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateReturnDeclineRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'reason': json['reason'],
  };
}

export function CreateReturnDeclineRequestToJSON(value?: CreateReturnDeclineRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'reason': value.reason,
  };
}

