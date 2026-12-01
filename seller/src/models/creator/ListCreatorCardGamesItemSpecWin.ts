import { exists, mapValues } from '../../runtime.ts';
export interface ListCreatorCardGamesItemSpecWin {
  kind: string;
  target?: number;
}

export function ListCreatorCardGamesItemSpecWinFromJSON(json: any): ListCreatorCardGamesItemSpecWin {
  return ListCreatorCardGamesItemSpecWinFromJSONTyped(json, false);
}

export function ListCreatorCardGamesItemSpecWinFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorCardGamesItemSpecWin {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'target': !exists(json, 'target') ? undefined : json['target'],
  };
}

export function ListCreatorCardGamesItemSpecWinToJSON(value?: ListCreatorCardGamesItemSpecWin | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'target': value.target,
  };
}

