import { exists, mapValues } from '../../runtime.ts';
export interface GetCatalogLookupResponseMeta {
  count: number;
  /**
   * Cheapest first, and capped — say so rather than let a caller infer this is everything Crossly holds.
   */
  truncatedAt: number;
  identifiersAccepted: number;
}

export function GetCatalogLookupResponseMetaFromJSON(json: any): GetCatalogLookupResponseMeta {
  return GetCatalogLookupResponseMetaFromJSONTyped(json, false);
}

export function GetCatalogLookupResponseMetaFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCatalogLookupResponseMeta {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'count': json['count'],
    'truncatedAt': json['truncatedAt'],
    'identifiersAccepted': json['identifiersAccepted'],
  };
}

export function GetCatalogLookupResponseMetaToJSON(value?: GetCatalogLookupResponseMeta | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'count': value.count,
    'truncatedAt': value.truncatedAt,
    'identifiersAccepted': value.identifiersAccepted,
  };
}

