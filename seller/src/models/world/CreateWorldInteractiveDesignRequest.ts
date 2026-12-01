import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldInteractiveDesignRequest {
  name: string;
  footprint: CreateWorldInteractiveDesignRequestFootprintEnum;
  /**
   * COSM base units as a STRING (bigint, six decimals).
   */
  priceBaseUnits: string;
  tint?: string;
  description?: string;
  maxSupply?: number | null;
  source?: string;
}

export enum CreateWorldInteractiveDesignRequestFootprintEnum {
  F = 'f',
  L = 'l',
  M = 'm',
  S = 's'
}

export function CreateWorldInteractiveDesignRequestFromJSON(json: any): CreateWorldInteractiveDesignRequest {
  return CreateWorldInteractiveDesignRequestFromJSONTyped(json, false);
}

export function CreateWorldInteractiveDesignRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldInteractiveDesignRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'footprint': json['footprint'],
    'priceBaseUnits': json['priceBaseUnits'],
    'tint': !exists(json, 'tint') ? undefined : json['tint'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'maxSupply': !exists(json, 'maxSupply') ? undefined : json['maxSupply'],
    'source': !exists(json, 'source') ? undefined : json['source'],
  };
}

export function CreateWorldInteractiveDesignRequestToJSON(value?: CreateWorldInteractiveDesignRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'footprint': value.footprint,
    'priceBaseUnits': value.priceBaseUnits,
    'tint': value.tint,
    'description': value.description,
    'maxSupply': value.maxSupply,
    'source': value.source,
  };
}

