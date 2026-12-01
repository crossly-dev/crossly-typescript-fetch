import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerCollectionSetResponseDataPieces {
  skuId: string;
  title: string;
  imageUrl?: string | null;
  number: number;
  owned: boolean;
  bestAskCents?: number | null;
}

export function GetBuyerCollectionSetResponseDataPiecesFromJSON(json: any): GetBuyerCollectionSetResponseDataPieces {
  return GetBuyerCollectionSetResponseDataPiecesFromJSONTyped(json, false);
}

export function GetBuyerCollectionSetResponseDataPiecesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCollectionSetResponseDataPieces {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'skuId': json['skuId'],
    'title': json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'number': json['number'],
    'owned': json['owned'],
    'bestAskCents': !exists(json, 'bestAskCents') ? undefined : json['bestAskCents'],
  };
}

export function GetBuyerCollectionSetResponseDataPiecesToJSON(value?: GetBuyerCollectionSetResponseDataPieces | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'skuId': value.skuId,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'number': value.number,
    'owned': value.owned,
    'bestAskCents': value.bestAskCents,
  };
}

