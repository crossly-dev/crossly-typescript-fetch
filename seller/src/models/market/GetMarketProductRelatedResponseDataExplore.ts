import { exists, mapValues } from '../../runtime.ts';
export interface GetMarketProductRelatedResponseDataExplore {
  heading: string;
  links: Array<{ [key: string]: any; }>;
}

export function GetMarketProductRelatedResponseDataExploreFromJSON(json: any): GetMarketProductRelatedResponseDataExplore {
  return GetMarketProductRelatedResponseDataExploreFromJSONTyped(json, false);
}

export function GetMarketProductRelatedResponseDataExploreFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketProductRelatedResponseDataExplore {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'heading': json['heading'],
    'links': json['links'],
  };
}

export function GetMarketProductRelatedResponseDataExploreToJSON(value?: GetMarketProductRelatedResponseDataExplore | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'heading': value.heading,
    'links': value.links,
  };
}

