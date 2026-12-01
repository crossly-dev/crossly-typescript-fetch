import { exists, mapValues } from '../../runtime.ts';
export interface GetBookResponseDataMileage {
  miles: number;
  ratePerMile: number;
  deductionCents: number;
  trips: number;
}

export function GetBookResponseDataMileageFromJSON(json: any): GetBookResponseDataMileage {
  return GetBookResponseDataMileageFromJSONTyped(json, false);
}

export function GetBookResponseDataMileageFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookResponseDataMileage {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'miles': json['miles'],
    'ratePerMile': json['ratePerMile'],
    'deductionCents': json['deductionCents'],
    'trips': json['trips'],
  };
}

export function GetBookResponseDataMileageToJSON(value?: GetBookResponseDataMileage | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'miles': value.miles,
    'ratePerMile': value.ratePerMile,
    'deductionCents': value.deductionCents,
    'trips': value.trips,
  };
}

