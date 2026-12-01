import { exists, mapValues } from '../../runtime.ts';
export interface CreateVariationGroupGenerateMatrixRequestAxes {
  name: string;
  values: Array<string>;
}

export function CreateVariationGroupGenerateMatrixRequestAxesFromJSON(json: any): CreateVariationGroupGenerateMatrixRequestAxes {
  return CreateVariationGroupGenerateMatrixRequestAxesFromJSONTyped(json, false);
}

export function CreateVariationGroupGenerateMatrixRequestAxesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVariationGroupGenerateMatrixRequestAxes {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'values': json['values'],
  };
}

export function CreateVariationGroupGenerateMatrixRequestAxesToJSON(value?: CreateVariationGroupGenerateMatrixRequestAxes | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'values': value.values,
  };
}

