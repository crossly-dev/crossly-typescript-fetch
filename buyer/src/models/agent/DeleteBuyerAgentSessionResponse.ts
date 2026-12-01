import { exists, mapValues } from '../../runtime.ts';
export interface DeleteBuyerAgentSessionResponse {
  ok: boolean;
}

export function DeleteBuyerAgentSessionResponseFromJSON(json: any): DeleteBuyerAgentSessionResponse {
  return DeleteBuyerAgentSessionResponseFromJSONTyped(json, false);
}

export function DeleteBuyerAgentSessionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteBuyerAgentSessionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
  };
}

export function DeleteBuyerAgentSessionResponseToJSON(value?: DeleteBuyerAgentSessionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
  };
}

