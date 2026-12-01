import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldStudioClassResponseDataOneOf1Encodings {
  string: string;
  ref: string;
  _enum: string;
  bool: string;
  f32: string;
  f64: string;
  i32: string;
  color3: string;
  cframe: string;
  vector3: string;
  vector2: string;
  udim: string;
  udim2: string;
}

export function GetWorldStudioClassResponseDataOneOf1EncodingsFromJSON(json: any): GetWorldStudioClassResponseDataOneOf1Encodings {
  return GetWorldStudioClassResponseDataOneOf1EncodingsFromJSONTyped(json, false);
}

export function GetWorldStudioClassResponseDataOneOf1EncodingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStudioClassResponseDataOneOf1Encodings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'string': json['string'],
    'ref': json['ref'],
    '_enum': json['enum'],
    'bool': json['bool'],
    'f32': json['f32'],
    'f64': json['f64'],
    'i32': json['i32'],
    'color3': json['color3'],
    'cframe': json['cframe'],
    'vector3': json['vector3'],
    'vector2': json['vector2'],
    'udim': json['udim'],
    'udim2': json['udim2'],
  };
}

export function GetWorldStudioClassResponseDataOneOf1EncodingsToJSON(value?: GetWorldStudioClassResponseDataOneOf1Encodings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'string': value.string,
    'ref': value.ref,
    'enum': value._enum,
    'bool': value.bool,
    'f32': value.f32,
    'f64': value.f64,
    'i32': value.i32,
    'color3': value.color3,
    'cframe': value.cframe,
    'vector3': value.vector3,
    'vector2': value.vector2,
    'udim': value.udim,
    'udim2': value.udim2,
  };
}

