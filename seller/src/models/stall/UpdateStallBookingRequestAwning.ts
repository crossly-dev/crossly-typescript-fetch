import { exists, mapValues } from '../../runtime.ts';
export interface UpdateStallBookingRequestAwning {
  colour: UpdateStallBookingRequestAwningColourEnum;
  pattern: UpdateStallBookingRequestAwningPatternEnum;
}

export enum UpdateStallBookingRequestAwningColourEnum {
  Yellow = 'yellow',
  Blue = 'blue',
  Green = 'green',
  Pink = 'pink',
  Purple = 'purple',
  Charcoal = 'charcoal',
  Red = 'red',
  Orange = 'orange',
  Teal = 'teal',
  Cream = 'cream'
}/**
*/
export enum UpdateStallBookingRequestAwningPatternEnum {
  Check = 'check',
  Stripe = 'stripe',
  Solid = 'solid',
  Scallop = 'scallop'
}

export function UpdateStallBookingRequestAwningFromJSON(json: any): UpdateStallBookingRequestAwning {
  return UpdateStallBookingRequestAwningFromJSONTyped(json, false);
}

export function UpdateStallBookingRequestAwningFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStallBookingRequestAwning {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'colour': json['colour'],
    'pattern': json['pattern'],
  };
}

export function UpdateStallBookingRequestAwningToJSON(value?: UpdateStallBookingRequestAwning | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'colour': value.colour,
    'pattern': value.pattern,
  };
}

