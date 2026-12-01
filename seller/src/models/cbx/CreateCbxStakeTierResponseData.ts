import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxStakeTierResponseData {
  slug: string;
}

export function CreateCbxStakeTierResponseDataFromJSON(json: any): CreateCbxStakeTierResponseData {
  return CreateCbxStakeTierResponseDataFromJSONTyped(json, false);
}

export function CreateCbxStakeTierResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxStakeTierResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
  };
}

export function CreateCbxStakeTierResponseDataToJSON(value?: CreateCbxStakeTierResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
  };
}

