import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldStudioClassResponseDataOneOfProps {
  encoding: string;
  name: string;
  type: GetWorldStudioClassResponseDataOneOfPropsTypeEnum;
  /**
   * enum: the allowed values.
   */
  values?: Array<string> | null;
  /**
   * ref: the class the referenced instance must be (or derive from).
   */
  refClass?: string | null;
  /**
   * string: the longest value.
   */
  max?: number | null;
  declaredBy: string;
}

export enum GetWorldStudioClassResponseDataOneOfPropsTypeEnum {
  String = 'string',
  Ref = 'ref',
  Enum = 'enum',
  Bool = 'bool',
  F32 = 'f32',
  F64 = 'f64',
  I32 = 'i32',
  Color3 = 'color3',
  Cframe = 'cframe',
  Vector3 = 'vector3',
  Vector2 = 'vector2',
  Udim = 'udim',
  Udim2 = 'udim2'
}

export function GetWorldStudioClassResponseDataOneOfPropsFromJSON(json: any): GetWorldStudioClassResponseDataOneOfProps {
  return GetWorldStudioClassResponseDataOneOfPropsFromJSONTyped(json, false);
}

export function GetWorldStudioClassResponseDataOneOfPropsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStudioClassResponseDataOneOfProps {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'encoding': json['encoding'],
    'name': json['name'],
    'type': json['type'],
    'values': !exists(json, 'values') ? undefined : json['values'],
    'refClass': !exists(json, 'refClass') ? undefined : json['refClass'],
    'max': !exists(json, 'max') ? undefined : json['max'],
    'declaredBy': json['declaredBy'],
  };
}

export function GetWorldStudioClassResponseDataOneOfPropsToJSON(value?: GetWorldStudioClassResponseDataOneOfProps | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'encoding': value.encoding,
    'name': value.name,
    'type': value.type,
    'values': value.values,
    'refClass': value.refClass,
    'max': value.max,
    'declaredBy': value.declaredBy,
  };
}

