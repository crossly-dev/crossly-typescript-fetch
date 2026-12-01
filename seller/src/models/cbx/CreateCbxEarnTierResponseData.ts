import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxEarnTierResponseData {
  slug: string;
  earnRateBps: number;
}

export function CreateCbxEarnTierResponseDataFromJSON(json: any): CreateCbxEarnTierResponseData {
  return CreateCbxEarnTierResponseDataFromJSONTyped(json, false);
}

export function CreateCbxEarnTierResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxEarnTierResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'earnRateBps': json['earnRateBps'],
  };
}

export function CreateCbxEarnTierResponseDataToJSON(value?: CreateCbxEarnTierResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'earnRateBps': value.earnRateBps,
  };
}

