import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3LaunchToolResponseArt {
  count: number;
  revealed: boolean;
  revealedAt?: string | null;
}

export function GetWeb3LaunchToolResponseArtFromJSON(json: any): GetWeb3LaunchToolResponseArt {
  return GetWeb3LaunchToolResponseArtFromJSONTyped(json, false);
}

export function GetWeb3LaunchToolResponseArtFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3LaunchToolResponseArt {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'count': json['count'],
    'revealed': json['revealed'],
    'revealedAt': !exists(json, 'revealedAt') ? undefined : json['revealedAt'],
  };
}

export function GetWeb3LaunchToolResponseArtToJSON(value?: GetWeb3LaunchToolResponseArt | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'count': value.count,
    'revealed': value.revealed,
    'revealedAt': value.revealedAt,
  };
}

