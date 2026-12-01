import { exists, mapValues } from '../../runtime.ts';
export interface GetProductionRunResponseRuns {
  id: string;
  cosmeticId: string;
  cosmeticName: string;
  previewImageUrl?: string | null;
  editionSize?: number | null;
  retailPriceCents?: number | null;
  holderPriority: boolean;
  holderPriceCents?: number | null;
}

export function GetProductionRunResponseRunsFromJSON(json: any): GetProductionRunResponseRuns {
  return GetProductionRunResponseRunsFromJSONTyped(json, false);
}

export function GetProductionRunResponseRunsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductionRunResponseRuns {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'cosmeticId': json['cosmeticId'],
    'cosmeticName': json['cosmeticName'],
    'previewImageUrl': !exists(json, 'previewImageUrl') ? undefined : json['previewImageUrl'],
    'editionSize': !exists(json, 'editionSize') ? undefined : json['editionSize'],
    'retailPriceCents': !exists(json, 'retailPriceCents') ? undefined : json['retailPriceCents'],
    'holderPriority': json['holderPriority'],
    'holderPriceCents': !exists(json, 'holderPriceCents') ? undefined : json['holderPriceCents'],
  };
}

export function GetProductionRunResponseRunsToJSON(value?: GetProductionRunResponseRuns | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'cosmeticId': value.cosmeticId,
    'cosmeticName': value.cosmeticName,
    'previewImageUrl': value.previewImageUrl,
    'editionSize': value.editionSize,
    'retailPriceCents': value.retailPriceCents,
    'holderPriority': value.holderPriority,
    'holderPriceCents': value.holderPriceCents,
  };
}

