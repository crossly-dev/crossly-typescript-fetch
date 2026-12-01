import { exists, mapValues } from '../../runtime.ts';
export interface CreateTcgCreatorGameStarterRequest {
  key: string;
}

export function CreateTcgCreatorGameStarterRequestFromJSON(json: any): CreateTcgCreatorGameStarterRequest {
  return CreateTcgCreatorGameStarterRequestFromJSONTyped(json, false);
}

export function CreateTcgCreatorGameStarterRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgCreatorGameStarterRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
  };
}

export function CreateTcgCreatorGameStarterRequestToJSON(value?: CreateTcgCreatorGameStarterRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
  };
}

