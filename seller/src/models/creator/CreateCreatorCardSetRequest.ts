import { exists, mapValues } from '../../runtime.ts';
export interface CreateCreatorCardSetRequest {
  gameId: string;
  setCode: string;
  name: string;
}

export function CreateCreatorCardSetRequestFromJSON(json: any): CreateCreatorCardSetRequest {
  return CreateCreatorCardSetRequestFromJSONTyped(json, false);
}

export function CreateCreatorCardSetRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorCardSetRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'gameId': json['gameId'],
    'setCode': json['setCode'],
    'name': json['name'],
  };
}

export function CreateCreatorCardSetRequestToJSON(value?: CreateCreatorCardSetRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'gameId': value.gameId,
    'setCode': value.setCode,
    'name': value.name,
  };
}

