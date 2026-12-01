import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldMarketListingRequest {
  kind: CreateWorldMarketListingRequestKindEnum;
  /**
   * plot id or street id.
   */
  id: string;
  mode: CreateWorldMarketListingRequestModeEnum;
  priceCents: number;
}

export enum CreateWorldMarketListingRequestKindEnum {
  Plot = 'plot',
  Street = 'street'
}/**
*/
export enum CreateWorldMarketListingRequestModeEnum {
  Sale = 'sale',
  Rent = 'rent'
}

export function CreateWorldMarketListingRequestFromJSON(json: any): CreateWorldMarketListingRequest {
  return CreateWorldMarketListingRequestFromJSONTyped(json, false);
}

export function CreateWorldMarketListingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldMarketListingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'id': json['id'],
    'mode': json['mode'],
    'priceCents': json['priceCents'],
  };
}

export function CreateWorldMarketListingRequestToJSON(value?: CreateWorldMarketListingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'id': value.id,
    'mode': value.mode,
    'priceCents': value.priceCents,
  };
}

