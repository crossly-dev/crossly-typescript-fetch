import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldMarketPlotRentResponseDataOneOf2Placed {
  plotId: string;
  /**
   * The street's slug.
   */
  street: string;
  number: number;
  /**
   * "12 Main Street".
   */
  label: string;
  tenure: CreateWorldMarketPlotRentResponseDataOneOf2PlacedTenureEnum;
}

export enum CreateWorldMarketPlotRentResponseDataOneOf2PlacedTenureEnum {
  Owned = 'owned',
  Rented = 'rented'
}

export function CreateWorldMarketPlotRentResponseDataOneOf2PlacedFromJSON(json: any): CreateWorldMarketPlotRentResponseDataOneOf2Placed {
  return CreateWorldMarketPlotRentResponseDataOneOf2PlacedFromJSONTyped(json, false);
}

export function CreateWorldMarketPlotRentResponseDataOneOf2PlacedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldMarketPlotRentResponseDataOneOf2Placed {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'plotId': json['plotId'],
    'street': json['street'],
    'number': json['number'],
    'label': json['label'],
    'tenure': json['tenure'],
  };
}

export function CreateWorldMarketPlotRentResponseDataOneOf2PlacedToJSON(value?: CreateWorldMarketPlotRentResponseDataOneOf2Placed | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'plotId': value.plotId,
    'street': value.street,
    'number': value.number,
    'label': value.label,
    'tenure': value.tenure,
  };
}

