import { exists, mapValues } from '../../runtime.ts';
export interface BuyerHomeResponseDataSetWallPieces {
  number: number;
  title: string;
  imageUrl?: string | null;
  owned: boolean;
}

export function BuyerHomeResponseDataSetWallPiecesFromJSON(json: any): BuyerHomeResponseDataSetWallPieces {
  return BuyerHomeResponseDataSetWallPiecesFromJSONTyped(json, false);
}

export function BuyerHomeResponseDataSetWallPiecesFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerHomeResponseDataSetWallPieces {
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

export function BuyerHomeResponseDataSetWallPiecesToJSON(value?: BuyerHomeResponseDataSetWallPieces | null): any {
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

