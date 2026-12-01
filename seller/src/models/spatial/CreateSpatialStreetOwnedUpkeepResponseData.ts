import { exists, mapValues } from '../../runtime.ts';
export interface CreateSpatialStreetOwnedUpkeepResponseData {
  paidThrough: string;
  upkeep?: CreateSpatialStreetOwnedUpkeepResponseDataUpkeepEnum;
  paidCents: number;
}

export enum CreateSpatialStreetOwnedUpkeepResponseDataUpkeepEnum {
  Active = 'active',
  Grace = 'grace',
  Delinquent = 'delinquent',
  Foreclosed = 'foreclosed'
}

export function CreateSpatialStreetOwnedUpkeepResponseDataFromJSON(json: any): CreateSpatialStreetOwnedUpkeepResponseData {
  return CreateSpatialStreetOwnedUpkeepResponseDataFromJSONTyped(json, false);
}

export function CreateSpatialStreetOwnedUpkeepResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialStreetOwnedUpkeepResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'paidThrough': json['paidThrough'],
    'upkeep': !exists(json, 'upkeep') ? undefined : json['upkeep'],
    'paidCents': json['paidCents'],
  };
}

export function CreateSpatialStreetOwnedUpkeepResponseDataToJSON(value?: CreateSpatialStreetOwnedUpkeepResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'paidThrough': value.paidThrough,
    'upkeep': value.upkeep,
    'paidCents': value.paidCents,
  };
}

