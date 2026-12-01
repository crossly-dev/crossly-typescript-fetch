import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3LaunchArtResponse {
  count: number;
}

export function CreateWeb3LaunchArtResponseFromJSON(json: any): CreateWeb3LaunchArtResponse {
  return CreateWeb3LaunchArtResponseFromJSONTyped(json, false);
}

export function CreateWeb3LaunchArtResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3LaunchArtResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'count': json['count'],
  };
}

export function CreateWeb3LaunchArtResponseToJSON(value?: CreateWeb3LaunchArtResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'count': value.count,
  };
}

