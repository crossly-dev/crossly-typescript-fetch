import { exists, mapValues } from '../../runtime.ts';
export interface GetHomeResponseSetWallPieces {
  number: number;
  title: string;
  imageUrl?: string | null;
  owned: boolean;
}

export function GetHomeResponseSetWallPiecesFromJSON(json: any): GetHomeResponseSetWallPieces {
  return GetHomeResponseSetWallPiecesFromJSONTyped(json, false);
}

export function GetHomeResponseSetWallPiecesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHomeResponseSetWallPieces {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'number': json['number'],
    'title': json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'owned': json['owned'],
  };
}

export function GetHomeResponseSetWallPiecesToJSON(value?: GetHomeResponseSetWallPieces | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'number': value.number,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'owned': value.owned,
  };
}

