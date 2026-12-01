import { exists, mapValues } from '../../runtime.ts';
export interface ColourPattern {
  colour: ColourPatternColourEnum;
  pattern: ColourPatternPatternEnum;
}

export enum ColourPatternColourEnum {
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
export enum ColourPatternPatternEnum {
  Check = 'check',
  Stripe = 'stripe',
  Solid = 'solid',
  Scallop = 'scallop'
}

export function ColourPatternFromJSON(json: any): ColourPattern {
  return ColourPatternFromJSONTyped(json, false);
}

export function ColourPatternFromJSONTyped(json: any, ignoreDiscriminator: boolean): ColourPattern {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'colour': json['colour'],
    'pattern': json['pattern'],
  };
}

export function ColourPatternToJSON(value?: ColourPattern | null): any {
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

