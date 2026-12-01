import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketLearnByConceptResponseSections {
  heading: string;
  paragraphs: Array<string>;
}

export function GetVaultMarketLearnByConceptResponseSectionsFromJSON(json: any): GetVaultMarketLearnByConceptResponseSections {
  return GetVaultMarketLearnByConceptResponseSectionsFromJSONTyped(json, false);
}

export function GetVaultMarketLearnByConceptResponseSectionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketLearnByConceptResponseSections {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'heading': json['heading'],
    'paragraphs': json['paragraphs'],
  };
}

export function GetVaultMarketLearnByConceptResponseSectionsToJSON(value?: GetVaultMarketLearnByConceptResponseSections | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'heading': value.heading,
    'paragraphs': value.paragraphs,
  };
}

